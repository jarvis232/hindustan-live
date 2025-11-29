"use client";

import {
  FlashTicker,
  TopStories,
  CategoryBlock,
  TrendingPanel,
} from "@/components";
import { getAllCategories, getNewsByCategory, getLatestNews } from "@/data/newsData";

export default function HomePage() {
  const categories = getAllCategories();
  const displayCategories = categories.slice(0, 4);
  const trendingNews = getLatestNews(6);

  return (
    <div className="animate-fadeIn">
      {/* Breaking News Ticker */}
      <FlashTicker />

      {/* Hero Section */}
      <TopStories />

      {/* Main Content with Sidebar */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {displayCategories.map((category) => {
              const categoryNews = getNewsByCategory(category.slug);
              return (
                <CategoryBlock
                  key={category.slug}
                  title={category.name}
                  slug={category.slug}
                  items={categoryNews}
                />
              );
            })}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              <TrendingPanel items={trendingNews} />

              {/* Ad Placeholder */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <div className="bg-gray-200 h-64 rounded flex items-center justify-center">
                  <span className="text-gray-500 text-sm">विज्ञापन</span>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-red-600 pb-2">
                  त्वरित लिंक
                </h3>
                <ul className="space-y-2">
                  {categories.map((cat) => (
                    <li key={cat.slug}>
                      <a
                        href={`/category/${cat.slug}`}
                        className="text-gray-600 hover:text-red-600 transition-colors flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-red-600 rounded-full" />
                        {cat.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* More Categories */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.slice(4).map((category) => {
              const categoryNews = getNewsByCategory(category.slug);
              return (
                <CategoryBlock
                  key={category.slug}
                  title={category.name}
                  slug={category.slug}
                  items={categoryNews}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}