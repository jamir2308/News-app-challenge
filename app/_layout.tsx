import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router, useRootNavigationState, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';

import { useAuthStore } from '@/features/auth/presentation/use-auth-store';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import '@/shared/i18n';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const navState = useRootNavigationState();
  const segments = useSegments();

  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const isSignedIn = useAuthStore((s) => s.isSignedIn);

  useEffect(() => {
    if (!navState?.key) return;
    if (!hasHydrated) return;
    if (!segments?.[0]) return;

    const inAuthGroup = segments[0] === '(auth)';
    const target =
      !isSignedIn && !inAuthGroup
        ? ('/login' as const)
        : isSignedIn && inAuthGroup
          ? ('/' as const)
          : null;
    if (!target) return;

    const timeoutId = setTimeout(() => {
      router.replace(target);
    }, 0);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [hasHydrated, isSignedIn, navState?.key, segments]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <View style={{ flex: 1 }}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: ' ' }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="news/[id]/index" />
        </Stack>
        <StatusBar style="auto" />
      </View>
    </ThemeProvider>
  );
}
