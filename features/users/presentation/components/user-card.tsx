import { Image } from 'expo-image';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import type { User } from '@/features/users/domain/user';
import { ThemedText } from '@/shared/components/themed-text';
import { ThemedView } from '@/shared/components/themed-view';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { Colors } from '@/shared/theme/theme';

import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
  user: User;
};

export const UserCard = memo(function UserCard({ user }: Props) {
  const colorScheme = useColorScheme() ?? 'light';
  const { width } = useWindowDimensions();
  const isSmall = width < 360;
  const avatarUri = useMemo(() => {
    return `https://i.pravatar.cc/150?u=${encodeURIComponent(String(user.id))}`;
  }, [user.id]);

  return (
    <ThemedView
      style={[
        styles.card,
        {
          backgroundColor: Colors[colorScheme].surface,
          borderColor: Colors[colorScheme].border,
        },
      ]}>
      <View style={styles.row}>
        <Image
          source={{ uri: avatarUri }}
          style={[styles.avatar, isSmall ? styles.avatarSmall : undefined]}
          contentFit="cover"
        />

        <View style={styles.info}>
          <ThemedText numberOfLines={1} style={[styles.name, isSmall ? styles.nameSmall : undefined]}>
            {user.firstname} {user.lastname}
          </ThemedText>

          <ThemedText
            numberOfLines={1}
            style={[styles.detail, isSmall ? styles.detailSmall : undefined, { color: Colors[colorScheme].mutedText }]}
          >
            {user.email}
          </ThemedText>
          <ThemedText
            numberOfLines={1}
            style={[styles.detail, isSmall ? styles.detailSmall : undefined, { color: Colors[colorScheme].mutedText }]}
          >
            {user.phone}
          </ThemedText>
        </View>

        <View style={[styles.accessory, { borderColor: Colors[colorScheme].border }]}
        >
          <Ionicons name="chevron-forward" size={18} color={Colors[colorScheme].mutedText} />
        </View>
      </View>
    </ThemedView>
  );
});

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#E7ECF3',
  },
  avatarSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  info: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
  },
  nameSmall: {
    fontSize: 15,
  },
  detail: {
    fontSize: 13,
    lineHeight: 18,
  },
  detailSmall: {
    fontSize: 12,
    lineHeight: 16,
  },
  accessory: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
