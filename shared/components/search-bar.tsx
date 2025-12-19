import Ionicons from '@expo/vector-icons/Ionicons';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { Colors } from '@/shared/theme/theme';

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  onClear?: () => void;
};

export const SearchBar = memo(function SearchBar({
  value,
  onChangeText,
  placeholder,
  onClear,
}: Props) {
  const colorScheme = useColorScheme() ?? 'light';

  const inputColors = useMemo(() => {
    const isDark = colorScheme === 'dark';
    return {
      backgroundColor: isDark ? '#0f172a' : Colors[colorScheme].surface,
      borderColor: isDark ? '#233047' : Colors[colorScheme].border,
      color: Colors[colorScheme].text,
    };
  }, [colorScheme]);

  return (
    <View style={[styles.container, inputColors]}>
      <Ionicons name="search" size={18} color={Colors[colorScheme].mutedText} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors[colorScheme].mutedText}
        autoCapitalize="none"
        autoCorrect={false}
        style={[styles.input, { color: inputColors.color }]}
      />
      {!!value && (
        <Pressable
          testID="searchbar-clear"
          hitSlop={10}
          onPress={() => {
            onChangeText('');
            onClear?.();
          }}
          style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
          <Ionicons name="close-circle" size={18} color={Colors[colorScheme].mutedText} />
        </Pressable>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    height: 46,
    borderRadius: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
});
