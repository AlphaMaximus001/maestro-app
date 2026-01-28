import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../context/AuthContext';

// 1. Create a separate component that is INSIDE the Provider
// This allows us to use 'useAuth()' and listen for changes.
const RootLayoutNav = () => {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  // 2. THE GLOBAL WATCHDOG
  // This lives at the very top of your app. 
  // If the user logs out anywhere, this useEffect catches it and resets everything.
  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(teacher)' || segments[0] === '(student)';

    if (!user && inAuthGroup) {
      // User is gone, but we are still in a protected folder?
      // KICK THEM OUT.
      router.replace('/');
    } else if (user && segments[0] === undefined) {
      // User is logged in, but on the login page (index)?
      // SEND THEM HOME.
      if (user.role === 'teacher') {
        router.replace('/(teacher)');
      } else {
        router.replace('/(student)');
      }
    }
  }, [user, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#020617' }}>
        <ActivityIndicator size="large" color="#22d3ee" />
      </View>
    );
  }

  // 3. THE NUCLEAR OPTION (The 'key' prop)
  // We add 'key={user ? ...}' to the Stack.
  // When 'user' changes from defined to null, React destroys the old Stack 
  // and builds a brand new one. This guarantees the logout works.
  return (
    <Stack key={user ? 'authenticated' : 'guest'} screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(student)" />
      <Stack.Screen name="(teacher)" />
      <Stack.Screen 
        name="book" 
        options={{ 
          presentation: 'modal', 
          animation: 'slide_from_bottom', 
          gestureEnabled: true 
        }} 
      />
    </Stack>
  );
};

// 4. The Main Export wraps everything
export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <RootLayoutNav />
    </AuthProvider>
  );
}