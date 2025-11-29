# Live हिंदुस्तान

A modern Hindi news portal clone built with Next.js 16, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16.0.5-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC)

## 📸 Preview

![Live Hindustan Preview](preview.png)

## 🎨 Wireframe

![Live Hindustan Wireframe](wireframe.png)

## ✨ Features

- 📱 **Responsive Design** - Mobile-first approach
- 🇮🇳 **Hindi Language** - Full Hindi content support
- ⚡ **Fast Performance** - Next.js 16 with Turbopack
- 🔍 **Search** - Full-text search functionality
- 📰 **Dynamic Routes** - Story and category pages
- 🎯 **Breaking News** - Animated ticker component
- 📊 **Trending Panel** - Sidebar trending stories
- 🧪 **Tested** - Jest unit tests included

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📁 Project Structure

```
src/
├── app/                 # Next.js pages
│   ├── story/[slug]/    # Story detail pages
│   ├── category/[slug]/ # Category pages
│   └── search/          # Search page
├── components/          # UI components
├── data/                # Mock data
├── types/               # TypeScript types
└── __tests__/           # Unit tests
```

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run Jest tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |

## 📦 Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Jest** - Testing framework
- **React Testing Library** - Component testing

## 📂 Key Components

| Component | Description |
|-----------|-------------|
| `TopNav` | Header with navigation and search |
| `BottomFooter` | Site footer |
| `StoryCard` | News card (small/medium/large) |
| `FlashTicker` | Breaking news ticker |
| `TopStories` | Hero section |
| `CategoryBlock` | Category news grid |
| `TrendingPanel` | Sidebar trending widget |

## 📖 Documentation

See [DOCUMENTATION.md](./DOCUMENTATION.md) for detailed documentation.

## 🎨 Categories

- देश (National)
- विदेश (International)
- उत्तर प्रदेश (Uttar Pradesh)
- बिहार (Bihar)
- क्रिकेट (Cricket)
- बॉलीवुड (Bollywood)
- बिज़नेस (Business)
- टेक्नोलॉजी (Technology)

## 📄 License

This project is for educational purposes. See [LICENSE](./LICENSE) for details.
