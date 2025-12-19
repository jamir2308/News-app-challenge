import { Tabs } from 'expo-router';
import React from 'react';

import { useAuthStore } from '@/features/auth/presentation/use-auth-store';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { i18n, setAppLanguage } from '@/shared/i18n';
import { Colors } from '@/shared/theme/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const theme = colorScheme ?? 'light';

  const signOut = useAuthStore((s) => s.signOut);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[theme].tint,
        tabBarInactiveTintColor: Colors[theme].tabIconDefault,
        headerStyle: {
          backgroundColor: Colors[theme].background,
        },
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '800',
          color: Colors[theme].text,
        },
        headerTitleAlign: 'center',
        headerShadowVisible: false,
        headerTintColor: Colors[theme].tint,
        headerRight: () => (
          <React.Fragment>
            <Ionicons
              name="language-outline"
              size={24}
              color={Colors[theme].tint}
              style={{ marginRight: 16 }}
              onPress={() => {
                const next = i18n.language?.toLowerCase().startsWith('es') ? 'en' : 'es';
                void setAppLanguage(next);
              }}
            />
            <Ionicons
              name="log-out-outline"
              size={24}
              color={Colors[theme].tint}
              style={{ marginRight: 16 }}
              onPress={() => {
                signOut();
              }}
            />
          </React.Fragment>
        ),
        headerTitleContainerStyle: {
          paddingVertical: 6,
        },
        tabBarStyle: {
          backgroundColor: Colors[theme].surface,
          borderTopColor: Colors[theme].border,
          height: 90,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: 8,
        },
        headerShown: true,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.news'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="newspaper-outline" size={size ?? 24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: t('tabs.favorites'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart-outline" size={size ?? 24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          title: t('tabs.users'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size ?? 24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
