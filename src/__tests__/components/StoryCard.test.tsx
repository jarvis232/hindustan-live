/**
 * Unit tests for StoryCard component
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import StoryCard from "@/components/StoryCard";
import { NewsItem } from "@/types";

const mockNewsItem: NewsItem = {
  id: "test-001",
  title: "टेस्ट शीर्षक - यह एक परीक्षण समाचार है",
  summary: "यह एक परीक्षण सारांश है जो समाचार का विवरण देता है।",
  body: "यह समाचार का पूर्ण विवरण है।",
  thumbnail: "https://example.com/image.jpg",
  category: "देश",
  categorySlug: "desh",
  author: "टेस्ट लेखक",
  publishedAt: "2025-01-15T10:00:00Z",
  readTime: 3,
  slug: "test-news-slug",
  featured: true,
  breaking: false,
};

describe("StoryCard", () => {
  it("should render news title", () => {
    render(<StoryCard item={mockNewsItem} />);
    expect(screen.getByText(mockNewsItem.title)).toBeInTheDocument();
  });

  it("should render category name", () => {
    render(<StoryCard item={mockNewsItem} />);
    expect(screen.getByText(mockNewsItem.category)).toBeInTheDocument();
  });

  it("should have correct link to story page", () => {
    render(<StoryCard item={mockNewsItem} />);
    const links = screen.getAllByRole("link");
    const storyLink = links.find((link) =>
      link.getAttribute("href")?.includes(`/story/${mockNewsItem.slug}`)
    );
    expect(storyLink).toBeInTheDocument();
  });

  it("should render with small size", () => {
    render(<StoryCard item={mockNewsItem} size="small" />);
    expect(screen.getByText(mockNewsItem.title)).toBeInTheDocument();
  });

  it("should render with medium size", () => {
    render(<StoryCard item={mockNewsItem} size="medium" />);
    expect(screen.getByText(mockNewsItem.title)).toBeInTheDocument();
  });

  it("should render with large size", () => {
    render(<StoryCard item={mockNewsItem} size="large" />);
    expect(screen.getByText(mockNewsItem.title)).toBeInTheDocument();
  });

  it("should not render image when showImage is false", () => {
    render(<StoryCard item={mockNewsItem} showImage={false} />);
    const images = screen.queryAllByRole("img");
    expect(images.length).toBe(0);
  });

  it("should render image when showImage is true or default", () => {
    render(<StoryCard item={mockNewsItem} showImage={true} />);
    const images = screen.queryAllByRole("img");
    expect(images.length).toBeGreaterThan(0);
  });
});

describe("StoryCard with null thumbnail", () => {
  const itemWithoutThumbnail: NewsItem = {
    ...mockNewsItem,
    thumbnail: null,
  };

  it("should render without crashing when thumbnail is null", () => {
    render(<StoryCard item={itemWithoutThumbnail} />);
    expect(screen.getByText(mockNewsItem.title)).toBeInTheDocument();
  });
});
