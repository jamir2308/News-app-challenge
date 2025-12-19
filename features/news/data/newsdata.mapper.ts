import type { Article } from '../domain/news';
import type { NewsdataArticle } from './newsdata.types';

export const mapNewsdataToArticle = (a: NewsdataArticle): Article => {
  return {
    id: a.article_id,
    title: a.title,
    description: a.description ?? undefined,
    content: a.content ?? undefined,
    imageUrl: a.image_url ?? undefined,
    link: a.link ?? undefined,
    source: a.source_name ?? a.source_id ?? undefined,
    publishedAt: a.pubDate ?? undefined,
    categories: a.category ?? undefined,
  };
};
