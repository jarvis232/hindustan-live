import Link from "next/link";
import { getAllCategories } from "@/data/newsData";

export default function CategoryNotFound() {
  const categories = getAllCategories();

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
              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          कैटेगरी नहीं मिली
        </h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          माफ़ कीजिए, आप जो कैटेगरी खोज रहे हैं वह उपलब्ध नहीं है।
        </p>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            उपलब्ध कैटेगरी:
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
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

        <Link
          href="/"
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium inline-block"
        >
          होम पेज पर जाएं
        </Link>
      </div>
    </div>
  );
}
