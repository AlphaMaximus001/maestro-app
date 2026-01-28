import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type User = {
  role: 'student' | 'teacher' | 'admin';
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signIn: (user: User) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Load User on Startup
  useEffect(() => {
    const checkUser = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('userSession');
        if (jsonValue != null) {
          setUser(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.error("Auth Load Error:", e);
      } finally {
        setIsLoading(false);
      }
    };
    checkUser();
  }, []);

  // 2. Sign In (Data Only)
  const signIn = async (userData: User) => {
    try {
      await AsyncStorage.setItem('userSession', JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.error("Sign In Failed:", error);
    }
  };

  // 3. Sign Out (Data Only)
  const signOut = async () => {
    try {
      await AsyncStorage.removeItem('userSession');
      setUser(null); // This triggers the Layout to destroy the stack
    } catch (error) {
      console.error("Sign Out Failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};