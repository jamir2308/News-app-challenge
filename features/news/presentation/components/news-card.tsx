import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Article } from '@/features/news/domain/news';
import { ThemedText } from '@/shared/components/themed-text';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { Colors } from '@/shared/theme/theme';

type Props = {
  article: Article;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
  categoryLabel?: string;
};

export const NewsCard = memo(function NewsCard({
  article,
  isFavorite,
  onPress,
  onToggleFavorite,
  categoryLabel,
}: Props) {
  const colorScheme = useColorScheme() ?? 'light';

  const cardColors = useMemo(() => {
    const isDark = colorScheme === 'dark';
    return {
      backgroundColor: isDark ? '#0b1220' : '#ffffff',
      borderColor: isDark ? '#233047' : Colors[colorScheme].border,
      shadowColor: '#000',
    };
  }, [colorScheme]);

  const subtitle = article.source || categoryLabel || '';
  const date = article.publishedAt ? ` • ${article.publishedAt}` : '';

  return (
    <Pressable testID="newscard-root" onPress={onPress} style={({ pressed }) => [pressed && styles.pressed]}>
      <View style={[styles.card, cardColors]}>
        <View style={styles.row}>
          <View style={styles.thumbWrap}>
            {article.imageUrl ? (
              <Image
                source={{ uri: article.imageUrl }}
                style={styles.thumb}
                contentFit="cover"
                transition={120}
              />
            ) : (
              <View style={[styles.thumb, { backgroundColor: Colors[colorScheme].surface }]} />
            )}
          </View>

          <View style={styles.content}>
            <View style={styles.topRow}>
              <View style={styles.metaWrap}>
                {subtitle ? (
                  <ThemedText
                    numberOfLines={1}
                    style={[styles.meta, { color: Colors[colorScheme].mutedText }]}>
                    {subtitle}{date}
                  </ThemedText>
                ) : null}
              </View>

              <Pressable
                testID="newscard-favorite"
                hitSlop={12}
                onPress={(event) => {
                  event?.stopPropagation?.();
                  onToggleFavorite();
                }}
                style={({ pressed }) => [
                  styles.heart,
                  { borderColor: Colors[colorScheme].border },
                  pressed && { opacity: 0.85 },
                ]}>
                <Ionicons
                  name={isFavorite ? 'heart' : 'heart-outline'}
                  size={18}
                  color={isFavorite ? '#e11d48' : Colors[colorScheme].mutedText}
                />
              </Pressable>
            </View>

            <ThemedText numberOfLines={2} style={styles.title}>
              {article.title}
            </ThemedText>

            {!!article.description && (
              <ThemedText
                numberOfLines={2}
                style={[styles.desc, { color: Colors[colorScheme].mutedText }]}>
                {article.description}
              </ThemedText>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  pressed: { opacity: 0.92 },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    padding: 14,
    gap: 12,
    alignItems: 'center',
  },
  thumbWrap: {
    width: 120,
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  heart: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
  },
  content: {
    flex: 1,
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  metaWrap: {
    flex: 1,
  },
  meta: {
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 20,
  },
  desc: {
    fontSize: 13,
    lineHeight: 18,
  },
});
