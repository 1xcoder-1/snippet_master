# How it Works

A deep dive into the architecture of Snippet Master.

## Core Architecture

### Next.js & App Router
Snippet Master uses the Next.js App Router for server-side rendering and client-side navigation. All API routes are located in `app/api/`.

### Database & Auth
- **Drizzle ORM**: Used for type-safe database queries.
- **Neon**: Serverless PostgreSQL for data persistence.
- **NextAuth.js**: Handles Google OAuth login and session persistence.
- **User Ownership**: Snippets are scoped to the authenticated user ID.

### State Management
- **`use-snippets` Hook**: Centralized logic for fetching, creating, and updating snippets.
- **Caching**: Fragments and search results are cached using LRU-Cache for optimal performance.
- **Theme**: Controlled via a custom `use-theme` hook and `next-themes`.

## Advanced Features

### Command Palette
The **Cmd + K** palette (powered by `cmdk`) provides global access:
- **Instant Search**: Fuzzy-matching across snippet titles, categories, and tags.
- **Global Actions**: Create new snippets or log out from anywhere.
- **Keyboard Navigation**: Fully accessible using `↑↓` and `Enter`.

### Sharing System
- **Public Shares**: Snippets can be marked as public, creating a separate shareable URL.
- **Styling**: Shared snippets can "include custom styling," persisting the specific theme/fonts to external viewers.
- **Expirations**: Optional automatic expiration logic and cleanup for shared links.

### Syntax Highlighting
Snippets are rendered using `Prism.js` via `react-syntax-highlighter` for the best performance and language coverage.
- **Mobile Friendly**: All views are fully responsive with mobile-tailored editors.

## Deployment

The app is optimized for Vercel, with Neon providing the serverless database layer for quick scaling.
