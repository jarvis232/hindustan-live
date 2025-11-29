import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryBySlug, getNewsByCategory, getAllCategories, getLatestNews } from "@/data/newsData";
import { StoryCard, TrendingPanel } from "@/components";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "कैटेगरी नहीं मिली",
    };
  }

  return {
    title: `${category.name} समाचार`,
    description: `${category.name} से जुड़ी ताज़ा खबरें और अपडेट्स पढ़ें।`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const news = getNewsByCategory(slug);
  const allCategories = getAllCategories();
  const trendingNews = getLatestNews(6);

  return (
    <div className="animate-fadeIn">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-red-600">
              होम
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">{category.name}</h1>
          <p className="text-red-100 mt-2">
            {category.name} से जुड़ी सभी ताज़ा खबरें
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {news.length > 0 ? (
              <div className="space-y-6">
                {/* Featured Story */}
                {news[0] && (
                  <StoryCard item={news[0]} size="large" />
                )}

                {/* Other Stories */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {news.slice(1).map((newsItem) => (
                    <StoryCard key={newsItem.id} item={newsItem} size="medium" />
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <svg
                  className="w-16 h-16 text-gray-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  कोई खबर नहीं मिली
                </h3>
                <p className="text-gray-500">
                  इस कैटेगरी में अभी कोई खबर उपलब्ध नहीं है।
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              <TrendingPanel items={trendingNews} />

              {/* Other Categories */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-red-600 pb-2">
                  अन्य कैटेगरी
                </h3>
                <ul className="space-y-2">
                  {allCategories
                    .filter((cat) => cat.slug !== slug)
                    .map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          href={`/category/${cat.slug}`}
                          className="text-gray-600 hover:text-red-600 transition-colors flex items-center gap-2"
                        >
                          <span className="w-2 h-2 bg-red-600 rounded-full" />
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Ad Placeholder */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <div className="bg-gray-200 h-64 rounded flex items-center justify-center">
                  <span className="text-gray-500 text-sm">विज्ञापन</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
