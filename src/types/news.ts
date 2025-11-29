// Type definitions for news portal

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  body: string;
  thumbnail: string | null;
  category: string;
  categorySlug: string;
  author: string;
  publishedAt: string;
  readTime: number;
  slug: string;
  featured: boolean;
  breaking: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  color: string;
}

export type CardSize = 'small' | 'medium' | 'large';
