

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { UserProvider } from '../contexts/UserContext';
import { Slot } from 'expo-router';
import { SettingsProvider } from '@/contexts/SettingsContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <UserProvider>
          <SettingsProvider>
        <Slot />
        </SettingsProvider>
      </UserProvider>
    </SafeAreaProvider>
  );
}
