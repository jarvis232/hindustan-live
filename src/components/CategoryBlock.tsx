import Link from 'next/link';
import { NewsItem } from '@/types';
import StoryCard from './StoryCard';

interface CategoryBlockProps {
  title: string;
  slug: string;
  items: NewsItem[];
  color?: string;
}

export default function CategoryBlock({ title, slug, items, color = '#dc2626' }: CategoryBlockProps) {
  if (items.length === 0) return null;

  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div 
              className="w-1.5 h-8 rounded-full"
              style={{ backgroundColor: color }}
            />
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
              {title}
            </h2>
          </div>
          <Link
            href={`/category/${slug}`}
            className="text-sm font-medium hover:underline flex items-center gap-1"
            style={{ color }}
          >
            सभी देखें
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.slice(0, 4).map((item) => (
            <StoryCard key={item.id} item={item} size="medium" />
          ))}
        </div>
      </div>
    </section>
  );
}
