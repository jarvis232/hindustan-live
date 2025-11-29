"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { searchNews, getAllCategories, getLatestNews } from "@/data/newsData";
import { StoryCard, LoadingState, TrendingPanel } from "@/components";
import { NewsItem, Category } from "@/types";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(query);
  const [results, setResults] = useState<NewsItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const categories: Category[] = getAllCategories();
  const trendingNews = getLatestNews(6);

  useEffect(() => {
    setSearchQuery(query);
    if (query) {
      setIsSearching(true);
      // Simulate search delay
      const timer = setTimeout(() => {
        const searchResults = searchNews(query);
        setResults(searchResults);
        setIsSearching(false);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <div className="animate-fadeIn">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            समाचार खोजें
          </h1>
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="खबर खोजें..."
              className="w-full px-6 py-4 pr-14 rounded-lg text-lg focus:outline-none focus:ring-4 focus:ring-red-300"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 text-white p-3 rounded-lg hover:bg-red-700 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {isSearching ? (
              <LoadingState />
            ) : query ? (
              <>
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  &quot;{query}&quot; के लिए {results.length} परिणाम
                </h2>

                {results.length > 0 ? (
                  <div className="space-y-4">
                    {results.map((item) => (
                      <StoryCard key={item.id} item={item} size="medium" />
                    ))}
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
                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      कोई परिणाम नहीं मिला
                    </h3>
                    <p className="text-gray-500 mb-4">
                      &quot;{query}&quot; से संबंधित कोई खबर नहीं मिली।
                    </p>
                    <p className="text-gray-500 text-sm">
                      कृपया अलग शब्दों का उपयोग करके खोजें।
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  लोकप्रिय खोजें
                </h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["राजनीति", "क्रिकेट", "बॉलीवुड", "बजट", "मौसम"].map((term) => (
                    <Link
                      key={term}
                      href={`/search?q=${encodeURIComponent(term)}`}
                      className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-red-100 hover:text-red-600 transition-colors"
                    >
                      {term}
                    </Link>
                  ))}
                </div>

                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  कैटेगरी द्वारा ब्राउज़ करें
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className="bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-lg text-center hover:from-red-600 hover:to-red-700 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              <TrendingPanel items={trendingNews} />

              {/* Category Links */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-red-600 pb-2">
                  कैटेगरी
                </h3>
                <ul className="space-y-2">
                  {categories.map((cat) => (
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
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <SearchContent />
    </Suspense>
  );
}
