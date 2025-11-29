'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { categories } from '@/data/newsData';

export default function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const currentDate = new Date().toLocaleDateString('hi-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Strip */}
      <div className="bg-gradient-to-r from-red-700 to-red-600 text-white text-sm py-1.5">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <time dateTime={new Date().toISOString()} className="hidden sm:block">
            {currentDate}
          </time>
          <nav className="flex items-center gap-4">
            <Link href="#" className="hover:underline">ई-पेपर</Link>
            <Link href="#" className="hover:underline">वीडियो</Link>
            <Link href="#" className="hover:underline hidden sm:inline">फोटो</Link>
          </nav>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Menu Button (Mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            aria-label="मेनू"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-bold">
              <span className="text-red-600">Live</span>
              <span className="text-gray-900">हिंदुस्तान</span>
            </h1>
          </Link>

          {/* Search Button */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg"
            aria-label="खोजें"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="mt-3 animate-fadeIn">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="समाचार खोजें..."
                className="w-full px-4 py-3 pr-12 border-2 border-red-200 rounded-full focus:outline-none focus:border-red-500"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-red-600 hover:text-red-800"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Navigation */}
      <nav className="border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1 py-2 overflow-x-auto">
            <li>
              <Link
                href="/"
                className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-red-600 hover:text-white transition-colors"
              >
                होम
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/category/${cat.slug}`}
                  className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-red-600 hover:text-white transition-colors whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Nav */}
          {menuOpen && (
            <div className="lg:hidden py-4 animate-slideDown">
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-red-100"
                  >
                    होम
                  </Link>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/category/${cat.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-red-100"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
