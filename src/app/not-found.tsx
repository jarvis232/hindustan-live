import Link from "next/link";
import { getAllCategories } from "@/data/newsData";

export default function NotFound() {
  const categories = getAllCategories();

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="mb-6">
          <span className="text-9xl font-bold text-red-600">404</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          पेज नहीं मिला
        </h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          माफ़ कीजिए, आप जो पेज खोज रहे हैं वह उपलब्ध नहीं है। 
          हो सकता है कि यह पेज हटा दिया गया हो या URL गलत हो।
        </p>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            लोकप्रिय कैटेगरी:
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="bg-red-100 text-red-600 px-4 py-2 rounded-full hover:bg-red-600 hover:text-white transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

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
