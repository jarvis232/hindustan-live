import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedNews, getLatestNews } from '@/data/newsData';

export default function TopStories() {
  // Get featured news or fall back to latest
  const featured = getFeaturedNews();
  const latest = getLatestNews(5);
  
  const main = featured[0] || latest[0];
  const side = featured.length > 1 
    ? featured.slice(1, 5) 
    : latest.slice(1, 5);

  if (!main) return null;

  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Featured Story */}
          <div className="lg:col-span-2">
            <article className="group relative h-[300px] md:h-[450px] rounded-2xl overflow-hidden">
              {/* Background Image */}
              {main.thumbnail ? (
                <Image
                  src={main.thumbnail}
                  alt={main.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-700" />
              )}
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                {/* Category & Breaking */}
                <div className="flex items-center gap-3 mb-3">
                  <Link 
                    href={`/category/${main.categorySlug}`}
                    className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full uppercase tracking-wide hover:bg-red-700 transition-colors"
                  >
                    {main.category}
                  </Link>
                  {main.breaking && (
                    <span className="px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full animate-pulse">
                      ब्रेकिंग
                    </span>
                  )}
                </div>

                {/* Title */}
                <Link href={`/story/${main.slug}`}>
                  <h2 className="text-white text-2xl md:text-4xl font-bold leading-tight hover:text-red-300 transition-colors line-clamp-3">
                    {main.title}
                  </h2>
                </Link>

                {/* Summary */}
                <p className="hidden md:block text-gray-300 mt-3 line-clamp-2 max-w-2xl">
                  {main.summary}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-3 mt-4 text-gray-400 text-sm">
                  <span>{main.author}</span>
                  <span>•</span>
                  <span>{main.readTime} मिनट में पढ़ें</span>
                </div>
              </div>
            </article>
          </div>

          {/* Side Stories */}
          <div className="space-y-4">
            {side.map((item) => (
              <article 
                key={item.id}
                className="group flex gap-4 bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Image */}
                <Link 
                  href={`/story/${item.slug}`}
                  className="relative w-28 h-20 shrink-0 rounded-lg overflow-hidden bg-gray-100"
                >
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="112px"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-red-100 to-red-200" />
                  )}
                </Link>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <Link 
                    href={`/category/${item.categorySlug}`}
                    className="text-xs font-bold uppercase tracking-wide hover:underline"
                    style={{ color: getCategoryColor(item.categorySlug) }}
                  >
                    {item.category}
                  </Link>
                  <Link href={`/story/${item.slug}`}>
                    <h3 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2 mt-1 group-hover:text-red-600 transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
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
