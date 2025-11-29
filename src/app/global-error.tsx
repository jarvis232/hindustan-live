"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console in development
    console.error("Global Error:", error);
  }, [error]);

  return (
    <html lang="hi">
      <body className="bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-center px-4 max-w-md">
          <div className="mb-6">
            <svg
              className="w-24 h-24 text-red-600 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            कुछ गलत हो गया
          </h1>
          <p className="text-gray-600 mb-8">
            क्षमा करें, कोई अप्रत्याशित त्रुटि हो गई है। कृपया पुनः प्रयास करें।
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={reset}
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              पुनः प्रयास करें
            </button>
            <Link
              href="/"
              className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-lg hover:bg-red-50 transition-colors font-medium"
            >
              होम पेज पर जाएं
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
