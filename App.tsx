import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useAuthStore } from './src/stores/authStore';
import { useFeedStore } from './src/stores/feedStore';

/**
 * Expo Photo Feed MVP
 *
 * Demonstrates an Instagram-style social MVP:
 * - Email/password auth (mock; swap for Firebase Auth)
 * - User profiles with avatars
 * - Photo posts (expo-image-picker)
 * - Home feed sorted by newest
 * - Optimistic like / unlike
 * - Profile grid of user's own posts
 * - AsyncStorage persistence (swap for Firestore + Storage)
 */
export default function App() {
  const hydrateAuth = useAuthStore((s) => s.hydrate);
  const hydrateFeed = useFeedStore((s) => s.hydrate);

  useEffect(() => {
    hydrateAuth();
    hydrateFeed();
  }, [hydrateAuth, hydrateFeed]);

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
