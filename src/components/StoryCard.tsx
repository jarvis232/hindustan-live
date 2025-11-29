import Image from 'next/image';
import Link from 'next/link';
import { NewsItem, CardSize } from '@/types';

interface StoryCardProps {
  item: NewsItem;
  size?: CardSize;
  showImage?: boolean;
}

// Format date in Hindi
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('hi-IN', {
    day: 'numeric',
    month: 'short',
  });
}

// Get relative time
function getTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 60) return `${diffMins} मिनट पहले`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} घंटे पहले`;
  
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} दिन पहले`;
  
  return formatDate(dateString);
}

export default function StoryCard({ item, size = 'medium', showImage = true }: StoryCardProps) {
  const isSmall = size === 'small';
  const isLarge = size === 'large';

  return (
    <article className={`group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 ${isLarge ? 'lg:flex' : ''}`}>
      {/* Image */}
      {showImage && (
        <Link 
          href={`/story/${item.slug}`}
          className={`block relative overflow-hidden bg-gray-100 ${
            isLarge ? 'lg:w-2/3 aspect-video lg:aspect-auto lg:h-full' : 
            isSmall ? 'h-32' : 'h-48'
          }`}
        >
          {item.thumbnail ? (
            <Image
              src={item.thumbnail}
              alt={item.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes={isLarge ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 640px) 100vw, 33vw'}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
              <svg className="w-12 h-12 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
          )}
          
          {/* Breaking Badge */}
          {item.breaking && (
            <span className="absolute top-2 left-2 px-2 py-1 bg-red-600 text-white text-xs font-bold rounded animate-pulse">
              ब्रेकिंग
            </span>
          )}
        </Link>
      )}

      {/* Content */}
      <div className={`p-4 ${isLarge ? 'lg:w-1/3 lg:flex lg:flex-col lg:justify-center' : ''}`}>
        {/* Category */}
        <Link href={`/category/${item.categorySlug}`}>
          <span 
            className="inline-block text-xs font-bold uppercase tracking-wide mb-2 hover:underline"
            style={{ color: getCategoryColor(item.categorySlug) }}
          >
            {item.category}
          </span>
        </Link>

        {/* Title */}
        <Link href={`/story/${item.slug}`}>
          <h3 className={`font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors ${
            isLarge ? 'text-xl md:text-2xl line-clamp-3' :
            isSmall ? 'text-sm line-clamp-2' : 'text-lg line-clamp-2'
          }`}>
            {item.title}
          </h3>
        </Link>

        {/* Summary (only for large cards) */}
        {isLarge && (
          <p className="hidden lg:block text-gray-600 mt-3 line-clamp-2">
            {item.summary}
          </p>
        )}

        {/* Meta */}
        <div className={`flex items-center gap-2 text-gray-500 mt-3 ${isSmall ? 'text-xs' : 'text-sm'}`}>
          <span>{item.author}</span>
          <span>•</span>
          <time dateTime={item.publishedAt}>{getTimeAgo(item.publishedAt)}</time>
        </div>
      </div>
    </article>
  );
}

// Category colors
function getCategoryColor(slug: string): string {
  const colors: Record<string, string> = {
    'desh': '#dc2626',
    'videsh': '#2563eb',
    'uttar-pradesh': '#059669',
    'bihar': '#d97706',
    'cricket': '#7c3aed',
    'bollywood': '#db2777',
    'business': '#0891b2',
    'technology': '#4f46e5',
  };
  return colors[slug] || '#dc2626';
}
