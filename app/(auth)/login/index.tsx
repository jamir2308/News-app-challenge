import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';

import { useAuthStore } from '@/features/auth/presentation/use-auth-store';
import { ThemedText } from '@/shared/components/themed-text';
import { ThemedView } from '@/shared/components/themed-view';
import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { Colors } from '@/shared/theme/theme';

import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { styles } from './_styles';

export default function LoginScreen() {
  const { t } = useTranslation();
  const colorScheme = useColorScheme() ?? 'light';

  const signIn = useAuthStore((s) => s.signIn);

  const [email, setEmail] = useState('john@mailinator.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const inputStyle = useMemo(() => {
    const isDark = colorScheme === 'dark';
    return {
      backgroundColor: isDark ? '#111827' : '#ffffff',
      borderColor: isDark ? '#263043' : '#E7ECF3',
      color: Colors[colorScheme].text,
    };
  }, [colorScheme]);

  const tint = Colors[colorScheme].tint;

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <ThemedText type="title" style={styles.title}>
              {t('auth.title')}
            </ThemedText>
            <ThemedText style={styles.subtitle}>{t('auth.subtitle')}</ThemedText>
          </View>

          <View style={styles.form}>
            <ThemedText style={styles.label}>{t('auth.email')}</ThemedText>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="example@gmail.com"
              placeholderTextColor={Colors[colorScheme].icon}
              autoCapitalize="none"
              keyboardType="email-address"
              style={[styles.input, inputStyle]}
            />

            <ThemedText style={styles.label}>{t('auth.password')}</ThemedText>
            <View style={[styles.inputWrap, inputStyle]}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••••••"
                placeholderTextColor={Colors[colorScheme].icon}
                secureTextEntry={!isPasswordVisible}
                style={[styles.inputInner, { color: inputStyle.color }]}
              />
              <Pressable
                hitSlop={10}
                onPress={() => setIsPasswordVisible((v) => !v)}
                style={styles.eyeButton}>
                <Ionicons
                  name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={Colors[colorScheme].icon}
                />
              </Pressable>
            </View>

            <Pressable onPress={() => {}} style={styles.forgotWrap}>
              <ThemedText style={[styles.forgotText, { color: tint }]}>
                {t('auth.forgotPassword') ?? 'Forgot Password?'}
              </ThemedText>
            </Pressable>

            {error ? <ThemedText style={styles.error}>{error}</ThemedText> : null}

            <Pressable
              disabled={isSubmitting}
              onPress={async () => {
                try {
                  setIsSubmitting(true);
                  setError(undefined);
                  await signIn(email.trim(), password);

                  // Move to the root tabs stack.
                  router.replace('/');
                } catch (error: unknown) {
                  setError((error as Error)?.message ?? t('auth.invalidCredentials'));
                } finally {
                  setIsSubmitting(false);
                }
              }}
              style={({ pressed }) => [
                styles.primaryButton,
                { backgroundColor: tint },
                pressed && { opacity: 0.92 },
                isSubmitting && { opacity: 0.7 },
              ]}>
              <ThemedText style={styles.primaryButtonText}>{t('auth.signIn')}</ThemedText>
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={[styles.dividerLine, { backgroundColor: Colors[colorScheme].border }]} />
              <ThemedText style={[styles.dividerText, { color: Colors[colorScheme].mutedText }]}>
                {t('auth.orSignInWith') ?? 'Or sign in with'}
              </ThemedText>
              <View style={[styles.dividerLine, { backgroundColor: Colors[colorScheme].border }]} />
            </View>

            <View style={styles.socialRow}>
              <Pressable
                onPress={() => {}}
                style={[styles.socialButton, { borderColor: Colors[colorScheme].border }]}>
                <Ionicons name="logo-apple" size={20} color={Colors[colorScheme].text} />
              </Pressable>
              <Pressable
                onPress={() => {}}
                style={[styles.socialButton, { borderColor: Colors[colorScheme].border }]}>
                <Ionicons name="logo-google" size={20} color={Colors[colorScheme].text} />
              </Pressable>
              <Pressable
                onPress={() => {}}
                style={[styles.socialButton, { borderColor: Colors[colorScheme].border }]}>
                <Ionicons name="logo-facebook" size={20} color={Colors[colorScheme].text} />
              </Pressable>
            </View>

            <View style={styles.footerRow}>
              <ThemedText style={[styles.footerText, { color: Colors[colorScheme].mutedText }]}>
                {t('auth.noAccount') ?? "Don't have an account?"}
              </ThemedText>
              <Pressable onPress={() => {}}>
                <ThemedText style={[styles.footerLink, { color: tint }]}>
                  {t('auth.signUp') ?? 'Sign Up'}
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}
