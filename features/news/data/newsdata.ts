import type { NewsdataCategory, NewsdataLatestResponse } from '@/features/news/data/newsdata.types';

const BASE_URL = 'https://newsdata.io/api/1';

const getApiKey = () => {
  const key = process.env.EXPO_PUBLIC_NEWSDATA_API_KEY;
  if (!key) {
    throw new Error(
      'Missing EXPO_PUBLIC_NEWSDATA_API_KEY. Create a .env file (see .env.example) and restart Expo.'
    );
  }
  return key;
};

const toQueryString = (params: Record<string, string | undefined>) => {
  const usp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) usp.set(key, value);
  }
  return usp.toString();
};

async function fetchJson<T>(pathWithQuery: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${pathWithQuery}`, init);

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(
      `Request failed (${response.status}): ${text.trim() || response.statusText || 'Unknown error'}`
    );
  }

  return (await response.json()) as T;
}

export const newsdata = {
  latest: (args: {
    category: NewsdataCategory;
    query?: string;
    language: 'en' | 'es';
    id?: string;
    page?: string;
    size?: number;
  }) => {
    const apiKey = getApiKey();

    const category = args.category === 'all' ? undefined : args.category;

    const query = toQueryString({
      apikey: apiKey,
      language: args.language,
      category,
      id: args.id,
      q: args.query?.trim() ? args.query.trim() : undefined,
      page: args.page,
      image: '1',
      removeduplicate: '1',
    });

    return fetchJson<NewsdataLatestResponse>(`/latest?${query}`);
  },

  getById: async (args: { id: string; language: 'en' | 'es' }) => {
    const response = await newsdata.latest({
      category: 'all',
      language: args.language,
      id: args.id,
    });

    const article = response.results?.[0];
    if (!article) {
      throw new Error('Article not found');
    }

    return article;
  },
};
