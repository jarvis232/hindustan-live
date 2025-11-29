import Link from "next/link";

export default function StoryNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-4">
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
              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          स्टोरी नहीं मिली
        </h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          माफ़ कीजिए, आप जो खबर खोज रहे हैं वह उपलब्ध नहीं है। हो सकता है कि यह
          खबर हटा दी गई हो या लिंक गलत हो।
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            होम पेज पर जाएं
          </Link>
          <Link
            href="/search"
            className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-lg hover:bg-red-50 transition-colors font-medium"
          >
            खबर खोजें
          </Link>
        </div>
      </div>
    </div>
  );
}
