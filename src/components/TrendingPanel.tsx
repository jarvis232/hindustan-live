import Link from 'next/link';
import { NewsItem } from '@/types';

interface TrendingPanelProps {
  items: NewsItem[];
}

export default function TrendingPanel({ items }: TrendingPanelProps) {
  return (
    <aside className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 px-5 py-4">
        <h3 className="text-white font-bold text-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          ट्रेंडिंग
        </h3>
      </div>

      {/* List */}
      <div className="divide-y divide-gray-100">
        {items.slice(0, 6).map((item, index) => (
          <Link
            key={item.id}
            href={`/story/${item.slug}`}
            className="flex gap-4 p-4 hover:bg-gray-50 transition-colors group"
          >
            {/* Number */}
            <span className="text-2xl font-bold text-gray-200 group-hover:text-red-200 transition-colors shrink-0 w-8">
              {String(index + 1).padStart(2, '0')}
            </span>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <span 
                className="text-xs font-bold uppercase tracking-wide"
                style={{ color: getCategoryColor(item.categorySlug) }}
              >
                {item.category}
              </span>
              <h4 className="font-medium text-gray-900 text-sm leading-snug line-clamp-2 mt-1 group-hover:text-red-600 transition-colors">
                {item.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}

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
