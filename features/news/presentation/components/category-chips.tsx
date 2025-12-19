import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import type { NewsCategory } from '@/features/news/domain/news';
import { ThemedText } from '@/shared/components/themed-text';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { Colors } from '@/shared/theme/theme';

type CategoryDef = {
  key: NewsCategory;
  label: string;
};

type Props = {
  categories: CategoryDef[];
  selected: NewsCategory;
  onSelect: (category: NewsCategory) => void;
};

export const CategoryChips = memo(function CategoryChips({
  categories,
  selected,
  onSelect,
}: Props) {
  const colorScheme = useColorScheme() ?? 'light';
  const tint = Colors[colorScheme].tint;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      {categories.map((c) => {
        const isSelected = c.key === selected;

        return (
          <Pressable
            key={c.key}
            onPress={() => onSelect(c.key)}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: isSelected ? tint : Colors[colorScheme].surface,
                borderColor: isSelected ? tint : Colors[colorScheme].border,
              },
              pressed && { opacity: 0.9 },
            ]}>
            <ThemedText
              numberOfLines={1}
              style={[
                styles.chipText,
                { color: isSelected ? '#fff' : Colors[colorScheme].mutedText },
              ]}>
              {c.label}
            </ThemedText>
          </Pressable>
        );
      })}
      <View style={styles.trailingSpace} />
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 10,
    paddingTop: 10,
    paddingBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    height: 34,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  trailingSpace: {
    width: 2,
  },
});
