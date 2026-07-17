# START HERE 👋

**You are an AI assistant picking up this project mid-stream. Read this whole file first, then read `CODEBASE.md` in the same folder. Together they tell you everything you need to continue without re-exploring.**

---

## 1. What this is

A **personal portfolio website for Dhiraj Rana** — an **HR & Operations Leader** based in Dehradun, India.
It is a single-page, scroll-driven site with a modern "AI-advanced" look: an animated **iridescent WebGL aurora background**, smooth scrolling, and motion/reveal animations throughout.

It is a **front-end only** project — no backend, no database, no API, no login, no tests.

**Goal of the site:** make a viewer feel Dhiraj is modern, tech-savvy, and fluent with AI tools — while clearly communicating his HR + Operations expertise (talent, people ops, compliance, process, P&L).

---

## 2. Tech stack

- **React 19** + **TypeScript** (strict)
- **Vite 5** (bundler / dev server)
- **TailwindCSS 3** + a custom CSS design system in `src/index.css`
- **Three.js** + **@react-three/fiber** + **@react-three/drei** → used **only** for the WebGL aurora shader (there is no 3D model)
- **GSAP** + ScrollTrigger → entrance animations, scroll reveals, counters, the rotating hero word, timeline draw
- **Lenis** → smooth scrolling (desktop only)
- Icons: `lucide-react` + `react-icons`. ⚠️ `lucide-react` has **no `Linkedin` export** — use `FaLinkedinIn` from `react-icons/fa`.

---

## 3. How to run it

```bash
npm install
npm run dev        # → http://localhost:5173
```

Other commands:
```bash
npm run build      # tsc -b && vite build → dist/
npm run preview    # serve the production build (port 4173)
npm run lint
```

### ⚠️ If the build/dev fails with a native-binary error
On macOS you may hit: `Cannot find module @rollup/rollup-darwin-arm64`, esbuild `"The service was stopped"`, or `library load disallowed by system policy`. The platform-native binaries get stripped/blocked. Fix:

```bash
# rollup
rm -rf node_modules/@rollup/rollup-darwin-arm64
npm i @rollup/rollup-darwin-arm64@$(node -p "require('./node_modules/rollup/package.json').version") --no-save --force
# esbuild
rm -rf node_modules/@esbuild/darwin-arm64
npm i @esbuild/darwin-arm64@$(node -p "require('./node_modules/esbuild/package.json').version") --no-save --force
# clear quarantine
xattr -dr com.apple.quarantine node_modules/@rollup node_modules/@esbuild
```
(`npm i` alone does NOT fix it — npm optional-deps bug. Must `rm` the dir then force-install. On Linux/Windows you likely won't hit this at all.)

---

## 4. Design direction (already decided — keep it consistent)

- **Aesthetic:** "Iridescent Aurora" — dark background (`#07070D`) with vibrant gradient color (indigo → violet → fuchsia → cyan → teal). Glassmorphism cards, gradient borders, grain overlay, custom cursor.
- **Hero:** generative WebGL aurora (shader + particle field), animates by time, very subtle mouse parallax. **No human/3D character** (an old FBX model was removed).
- **Fonts:** Space Grotesk (display/headings), Inter (body), JetBrains Mono (labels/eyebrows).
- **Positioning / copy:** lead with **HR & Operations**. Content is drawn from Dhiraj's résumé (roles, metrics, skills) and lives entirely in `src/data/*.ts`.

**To change site text/content, edit `src/data/*.ts` — not the JSX.**

---

## 5. Project structure (quick map)

```
src/
  main.tsx, App.tsx               entry + providers (loading screen, lazy MainContainer, Vercel analytics)
  index.css                       ★ design system: colors, glass, gradients, buttons, cursor, grain
  context/LoadingContext.tsx      { isLoading, percent }
  hooks/useLenis.ts               smooth scroll (skips touch); getLenis() helper
  components/
    MainContainer.tsx             layout root: mounts aurora + scrim + nav + 7 sections, triggers reveals
    3d/AuroraBackground.tsx       ★ WebGL aurora (GLSL shader + particles). Brightness/colors tuned here.
    sections/                     Hero, About, WhatIDo (="Work"), Skills, Career, Initiatives (="Impact"), Contact
    ui/                           Navbar, CustomCursor, ScrollProgress, SocialIcons, LoadingScreen(+Wrapper)
  data/                           ★ ALL copy: about.ts, career.ts, whatido.ts, skills.ts, initiatives.ts
  utils/
    gsapAnimations.ts             initialFX(), splitToChars(), startRoleLoop(), animateCounters()
    gsapTimelines.ts              setRevealTimelines(), setCareerTimeline(), setParallax()
```

Sections render in this order inside `<main>`: **Hero → About → Work → Skills → Career → Impact → Contact**.

👉 For the deeper file-by-file breakdown, animation map, and design tokens, **read `CODEBASE.md`**.

---

## 6. Current status (as of last session)

✅ Fully built and working. `npm run build` passes. Verified visually in the browser — all 7 sections render, animations fire, no console errors (only a harmless `THREE.Clock deprecated` warning).

Recently done:
- Rebuilt the whole site from a generic template into the iridescent-aurora design.
- Removed all old/dead 3D code (FBX character, etc.).
- Fixed a gradient-text bug: char-split + `.text-gradient` made some headings invisible (the hero "that scale." line and the rotating role word). Fix is a CSS rule in `index.css` that re-inherits the gradient onto `.char` spans — **keep it** if you add more animated gradient text.
- Tuned the aurora brightness for text legibility (added a global `.aurora-scrim` overlay) and removed scroll/mouse color "distortion".
- Repositioned copy to **HR & Operations**.

---

## 7. Known notes / gotchas

- **Scroll reveals:** most section content starts at `opacity: 0` and animates in when scrolled into view (GSAP ScrollTrigger). A full-page screenshot tool will show sections "blank" because it doesn't fire scroll — this is **expected, not a bug**. Scroll the real page to see them.
- **three.js chunk** is ~880KB (236KB gzipped) but lazy-loaded with the aurora, so it only loads on desktop after first paint.
- Smooth scroll (Lenis) is **disabled on touch devices** by design; the custom cursor is also hidden there.
- Animated gradient text must use the `.text-gradient .char` CSS rule (see fix above) or it renders invisible when split.

---

## 8. Good next steps (optional ideas)

- Add a real Open Graph share image (`/public/og.png`) and reference it in `index.html`.
- Deploy to Vercel (already configured via `vercel.json` SPA rewrite).
- Add a contact form (currently the Contact section uses mailto/tel/LinkedIn links).
- Trim the three.js bundle if load time becomes a concern.
- Light/accessible-motion mode: respect `prefers-reduced-motion`.

---

## 9. How to work on this (conventions from the owner)

- Keep changes **simple and minimal** — touch only what's needed.
- **Edit content in `src/data/*.ts`**, styling tokens in `tailwind.config.js` + `index.css`.
- Verify visually before claiming done (run `npm run dev`, look at the page / screenshot it).
- Maintain the existing iridescent-aurora aesthetic and the HR & Operations positioning unless asked otherwise.

**Now read `CODEBASE.md` for the full technical detail, then continue with whatever the user asks.**
