import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';

import { UserCard } from '@/features/users/presentation/components/user-card';
import { useUsersViewModel } from '@/features/users/presentation/use-users-view-model';
import { SearchBar } from '@/shared/components/search-bar';
import { ThemedText } from '@/shared/components/themed-text';
import { ThemedView } from '@/shared/components/themed-view';

import { useTranslation } from 'react-i18next';

export default function UsersScreen() {
  const { t } = useTranslation();

  const [query, setQuery] = useState('');

  const { users, isLoadingUsers, usersError, fetchUsers } = useUsersViewModel();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const onRefresh = useCallback(() => fetchUsers(true), [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => {
      const fullName = `${u.firstname} ${u.lastname}`.toLowerCase();
      return (
        fullName.includes(q) ||
        String(u.id).includes(q) ||
        (u.email ?? '').toLowerCase().includes(q) ||
        (u.phone ?? '').toLowerCase().includes(q)
      );
    });
  }, [query, users]);

  if (isLoadingUsers && users.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
        <ThemedText style={styles.centerText}>{t('common.loading')}</ThemedText>
      </ThemedView>
    );
  }

  if (usersError && users.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="subtitle">{t('users.title')}</ThemedText>
        <ThemedText style={styles.centerText}>{usersError}</ThemedText>
        <Pressable onPress={() => fetchUsers(true)} style={styles.retryButton}>
          <ThemedText type="defaultSemiBold">{t('common.retry')}</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.searchRowTop}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={t('users.searchPlaceholder')}
        />
      </View>

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        refreshing={isLoadingUsers}
        onRefresh={onRefresh}
        renderItem={({ item }) => <UserCard user={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={() => (
          <View style={styles.center}>
            <ThemedText type="subtitle">{t('news.emptyTitle')}</ThemedText>
            <ThemedText style={styles.centerText}>{t('news.emptyBody')}</ThemedText>
          </View>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchRowTop: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  listContent: {
    padding: 16,
  },
  separator: {
    height: 12,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  centerText: {
    opacity: 0.85,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
});