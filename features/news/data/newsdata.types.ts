import type { NewsCategory } from '@/features/news/domain/news';

export type NewsdataCategory = NewsCategory;

export type NewsdataArticle = {
  article_id: string;
  title: string;
  description?: string | null;
  content?: string | null;
  link?: string | null;
  image_url?: string | null;
  source_id?: string | null;
  source_name?: string | null;
  pubDate?: string | null;
  country?: string[] | null;
  category?: string[] | null;
  language?: string | null;
};

export type NewsdataLatestResponse = {
  status: 'success' | 'error';
  totalResults?: number;
  results?: NewsdataArticle[];
  nextPage?: string;
  message?: string;
};
