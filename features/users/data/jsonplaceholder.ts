import type { Post, User } from '@/features/users/data/jsonplaceholder.types';

const BASE_URL = 'https://jsonplaceholder.org';

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, init);

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(
      `Request failed (${response.status}): ${text.trim() || response.statusText || 'Unknown error'}`
    );
  }

  return (await response.json()) as T;
}

export const jsonplaceholder = {
  getPosts: () => fetchJson<Post[]>('/posts'),
  getPost: (id: number) => fetchJson<Post>(`/posts/${id}`),
  getUsers: () => fetchJson<User[]>('/users'),
  getUser: (id: number) => fetchJson<User>(`/users/${id}`),
};
