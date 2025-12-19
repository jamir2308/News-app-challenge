import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';

import type { NewsCategory } from '@/features/news/domain/news';
import { CategoryChips } from '@/features/news/presentation/components/category-chips';
import { NewsCard } from '@/features/news/presentation/components/news-card';
import { useNewsViewModel } from '@/features/news/presentation/use-news-view-model';
import { SearchBar } from '@/shared/components/search-bar';
import { ThemedText } from '@/shared/components/themed-text';
import { ThemedView } from '@/shared/components/themed-view';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { Colors } from '@/shared/theme/theme';

import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function NewsScreen() {
  const { t } = useTranslation();
  const colorScheme = useColorScheme() ?? 'light';

  const {
    articlesByCategory,
    selectedCategory,
    isLoadingNews,
    isLoadingMoreNews,
    newsError,
    favoriteArticleIds,
    fetchNews,
    fetchMoreNews,
    setSelectedCategory,
    toggleFavorite,
  } = useNewsViewModel();

  const [query, setQuery] = useState('');

  const categories = useMemo(
    () =>
      [
        { key: 'all' as const, label: t('news.categories.all') },
        { key: 'technology' as const, label: t('news.categories.technology') },
        { key: 'business' as const, label: t('news.categories.business') },
        { key: 'sports' as const, label: t('news.categories.sports') },
      ] satisfies { key: NewsCategory; label: string }[],
    [t]
  );

  useEffect(() => {
    fetchNews({ category: selectedCategory });
  }, [fetchNews, selectedCategory]);

  const categoryCache = articlesByCategory[selectedCategory];
  const articles = useMemo(() => categoryCache?.items ?? [], [categoryCache?.items]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((a) => {
      return (
        a.title.toLowerCase().includes(q) ||
        (a.description ?? '').toLowerCase().includes(q) ||
        (a.source ?? '').toLowerCase().includes(q) ||
        (a.categories ?? []).join(' ').toLowerCase().includes(q)
      );
    });
  }, [articles, query]);

  const onRefresh = useCallback(
    () => fetchNews({ category: selectedCategory, force: true }),
    [fetchNews, selectedCategory]
  );

  const onEndReached = useCallback(() => {
    const q = query.trim();
    if (q.length > 0) return;
    if (isLoadingNews || isLoadingMoreNews) return;
    fetchMoreNews({ category: selectedCategory });
  }, [fetchMoreNews, isLoadingMoreNews, isLoadingNews, query, selectedCategory]);

  if (isLoadingNews && articles.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
        <ThemedText style={styles.centerText}>{t('common.loading')}</ThemedText>
      </ThemedView>
    );
  }

  if (newsError && articles.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="subtitle">{t('news.title')}</ThemedText>
        <ThemedText style={styles.centerText}>{newsError}</ThemedText>
        <Pressable
          onPress={() => fetchNews({ category: selectedCategory, force: true })}
          style={styles.retryButton}>
          <ThemedText type="defaultSemiBold">{t('common.retry')}</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.top}>
        <View style={styles.searchRow}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder={t('news.searchPlaceholder')}
          />
        </View>

        <CategoryChips
          categories={categories}
          selected={selectedCategory}
          onSelect={(category) => {
            setSelectedCategory(category);
            fetchNews({ category });
          }}
        />

        <ThemedText style={[styles.searchHint, { color: Colors[colorScheme].mutedText }]}>
          {t('news.results', { count: filteredArticles.length })}
        </ThemedText>
      </View>

      <FlatList
        data={filteredArticles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshing={isLoadingNews}
        onRefresh={onRefresh}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.6}
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            categoryLabel={categories.find((c) => c.key === selectedCategory)?.label}
            isFavorite={favoriteArticleIds.includes(item.id)}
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
        ListFooterComponent={() =>
          isLoadingMoreNews ? (
            <View style={styles.footer}>
              <ActivityIndicator />
            </View>
          ) : null
        }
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
  top: {
    paddingTop: 8,
  },
  searchRow: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  searchHint: {
    paddingHorizontal: 16,
    paddingBottom: 4,
    opacity: 0.9,
  },
  listContent: {
    padding: 16,
    paddingTop: 10,
  },
  separator: {
    height: 12,
  },
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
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