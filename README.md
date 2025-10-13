# Clarity Cookie

A modern Next.js 15 application built with TypeScript, Tailwind CSS, and best practices.

## 🚀 Features

- ⚡ **Next.js 15** - Latest version with App Router
- 🎨 **Tailwind CSS v4** - Utility-first CSS framework
- 📘 **TypeScript** - Type safety and better developer experience
- 🎯 **ESLint** - Code linting and quality checks
- 💅 **Prettier** - Code formatting with Tailwind plugin
- 🔥 **Turbopack** - Fast bundler for development
- 📁 **Organized Structure** - Clean folder organization

## 📦 Project Structure

```
clarity-cookie/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   ├── lib/              # Library code and utilities
│   ├── hooks/            # Custom React hooks
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Utility functions
├── public/               # Static assets
└── ...config files
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create environment file:

```bash
cp .env.example .env.local
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Building for Production

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript compiler check

## 🎨 Code Style

This project uses:

- **ESLint** for code linting
- **Prettier** for code formatting (with Tailwind CSS plugin)
- **EditorConfig** for consistent editor configuration

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🚢 Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

This Next.js app can be deployed to any platform that supports Node.js:

- AWS
- Google Cloud
- Azure
- DigitalOcean
- Railway
- Render

## 📄 License

MIT
