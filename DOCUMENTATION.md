# Live हिंदुस्तान - Documentation

## Overview

Live हिंदुस्तान is a modern Hindi news portal built with Next.js 16, TypeScript, and Tailwind CSS. This documentation covers the project architecture, components, and implementation details.

## Preview

![Live Hindustan Preview](preview.png)

## Wireframe

![Live Hindustan Wireframe](wireframe.png)

---

## Part A: Project Architecture

### Tech Stack
- **Framework:** Next.js 16.0.5 with Turbopack
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 4.x
- **Testing:** Jest 29.x with React Testing Library

### Directory Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with TopNav & BottomFooter
│   ├── page.tsx            # Homepage
│   ├── loading.tsx         # Loading state
│   ├── not-found.tsx       # 404 page
│   ├── global-error.tsx    # Global error boundary
│   ├── globals.css         # Global styles & animations
│   ├── story/
│   │   └── [slug]/         # Dynamic story pages
│   ├── category/
│   │   └── [slug]/         # Dynamic category pages
│   └── search/
│       └── page.tsx        # Search page
├── components/             # Reusable UI components
│   ├── TopNav.tsx          # Header navigation
│   ├── BottomFooter.tsx    # Site footer
│   ├── StoryCard.tsx       # News card (small/medium/large)
│   ├── FlashTicker.tsx     # Breaking news ticker
│   ├── TopStories.tsx      # Hero section
│   ├── CategoryBlock.tsx   # Category news section
│   ├── TrendingPanel.tsx   # Sidebar trending widget
│   ├── LoadingState.tsx    # Loading spinner
│   ├── EmptyState.tsx      # Empty/error state
│   └── index.ts            # Barrel exports
├── data/
│   └── newsData.ts         # Mock data & helper functions
├── types/
│   ├── news.ts             # Type definitions
│   └── index.ts            # Type exports
└── __tests__/              # Jest tests
    ├── newsData.test.ts    # Data helper tests
    └── components/
        └── StoryCard.test.tsx
```

### Routing Structure

| Route | Description |
|-------|-------------|
| `/` | Homepage with featured stories, categories |
| `/story/[slug]` | Individual story detail page |
| `/category/[slug]` | Category listing page |
| `/search?q=` | Search results page |

---

## Part B: Component Reference

### TopNav
Header component with logo, navigation, search, and mobile menu.

```tsx
<TopNav />
```

**Features:**
- Responsive navigation menu
- Mobile hamburger menu
- Live search with redirect
- Social media links

---

### BottomFooter
Site footer with multiple sections.

```tsx
<BottomFooter />
```

**Features:**
- Newsletter subscription form
- Social media links
- Category links
- Copyright information

---

### StoryCard
Versatile news card component with three size variants.

```tsx
interface StoryCardProps {
  item: NewsItem;
  size?: 'small' | 'medium' | 'large';
  showImage?: boolean;
}

<StoryCard item={newsItem} size="medium" />
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `item` | `NewsItem` | required | News article data |
| `size` | `CardSize` | `'medium'` | Card size variant |
| `showImage` | `boolean` | `true` | Show/hide thumbnail |

---

### FlashTicker
Animated breaking news ticker.

```tsx
<FlashTicker />
```

**Features:**
- Auto-rotating headlines
- Animation pause on hover
- Breaking news styling

---

### TopStories
Hero section displaying featured stories.

```tsx
<TopStories />
```

**Layout:**
- Main featured story (large)
- Side stories grid (4 items)

---

### CategoryBlock
Category section with news grid.

```tsx
interface CategoryBlockProps {
  title: string;
  slug: string;
  items: NewsItem[];
  color?: string;
}

<CategoryBlock 
  title="देश" 
  slug="desh" 
  items={newsItems} 
/>
```

---

### TrendingPanel
Sidebar widget showing trending stories.

```tsx
interface TrendingPanelProps {
  items: NewsItem[];
}

<TrendingPanel items={trendingNews} />
```

---

### LoadingState / EmptyState
State display components.

```tsx
<LoadingState />
<EmptyState message="कोई डेटा नहीं मिला" />
```

---

## Part C: Data Layer

### NewsItem Type

```typescript
interface NewsItem {
  id: string;
  title: string;
  summary: string;
  body: string;
  thumbnail: string | null;
  category: string;
  categorySlug: string;
  author: string;
  publishedAt: string;
  readTime: number;
  slug: string;
  featured: boolean;
  breaking: boolean;
}
```

### Category Type

```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
  color: string;
}
```

### Helper Functions

| Function | Parameters | Returns | Description |
|----------|------------|---------|-------------|
| `getAllNews()` | - | `NewsItem[]` | Get all news items |
| `getAllCategories()` | - | `Category[]` | Get all categories |
| `getFeaturedNews()` | - | `NewsItem[]` | Get featured stories |
| `getBreakingNews()` | - | `NewsItem[]` | Get breaking news |
| `getNewsByCategory(slug)` | `string` | `NewsItem[]` | Filter by category |
| `getNewsById(id)` | `string` | `NewsItem \| undefined` | Find by ID |
| `getNewsBySlug(slug)` | `string` | `NewsItem \| undefined` | Find by slug |
| `getLatestNews(count)` | `number` | `NewsItem[]` | Get latest N items |
| `searchNews(query)` | `string` | `NewsItem[]` | Search news |
| `getCategoryBySlug(slug)` | `string` | `Category \| undefined` | Find category |
| `getRelatedNews(slug, excludeId, count)` | `string, string, number` | `NewsItem[]` | Related stories |

### Available Categories

| Hindi Name | Slug |
|------------|------|
| देश | `desh` |
| विदेश | `videsh` |
| उत्तर प्रदेश | `uttar-pradesh` |
| बिहार | `bihar` |
| क्रिकेट | `cricket` |
| बॉलीवुड | `bollywood` |
| बिज़नेस | `business` |
| टेक्नोलॉजी | `technology` |

---

## Part D: Development Guide

### Getting Started

```bash
# Install dependencies
npm install

# Run development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Project Configuration

#### next.config.ts
```typescript
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  turbopack: {},
};
```

#### Tailwind CSS
Custom animations and utilities are defined in `globals.css`:
- `animate-fadeIn` - Fade in animation
- `animate-slideDown` - Slide down animation
- `animate-slideUp` - Slide up animation
- Custom scrollbar styling
- Line clamp utilities

### Deployment (Netlify)

1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`

`netlify.toml` configuration:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Adding New Content

1. **Add news articles** in `src/data/newsData.ts`:
   - Add to `newsItems` array
   - Use unique `id` and `slug`
   - Set `categorySlug` to match existing category

2. **Add new category**:
   - Add to `categories` array in `newsData.ts`
   - Category page auto-generates from slug

### Code Style

- Use TypeScript for all files
- Follow ESLint configuration
- Use Tailwind CSS utilities
- Components should be in PascalCase
- Files should match component names

---

## Features Checklist

- [x] Responsive design (mobile-first)
- [x] Hindi language support
- [x] Breaking news ticker
- [x] Dynamic routing (stories, categories)
- [x] Search functionality
- [x] Related stories
- [x] Trending sidebar
- [x] Error handling (404, global error)
- [x] Loading states
- [x] SEO metadata
- [x] Social sharing buttons
- [x] Unit tests

---

## License

This project is for educational purposes. See LICENSE file for details.
