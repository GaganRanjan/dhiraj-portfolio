# Dhiraj Rana — Portfolio

Personal portfolio for **Dhiraj Rana**, HR & Operations Leader. Single-page, scroll-driven site with an animated iridescent WebGL aurora background and motion throughout.

> **AI assistants / new contributors:** read [`START_HERE.md`](START_HERE.md) first, then [`CODEBASE.md`](CODEBASE.md).

## Stack
React 19 · TypeScript · Vite 5 · TailwindCSS 3 · Three.js (R3F, aurora shader only) · GSAP + ScrollTrigger · Lenis

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/
npm run preview
```

> macOS native-binary error (`@rollup/rollup-darwin-arm64` / esbuild "service was stopped")? See the fix in [`START_HERE.md`](START_HERE.md) §3.

## Structure
```
src/
  components/3d/        WebGL aurora background
  components/sections/  Hero, About, WhatIDo, Skills, Career, Initiatives, Contact
  components/ui/        Navbar, cursor, scroll progress, loading screen, social
  data/                 all site copy (edit here, not JSX)
  utils/                GSAP animations + scroll timelines
  index.css             design system
```

## Edit content
All text/metrics live in `src/data/*.ts`. Colors/fonts in `tailwind.config.js` + `src/index.css`.

## Deploy
Vercel-ready (`vercel.json` SPA rewrite). Build command `npm run build`, output `dist/`.
