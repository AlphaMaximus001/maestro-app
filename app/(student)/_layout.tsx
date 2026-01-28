import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

export default function StudentLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#020617', // Dark Slate Background
          borderTopColor: '#334155', // Subtle Border
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 85 : 65, // Taller on iOS for safe area
          paddingBottom: Platform.OS === 'ios' ? 25 : 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#22d3ee', // Electric Blue (Active)
        tabBarInactiveTintColor: '#94a3b8', // Lighter Slate (Inactive)
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: -2,
        },
      }}
    >
      {/* 1. HOME (Dashboard) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} size={24} color={color} />
          ),
        }}
      />

      {/* 2. FIND (Marketplace) */}
      <Tabs.Screen
        name="find"
        options={{
          title: 'Find',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "compass" : "compass-outline"} size={24} color={color} />
          ),
        }}
      />

      {/* 3. SCHEDULE (Appointments) */}
      <Tabs.Screen
        name="appointments"
        options={{
          title: 'Schedule',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "calendar" : "calendar-outline"} size={24} color={color} />
          ),
        }}
      />

      {/* 4. CHAT (Messages) */}
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Chat',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "chatbubbles" : "chatbubbles-outline"} size={24} color={color} />
          ),
        }}
      />

      {/* --- HIDDEN ROUTES & MODALS --- */}
      
      {/* Teacher Profile Page (Hides Tabs) */}
      <Tabs.Screen
        name="teacher" 
        options={{
          href: null, // Hides from Bottom Bar buttons
          tabBarStyle: { display: 'none' } // Hides the Bottom Bar UI itself while on this page
        }}
      />

      {/* Booking Modal (Slides up) */}
      

      {/* Other Hidden Pages */}
      <Tabs.Screen name="profile" options={{ href: null }} />
      <Tabs.Screen name="courses" options={{ href: null }} />
    </Tabs>
  );
}