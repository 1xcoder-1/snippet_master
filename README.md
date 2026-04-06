# Snippet Master

A minimalist, high-performance code snippet manager for developers. Built with Next.js, Drizzle ORM, and Tailwind CSS.

## Features

- **Quick Management**: Create, edit, and organize snippets with ease.
- **Syntax Highlighting**: Support for 20+ languages including JS, Python, Go, Rust, and more.
- **Tagging & Categories**: Organize your library with custom tags and folders.
- **Version History**: Automatically track changes and restore previous versions of your code.
- **Command Palette (Cmd + K)**: Navigate the entire app and search snippets instantly via keyboard.
- **Advanced Search**: Filter by language, category, or tags. Supports Regular Expressions (Regex).
- **Snippet Sharing**: Generate public links with optional expiration and custom styling.
- **Authentication**: Secure login via Google (NextAuth).

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Database**: Drizzle ORM with Neon (PostgreSQL)
- **Styling**: Tailwind CSS / Lucide Icons
- **Components**: Radix UI / Shadcn UI
- **Editor**: CodeMirror / react-syntax-highlighter

## Quick Start

1. **Clone the repo**:
   ```bash
   git clone https://github.com/1xcoder-1/snippet_master.git
   cd snippet_master
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file and add:
   ```env
   DATABASE_URL=your_postgres_url
   GOOGLE_CLIENT_ID=your_google_id
   GOOGLE_CLIENT_SECRET=your_google_secret
   NEXTAUTH_SECRET=your_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to see the app.
