export type NewsCategory = 'all' | 'technology' | 'business' | 'sports';

export type Article = {
  id: string;
  title: string;
  description?: string;
  content?: string;
  imageUrl?: string;
  link?: string;
  source?: string;
  publishedAt?: string;
  categories?: string[];
};
