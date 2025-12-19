export type Post = {
  id: number;
  slug: string;
  url: string;
  title: string;
  content: string;
  image: string;
  thumbnail: string;
  status: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  userId: number;
};

export type User = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  website: string;
  birthDate: string;
};
