import type { Article, NewsCategory } from '../domain/news';
import type { GetLatestNewsResult, NewsRepository } from '../domain/news-repository';

import { newsdata } from './newsdata';
import { mapNewsdataToArticle } from './newsdata.mapper';

export class NewsdataNewsRepository implements NewsRepository {
  async getLatest(args: {
    category: NewsCategory;
    language: 'en' | 'es';
    query?: string;
    page?: string;
    size?: number;
  }): Promise<GetLatestNewsResult> {
    const response = await newsdata.latest({
      category: args.category,
      language: args.language,
      query: args.query,
      page: args.page,
      size: args.size,
    });

    if (response.status !== 'success') {
      throw new Error(response.message || 'Failed to load news');
    }

    const items = (response.results ?? []).map(mapNewsdataToArticle);

    return { items, nextPage: response.nextPage };
  }

  async getById(args: { id: string; language: 'en' | 'es' }): Promise<Article> {
    const remote = await newsdata.getById({ id: args.id, language: args.language });
    return mapNewsdataToArticle(remote);
  }
}
