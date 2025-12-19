import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, Text, View } from 'react-native';

import { useNewsViewModel } from '@/features/news/presentation/use-news-view-model';
import { ThemedText } from '@/shared/components/themed-text';
import { ThemedView } from '@/shared/components/themed-view';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { Colors } from '@/shared/theme/theme';

import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { styles } from './_styles';

export default function NewsDetailScreen() {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const articleId = String(id);

  const colorScheme = useColorScheme() ?? 'light';

  const { articlesByCategory, favoriteArticleIds, fetchArticleById, toggleFavorite } =
    useNewsViewModel();

  const article = useMemo(() => {
    for (const cache of Object.values(articlesByCategory)) {
      const found = cache?.items.find((a) => a.id === articleId);
      if (found) return found;
    }
    return undefined;
  }, [articlesByCategory, articleId]);

  const isFavorite = favoriteArticleIds.includes(articleId);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    let isMounted = true;

    setError(undefined);

    if (article) {
      return () => {
        isMounted = false;
      };
    }

    setIsLoading(true);
    fetchArticleById(articleId)
      .catch((e) => {
        if (!isMounted) return;
        setError(e instanceof Error ? e.message : 'Unknown error');
      })
      .finally(() => {
        if (!isMounted) return;
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [article, articleId, fetchArticleById]);

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: t('detail.title'),
          // On iOS, empty string may fallback to route name; use a space and hide it via font size.
          headerBackTitle: 'Back',
          headerBackTitleStyle: { fontSize: 0 },
          headerStyle: {
            backgroundColor: Colors[colorScheme].background,
          },
          headerTitleAlign: 'center',
          headerTitle: () => (
            <Text
              numberOfLines={1}
              style={{
                color: Colors[colorScheme].text,
                fontSize: 20,
                fontWeight: '700',
              }}>
              {t('detail.title')}
            </Text>
          ),
          headerTitleStyle: {
            color: Colors[colorScheme].text,
            fontSize: 20,
            fontWeight: '700',
          },
          headerTintColor: Colors[colorScheme].tint,
        }}
      />

      {isLoading && !article ? (
        <View style={styles.center}>
          <ActivityIndicator />
          <ThemedText style={styles.centerText}>{t('common.loading')}</ThemedText>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <ThemedText type="subtitle">{t('news.title')}</ThemedText>
          <ThemedText style={styles.centerText}>{error}</ThemedText>
          <Pressable onPress={() => router.back()} style={styles.retryButton}>
            <ThemedText type="defaultSemiBold">{t('common.retry')}</ThemedText>
          </Pressable>
        </View>
      ) : !article ? (
        <View style={styles.center}>
          <ThemedText type="subtitle">{t('news.emptyTitle')}</ThemedText>
          <Pressable onPress={() => router.back()} style={styles.retryButton}>
            <ThemedText type="defaultSemiBold">{t('common.retry')}</ThemedText>
          </Pressable>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            {article.imageUrl ? (
              <Image source={{ uri: article.imageUrl }} style={styles.image} contentFit="cover" />
            ) : (
              <View style={[styles.image, { backgroundColor: Colors[colorScheme].surface }]} />
            )}

            <Pressable
              hitSlop={12}
              onPress={() => toggleFavorite(article.id)}
              style={({ pressed }) => [
                styles.favoriteFab,
                { borderColor: Colors[colorScheme].border },
                pressed && { opacity: 0.9 },
              ]}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={20}
                color={isFavorite ? '#e11d48' : Colors[colorScheme].mutedText}
              />
            </Pressable>
          </View>

          <View style={styles.textBlock}>
            <ThemedText style={[styles.meta, { color: Colors[colorScheme].mutedText }]}>
              {(article.source ?? '') + (article.publishedAt ? ` • ${article.publishedAt}` : '')}
            </ThemedText>

            <ThemedText style={styles.title}>{article.title}</ThemedText>

            {article.description ? (
              <ThemedText style={[styles.description, { color: Colors[colorScheme].mutedText }]}>
                {article.description}
              </ThemedText>
            ) : null}

            {article.content ? <ThemedText style={styles.body}>{article.content}</ThemedText> : null}

            {article.link ? (
              <Pressable
                onPress={() => Linking.openURL(article.link!)}
                style={({ pressed }) => [
                  styles.linkButton,
                  { borderColor: Colors[colorScheme].border },
                  pressed && { opacity: 0.9 },
                ]}>
                <Ionicons name="open-outline" size={18} color={Colors[colorScheme].tint} />
                <ThemedText style={[styles.linkText, { color: Colors[colorScheme].tint }]}>
                  {t('detail.openSource')}
                </ThemedText>
              </Pressable>
            ) : null}
          </View>
        </ScrollView>
      )}
    </ThemedView>
  );
}
