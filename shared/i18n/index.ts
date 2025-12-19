import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      tabs: {
        news: 'News',
        favorites: 'Favorites',
        users: 'Users',
      },
      auth: {
        title: 'Welcome',
        subtitle: 'Sign in to continue',
        email: 'Email',
        password: 'Password',
        signIn: 'Sign in',
        signOut: 'Sign out',
        forgotPassword: 'Forgot Password?',
        orSignInWith: 'Or sign in with',
        noAccount: "Don't have an account?",
        signUp: 'Sign Up',
      },
      news: {
        title: 'Discover',
        searchPlaceholder: 'Search news…',
        results: '{{count}} result',
        results_plural: '{{count}} results',
        emptyTitle: 'No results',
        emptyBody: 'Try a different search.',
        categories: {
          all: 'All',
          technology: 'Technology',
          business: 'Business',
          sports: 'Sports',
        },
      },
      common: {
        retry: 'Retry',
        loading: 'Loading…',
      },
      users: {
        title: 'Users',
        searchPlaceholder: 'Search users…',
      },
      favorites: {
        title: 'Favorites',
        emptyTitle: 'No favorites yet',
        emptyBody: 'Tap the heart to save a news item.',
      },
      detail: {
        title: 'News detail',
        openSource: 'Open source',
      },
    },
  },
  es: {
    translation: {
      tabs: {
        news: 'Noticias',
        favorites: 'Favoritos',
        users: 'Usuarios',
      },
      auth: {
        title: 'Bienvenido',
        subtitle: 'Inicia sesión para continuar',
        email: 'Correo',
        password: 'Contraseña',
        signIn: 'Ingresar',
        signOut: 'Cerrar sesión',
        forgotPassword: '¿Olvidaste tu contraseña?',
        orSignInWith: 'O ingresa con',
        noAccount: '¿No tienes cuenta?',
        signUp: 'Regístrate',
      },
      news: {
        title: 'Descubrir',
        searchPlaceholder: 'Buscar noticias…',
        results: '{{count}} resultado',
        results_plural: '{{count}} resultados',
        emptyTitle: 'Sin resultados',
        emptyBody: 'Prueba con otra búsqueda.',
        categories: {
          all: 'Todo',
          technology: 'Tecnología',
          business: 'Negocios',
          sports: 'Deportes',
        },
      },
      common: {
        retry: 'Reintentar',
        loading: 'Cargando…',
      },
      users: {
        title: 'Usuarios',
        searchPlaceholder: 'Buscar usuarios…',
      },
      favorites: {
        title: 'Favoritos',
        emptyTitle: 'Aún no hay favoritos',
        emptyBody: 'Toca el corazón para guardar una noticia.',
      },
      detail: {
        title: 'Detalle',
        openSource: 'Abrir fuente',
      },
    },
  },
} as const;

const STORAGE_KEY = 'conexa-language';

const deviceLanguage = Localization.getLocales()[0]?.languageCode ?? 'en';
const initialLanguage = deviceLanguage === 'es' ? 'es' : 'en';

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

void (async () => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'es') {
      await i18n.changeLanguage(stored);
    }
  } catch {
    // ignore
  }
})();

export async function setAppLanguage(lng: 'en' | 'es') {
  await AsyncStorage.setItem(STORAGE_KEY, lng);
  await i18n.changeLanguage(lng);
}

export { i18n };
