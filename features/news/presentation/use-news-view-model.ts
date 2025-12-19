import { useMemo } from 'react';

import type { NewsState } from './use-news-store';
import { useNewsStore } from './use-news-store';

export const useNewsViewModel = () => {
  const articlesByCategory = useNewsStore((s: NewsState) => s.articlesByCategory);
  const selectedCategory = useNewsStore((s: NewsState) => s.selectedCategory);

  const isLoadingNews = useNewsStore((s: NewsState) => s.isLoadingNews);
  const isLoadingMoreNews = useNewsStore((s: NewsState) => s.isLoadingMoreNews);
  const newsError = useNewsStore((s: NewsState) => s.newsError);

  const favoriteArticleIds = useNewsStore((s: NewsState) => s.favoriteArticleIds);

  const setSelectedCategory = useNewsStore((s: NewsState) => s.setSelectedCategory);
  const fetchNews = useNewsStore((s: NewsState) => s.fetchNews);
  const fetchMoreNews = useNewsStore((s: NewsState) => s.fetchMoreNews);
  const fetchArticleById = useNewsStore((s: NewsState) => s.fetchArticleById);

  const toggleFavorite = useNewsStore((s: NewsState) => s.toggleFavorite);
  const isFavorite = useNewsStore((s: NewsState) => s.isFavorite);

  return useMemo(
    () => ({
      articlesByCategory,
      selectedCategory,
      isLoadingNews,
      isLoadingMoreNews,
      newsError,
      favoriteArticleIds,
      setSelectedCategory,
      fetchNews,
      fetchMoreNews,
      fetchArticleById,
      toggleFavorite,
      isFavorite,
    }),
    [
      articlesByCategory,
      favoriteArticleIds,
      fetchArticleById,
      fetchMoreNews,
      fetchNews,
      isFavorite,
      isLoadingMoreNews,
      isLoadingNews,
      newsError,
      selectedCategory,
      setSelectedCategory,
      toggleFavorite,
    ]
  );
};
