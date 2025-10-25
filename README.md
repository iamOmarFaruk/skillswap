# SkillSwap

A simple, modern web app that connects people who want to learn new skills with local experts who can teach them.

Live site: https://skillswap-azure.vercel.app/

## What this project does

SkillSwap helps learners discover skills, explore instructor profiles, and book sessions. It’s fast, responsive, and easy to use on any device.

## Key features

- Beautiful, responsive UI built with Tailwind and DaisyUI
- Browse popular skills with ratings and categories
- Detailed skill pages with instructor info
- Authentication-ready (Firebase configured)
- User profile page for basic account management
- Smooth animations and toasts for a friendly UX

## Tech stack and npm packages

Runtime packages:
- react, react-dom, react-router-dom
- firebase
- swiper (carousel), aos (scroll animations), animate.css
- @react-spring/web (spring-based animations)
- react-hot-toast (notifications)
- react-icons (icons)
- daisyui (Tailwind component library)

Build and tooling:
- vite (bundler/dev server)
- tailwindcss, @tailwindcss/vite, @tailwindcss/postcss, postcss, autoprefixer
- eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals
- TypeScript types for React DOM usage: @types/react, @types/react-dom

## Getting started

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Optional: Preview the production build locally

```bash
npm run preview
```

---

If you’re exploring the codebase, the main app lives in `src/` with routes under `src/pages`, UI components in `src/components`, and shared context in `src/context`.
├── App.jsx

└── index.css

