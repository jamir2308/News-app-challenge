import type { Article, NewsCategory } from './news';

export type GetLatestNewsResult = {
  items: Article[];
  nextPage?: string;
};

export interface NewsRepository {
  getLatest(args: {
    category: NewsCategory;
    language: 'en' | 'es';
    query?: string;
    page?: string;
    size?: number;
  }): Promise<GetLatestNewsResult>;

  getById(args: { id: string; language: 'en' | 'es' }): Promise<Article>;
}
