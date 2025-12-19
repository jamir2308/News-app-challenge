import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { i18n } from '@/shared/i18n';

import { NewsdataNewsRepository } from '../data/newsdata-news-repository';
import type { Article, NewsCategory } from '../domain/news';
import type { NewsRepository } from '../domain/news-repository';

type CategoryCache = {
  items: Article[];
  fetchedAt: number;
  nextPage?: string;
};

export type NewsState = {
  articlesByCategory: Record<NewsCategory, CategoryCache | undefined>;
  selectedCategory: NewsCategory;

  isLoadingNews: boolean;
  isLoadingMoreNews: boolean;

  newsError?: string;

  favoriteArticleIds: string[];

  setSelectedCategory: (category: NewsCategory) => void;

  fetchNews: (args: { category: NewsCategory; force?: boolean }) => Promise<void>;
  fetchMoreNews: (args: { category: NewsCategory }) => Promise<void>;
  fetchArticleById: (id: string) => Promise<Article>;

  toggleFavorite: (articleId: string) => void;
  isFavorite: (articleId: string) => boolean;
};

const newsRepo: NewsRepository = new NewsdataNewsRepository();

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return 'Unknown error';
};

const CACHE_TTL_MS = 10 * 60 * 1000;

const dedupeArticles = (items: Article[]) => {
  const map = new Map<string, Article>();
  for (const item of items) map.set(item.id, item);
  return Array.from(map.values());
};

const getNewsLanguage = (): 'en' | 'es' => {
  const lng = i18n.language;
  return lng?.toLowerCase().startsWith('es') ? 'es' : 'en';
};

const storage = createJSONStorage(() => ({
  getItem: async (name) => {
    const value = await AsyncStorage.getItem(name);
    if (value != null) return value;

    const legacy = await AsyncStorage.getItem('conexa-storage');
    if (legacy != null) {
      await AsyncStorage.setItem(name, legacy);
      return legacy;
    }

    return null;
  },
  setItem: AsyncStorage.setItem,
  removeItem: AsyncStorage.removeItem,
}));

export const useNewsStore = create<NewsState>()(
  persist(
    (set, get) => ({
      articlesByCategory: {
        all: undefined,
        technology: undefined,
        business: undefined,
        sports: undefined,
      },
      selectedCategory: 'all',

      isLoadingNews: false,
      isLoadingMoreNews: false,

      newsError: undefined,

      favoriteArticleIds: [],

      setSelectedCategory: (category) => {
        set({ selectedCategory: category });
      },

      fetchNews: async ({ category, force }) => {
        const cache = get().articlesByCategory[category];
        const now = Date.now();

        if (!force && cache && cache.items.length > 0 && now - cache.fetchedAt < CACHE_TTL_MS) {
          return;
        }

        set({ isLoadingNews: true, newsError: undefined });
        try {
          const response = await newsRepo.getLatest({
            category,
            language: getNewsLanguage(),
          });

          set((state) => ({
            articlesByCategory: {
              ...state.articlesByCategory,
              [category]: { items: response.items, fetchedAt: now, nextPage: response.nextPage },
            },
            isLoadingNews: false,
          }));
        } catch (error) {
          set({ newsError: getErrorMessage(error), isLoadingNews: false });
        }
      },

      fetchMoreNews: async ({ category }) => {
        const cache = get().articlesByCategory[category];
        const now = Date.now();

        // If cache is stale, do a fresh fetch instead.
        if (!cache || cache.items.length === 0 || now - cache.fetchedAt >= CACHE_TTL_MS) {
          await get().fetchNews({ category, force: true });
          return;
        }

        if (!cache.nextPage) return;
        if (get().isLoadingMoreNews) return;

        set({ isLoadingMoreNews: true, newsError: undefined });
        try {
          const response = await newsRepo.getLatest({
            category,
            language: getNewsLanguage(),
            page: cache.nextPage,
          });

          set((state) => {
            const prev = state.articlesByCategory[category]?.items ?? [];
            const combined = dedupeArticles([...prev, ...response.items]);

            return {
              articlesByCategory: {
                ...state.articlesByCategory,
                [category]: {
                  items: combined,
                  fetchedAt: now,
                  nextPage: response.nextPage,
                },
              },
              isLoadingMoreNews: false,
            };
          });
        } catch (error) {
          set({ newsError: getErrorMessage(error), isLoadingMoreNews: false });
        }
      },

      fetchArticleById: async (id) => {
        const state = get();
        for (const cache of Object.values(state.articlesByCategory)) {
          const existing = cache?.items.find((a) => a.id === id);
          if (existing) return existing;
        }

        const article = await newsRepo.getById({ id, language: getNewsLanguage() });
        set((s) => ({
          articlesByCategory: {
            ...s.articlesByCategory,
            all: {
              items: [article, ...(s.articlesByCategory.all?.items ?? [])],
              fetchedAt: s.articlesByCategory.all?.fetchedAt ?? Date.now(),
            },
          },
        }));
        return article;
      },

      toggleFavorite: (articleId) => {
        set((state) => {
          const isFavorite = state.favoriteArticleIds.includes(articleId);

          if (isFavorite) {
            return {
              favoriteArticleIds: state.favoriteArticleIds.filter((id) => id !== articleId),
            };
          }

          return { favoriteArticleIds: [articleId, ...state.favoriteArticleIds] };
        });
      },

      isFavorite: (articleId) => {
        return get().favoriteArticleIds.includes(articleId);
      },
    }),
    {
      name: 'conexa-news',
      storage,
      partialize: (state) => ({
        favoriteArticleIds: state.favoriteArticleIds,
        articlesByCategory: state.articlesByCategory,
      }),
    }
  )
);
