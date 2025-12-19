import React, { useCallback, useEffect, useMemo } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';

import { NewsCard } from '@/features/news/presentation/components/news-card';
import { useNewsViewModel } from '@/features/news/presentation/use-news-view-model';
import { ThemedText } from '@/shared/components/themed-text';
import { ThemedView } from '@/shared/components/themed-view';

import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function FavoritesScreen() {
  const { t } = useTranslation();

  const {
    articlesByCategory,
    favoriteArticleIds,
    isLoadingNews,
    newsError,
    fetchNews,
    toggleFavorite,
  } = useNewsViewModel();

  useEffect(() => {
    fetchNews({ category: 'all' });
  }, [fetchNews]);

  const favorites = useMemo(() => {
    if (favoriteArticleIds.length === 0) return [];
    const ids = new Set(favoriteArticleIds);

    const allArticles = Object.values(articlesByCategory)
      .flatMap((c) => c?.items ?? [])
      .filter((a) => ids.has(a.id));

    const map = new Map(allArticles.map((a) => [a.id, a] as const));
    return favoriteArticleIds
      .map((id) => map.get(id))
      .filter((a): a is (typeof allArticles)[number] => Boolean(a));
  }, [articlesByCategory, favoriteArticleIds]);

  const onRefresh = useCallback(() => fetchNews({ category: 'all', force: true }), [fetchNews]);

  if (isLoadingNews && favorites.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
        <ThemedText style={styles.centerText}>{t('common.loading')}</ThemedText>
      </ThemedView>
    );
  }

  if (newsError && favorites.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="subtitle">{t('favorites.title')}</ThemedText>
        <ThemedText style={styles.centerText}>{newsError}</ThemedText>
        <Pressable onPress={() => fetchNews({ category: 'all', force: true })} style={styles.retryButton}>
          <ThemedText type="defaultSemiBold">{t('common.retry')}</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {favoriteArticleIds.length === 0 ? (
        <View style={styles.center}>
          <ThemedText type="subtitle">{t('favorites.emptyTitle')}</ThemedText>
          <ThemedText style={styles.centerText}>{t('favorites.emptyBody')}</ThemedText>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshing={isLoadingNews}
          onRefresh={onRefresh}
          renderItem={({ item }) => (
            <NewsCard
              article={item}
              isFavorite
              onPress={() =>
                router.push({
                  pathname: '/news/[id]',
                  params: { id: item.id },
                })
              }
              onToggleFavorite={() => toggleFavorite(item.id)}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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