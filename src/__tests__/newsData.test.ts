/**
 * Unit tests for newsData.ts helper functions
 */

import {
  newsItems,
  categories,
  getFeaturedNews,
  getBreakingNews,
  getNewsByCategory,
  getNewsById,
  getNewsBySlug,
  getLatestNews,
  searchNews,
  getCategoryBySlug,
  getAllCategories,
  getAllNews,
  getRelatedNews,
} from "@/data/newsData";

describe("newsData", () => {
  describe("newsItems", () => {
    it("should have at least one news item", () => {
      expect(newsItems.length).toBeGreaterThan(0);
    });

    it("should have required fields for each news item", () => {
      newsItems.forEach((item) => {
        expect(item).toHaveProperty("id");
        expect(item).toHaveProperty("title");
        expect(item).toHaveProperty("summary");
        expect(item).toHaveProperty("body");
        expect(item).toHaveProperty("category");
        expect(item).toHaveProperty("categorySlug");
        expect(item).toHaveProperty("slug");
        expect(item).toHaveProperty("author");
        expect(item).toHaveProperty("publishedAt");
      });
    });
  });

  describe("categories", () => {
    it("should have at least one category", () => {
      expect(categories.length).toBeGreaterThan(0);
    });

    it("should have required fields for each category", () => {
      categories.forEach((cat) => {
        expect(cat).toHaveProperty("id");
        expect(cat).toHaveProperty("name");
        expect(cat).toHaveProperty("slug");
        expect(cat).toHaveProperty("color");
      });
    });
  });

  describe("getFeaturedNews", () => {
    it("should return only featured news items", () => {
      const featured = getFeaturedNews();
      featured.forEach((item) => {
        expect(item.featured).toBe(true);
      });
    });
  });

  describe("getBreakingNews", () => {
    it("should return only breaking news items", () => {
      const breaking = getBreakingNews();
      breaking.forEach((item) => {
        expect(item.breaking).toBe(true);
      });
    });
  });

  describe("getNewsByCategory", () => {
    it("should return news items for a valid category slug", () => {
      const deshNews = getNewsByCategory("desh");
      deshNews.forEach((item) => {
        expect(item.categorySlug).toBe("desh");
      });
    });

    it("should return empty array for invalid category slug", () => {
      const news = getNewsByCategory("nonexistent-category");
      expect(news).toEqual([]);
    });
  });

  describe("getNewsById", () => {
    it("should return news item for valid id", () => {
      const news = getNewsById("news-001");
      expect(news).toBeDefined();
      expect(news?.id).toBe("news-001");
    });

    it("should return undefined for invalid id", () => {
      const news = getNewsById("invalid-id");
      expect(news).toBeUndefined();
    });
  });

  describe("getNewsBySlug", () => {
    it("should return news item for valid slug", () => {
      const firstItem = newsItems[0];
      const news = getNewsBySlug(firstItem.slug);
      expect(news).toBeDefined();
      expect(news?.slug).toBe(firstItem.slug);
    });

    it("should return undefined for invalid slug", () => {
      const news = getNewsBySlug("nonexistent-slug");
      expect(news).toBeUndefined();
    });
  });

  describe("getLatestNews", () => {
    it("should return the specified number of news items", () => {
      const latest = getLatestNews(5);
      expect(latest.length).toBeLessThanOrEqual(5);
    });

    it("should return news sorted by date (newest first)", () => {
      const latest = getLatestNews(10);
      for (let i = 0; i < latest.length - 1; i++) {
        const currentDate = new Date(latest[i].publishedAt).getTime();
        const nextDate = new Date(latest[i + 1].publishedAt).getTime();
        expect(currentDate).toBeGreaterThanOrEqual(nextDate);
      }
    });
  });

  describe("searchNews", () => {
    it("should find news by title", () => {
      const firstItem = newsItems[0];
      const titleWord = firstItem.title.split(" ")[0];
      const results = searchNews(titleWord);
      expect(results.length).toBeGreaterThan(0);
    });

    it("should find news by category", () => {
      const results = searchNews("क्रिकेट");
      results.forEach((item) => {
        const matchesCategory = item.category.toLowerCase().includes("क्रिकेट".toLowerCase());
        const matchesTitle = item.title.toLowerCase().includes("क्रिकेट".toLowerCase());
        const matchesSummary = item.summary.toLowerCase().includes("क्रिकेट".toLowerCase());
        expect(matchesCategory || matchesTitle || matchesSummary).toBe(true);
      });
    });

    it("should return empty array for no matches", () => {
      const results = searchNews("xyznonexistent123");
      expect(results).toEqual([]);
    });

    it("should be case insensitive", () => {
      const results1 = searchNews("CRICKET");
      const results2 = searchNews("cricket");
      expect(results1.length).toBe(results2.length);
    });
  });

  describe("getCategoryBySlug", () => {
    it("should return category for valid slug", () => {
      const category = getCategoryBySlug("desh");
      expect(category).toBeDefined();
      expect(category?.slug).toBe("desh");
    });

    it("should return undefined for invalid slug", () => {
      const category = getCategoryBySlug("nonexistent");
      expect(category).toBeUndefined();
    });
  });

  describe("getAllCategories", () => {
    it("should return all categories", () => {
      const allCats = getAllCategories();
      expect(allCats).toEqual(categories);
    });
  });

  describe("getAllNews", () => {
    it("should return all news items", () => {
      const allNews = getAllNews();
      expect(allNews).toEqual(newsItems);
    });
  });

  describe("getRelatedNews", () => {
    it("should return news from the same category", () => {
      const firstItem = newsItems[0];
      const related = getRelatedNews(firstItem.categorySlug, firstItem.id);
      related.forEach((item) => {
        expect(item.categorySlug).toBe(firstItem.categorySlug);
      });
    });

    it("should exclude the specified news item", () => {
      const firstItem = newsItems[0];
      const related = getRelatedNews(firstItem.categorySlug, firstItem.id);
      const ids = related.map((item) => item.id);
      expect(ids).not.toContain(firstItem.id);
    });

    it("should respect the count limit", () => {
      const firstItem = newsItems[0];
      const related = getRelatedNews(firstItem.categorySlug, firstItem.id, 2);
      expect(related.length).toBeLessThanOrEqual(2);
    });
  });
});
