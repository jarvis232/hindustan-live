import axios from 'axios';
import type { Article } from './types';

export async function fetchNews(category?: string): Promise<Article[]> {
  const apiKey = process.env.NEXT_PUBLIC_NEWSAPI_KEY;
  try {
    if (!apiKey) throw new Error('No API key');
    const catMap: Record<string, string> = { 
      national: 'general', 
      cricket: 'sports', 
      entertainment: 'entertainment', 
      business: 'business', 
      astrology: 'general' 
    };
    const apiCategory = catMap[category || 'national'];
    const url = `https://newsapi.org/v2/top-headlines?country=in&category=${apiCategory}&apiKey=${apiKey}`;
    const { data } = await axios.get(url);
    return data.articles.map((a: any) => ({
      id: a.url.split('/').pop() || Math.random().toString(),
      title: a.title,
      description: a.description,
      image: a.urlToImage,
      date: new Date(a.publishedAt).toISOString().split('T')[0],
      category: category || 'national',
      content: a.content || 'Read more...',
    }));
  } catch {
    // Fallback to mock if API fails (e.g., no key or error)
    const mock = (await import('../data/mockNews.json')).default as Article[];
    return mock.filter(a => !category || a.category === category);
  }
}