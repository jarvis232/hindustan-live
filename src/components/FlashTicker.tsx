'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBreakingNews, getLatestNews } from '@/data/newsData';
import { NewsItem } from '@/types';

export default function FlashTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Get breaking news, or latest news if no breaking news
  const breakingNews = getBreakingNews();
  const items: NewsItem[] = breakingNews.length > 0 ? breakingNews : getLatestNews(5);

  useEffect(() => {
    if (items.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <div className="bg-red-600 text-white py-2 overflow-hidden">
      <div className="container mx-auto px-4 flex items-center gap-4">
        {/* Label */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <span className="font-bold text-sm uppercase tracking-wide">ब्रेकिंग</span>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/30 shrink-0"></div>

        {/* Ticker Content */}
        <div className="flex-1 overflow-hidden">
          <div 
            className="transition-transform duration-500 ease-in-out"
            style={{ transform: `translateY(-${currentIndex * 100}%)` }}
          >
            {items.map((item, index) => (
              <Link
                key={item.id}
                href={`/story/${item.slug}`}
                className={`block truncate hover:underline ${index === currentIndex ? '' : 'h-0 overflow-hidden'}`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Navigation */}
        {items.length > 1 && (
          <div className="hidden sm:flex items-center gap-1 shrink-0">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-white' : 'bg-white/40'
                }`}
                aria-label={`समाचार ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
