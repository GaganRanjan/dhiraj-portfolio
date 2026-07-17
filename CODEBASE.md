# CODEBASE.md — Dhiraj Rana Portfolio

> Onboarding map for AI agents. Read this first; open files only as needed.
> Last synced: 2026-06-04 (post AI redesign). If code drifts, trust code + update this.

## 1. What it is
Single-page personal portfolio for **Dhiraj Rana** — **Director of Operations** (Operations · Finance · People), Dehradun, India.
Static front-end only — no backend/API/DB/tests/auth. Deployed on Vercel.
Design language: **Iridescent Aurora** (dark, vibrant gradient mesh) · WebGL generative hero · motion-heavy.

## 2. Stack
- **React 19** + **TypeScript** (strict), **Vite 5**.
- **TailwindCSS 3** (dark iridescent theme) + `src/index.css` (design system).
- **Three.js 0.183** + **@react-three/fiber 9** + **@react-three/drei 10** — used ONLY for the WebGL aurora shader (no 3D models).
- **GSAP 3** + ScrollTrigger (reveals, counters, role loop, timeline draw), **Lenis** (smooth scroll, desktop only).
- `lucide-react` (icons — note: NO `Linkedin` export, use `react-icons/fa` FaLinkedinIn), `react-icons`, `react-fast-marquee`, `@vercel/analytics`.
- Installed but UNUSED: `@react-three/rapier`, `@react-three/postprocessing`, `@gsap/react`.

## 3. Commands
```
npm run dev      # vite dev
npm run build    # tsc -b && vite build → dist/
npm run lint     # eslint .
npm run preview  # serve dist/ (port 4173)
```
No tests. `vercel.json` = SPA rewrite.
⚠️ Env gotcha: native binaries (`@rollup/rollup-darwin-arm64`, `@esbuild/darwin-arm64`) can get stripped/blocked by macOS policy → "Cannot find module" / "service was stopped". Fix: `rm -rf` the platform pkg, `npm i <pkg>@<version> --no-save --force`, then `xattr -dr com.apple.quarantine node_modules/@rollup node_modules/@esbuild`.

## 4. Render flow
`index.html` (fonts: Space Grotesk / Inter / JetBrains Mono) → `main.tsx`
→ `App.tsx`: `LoadingProvider` → `LoadingScreenWrapper` + lazy `MainContainer` + `<Analytics/>`
→ `MainContainer.tsx`: lazy `AuroraBackground` (fixed WebGL bg) + UI chrome + 7 sections.

Loading: `LoadingContext {isLoading, percent}`. MainContainer sets `percent=100` ~500ms after mount → `LoadingScreen` fades → `initialFX()` (hero entrance + role typewriter + counters). Reveals wired ~650ms after mount via `setRevealTimelines()` + `setParallax()`.

## 5. File map (`src/`)
```
main.tsx · App.tsx                providers, lazy MainContainer
index.css (~280)                  ★ design system: tokens, glass, gradients, btns, cursor, grain, marquee
context/LoadingContext.tsx        isLoading + percent
hooks/useLenis.ts                 Lenis init (skips touch), getLenis() singleton, syncs GSAP ticker
components/
  MainContainer.tsx               layout root; mounts aurora; triggers loaded + reveals
  3d/AuroraBackground.tsx  ★HERO   R3F Canvas. GLSL iridescent fullscreen shader (ScreenQuad, simplex/fbm,
                                   mouse+scroll uniforms) + additive Particles field. Module-level `pointer`
                                   tracks mouse/scroll. dpr/particle count reduced on coarse pointer.
  sections/   (order in <main>)
    Hero.tsx        #heroSection — char-split headline "Operations / that scale.", rotating role
                                   (heroRoles via startRoleLoop), CTAs, count-up stats, left legibility scrim
    About.tsx       #about       — narrative + glass identity card (DR monogram, facts), principles chips
    WhatIDo.tsx     #whatido     — "Work": 6 service cards (services[], lucide icon map)
    Skills.tsx      #skills      — skillGroups pillars + competencies cloud + toolBadges marquee
    Career.tsx      #career      — alternating timeline (career[]), gradient rail draw (setCareerTimeline)
    Initiatives.tsx #initiatives — "Impact": 6 metric cards (initiatives[], lucide icon map)
    Contact.tsx     #contact     — CTA + email/phone/LinkedIn, footer
  ui/
    Navbar.tsx          fixed nav, split-text hover links, Lenis anchor scroll, scroll bg toggle
    CustomCursor.tsx    dot+ring cursor (body cursor:none), MutationObserver re-binds; disabled on coarse
    LoadingScreen.tsx   dark splash, gradient name, % bar, marquee → setIsLoading(false)+initialFX()
    LoadingScreenWrapper.tsx  gates LoadingScreen on isLoading
    ScrollProgress.tsx  top gradient progress bar (ScrollTrigger scrub)
    SocialIcons.tsx     fixed-left LinkedIn+Mail (lg+ only)
  data/   ← ALL copy lives here (edit content here, not JSX):
    about.ts (aboutData, heroRoles)  career.ts (CareerItem[])  whatido.ts (services)
    skills.ts (competencies, toolBadges, skillGroups)  initiatives.ts (Initiative[])
  utils/
    gsapAnimations.ts   splitToChars(), initialFX(), startRoleLoop(roles), animateCounters()
    gsapTimelines.ts    setRevealTimelines() (ScrollTrigger.batch fade/blur), setCareerTimeline(), setParallax()
public/  favicon.svg only         (FBX model, old images/icons, src/assets all removed)
```

## 6. Animation map (what fires where)
- **Entry** `initialFX()` (after loader): hero char reveal + eyebrow/sub/cta/stats stagger + counters + role loop.
- **Hero role rotator** `startRoleLoop(heroRoles)`: char-split cycle on `.hero-role`.
- **Scroll reveals** `setRevealTimelines()`: opacity/blur/translate-in once, for selectors
  `.reveal-up .about-content .expertise-card .skills-col .impact-card .contact-content .career-card`.
- **Career rail** `setCareerTimeline()`: scrubs `.career-line-fill` scaleY.
- **Parallax** `setParallax()`: `.parallax[data-speed]` (currently none tagged — helper ready).
- **Aurora** continuous in `useFrame`; reacts to global `pointer` (mouse) + scroll progress.

## 7. Design tokens
Tailwind colors: `ink #07070D`, `ink2`, `paper #F5F6FA`, `iris #6366F1`, `violet2 #8B5CF6`, `fuchsia2 #D946EF`, `cyan2 #22D3EE`, `teal2 #2DD4BF`, `rose2`.
Fonts: `font-display` Space Grotesk, `font-sans` Inter, `font-mono` JetBrains.
Key CSS classes (index.css): `.glass`, `.glass-hover`, `.ring-grad` (gradient border on hover), `.btn-grad`, `.btn-ghost`, `.chip`, `.text-gradient`, `.eyebrow`, `.grain`, `.hairline`, `.marquee-track`, `.cursor-dot/.cursor-ring`.
Gradient signature: `linear-gradient(100deg,#6366F1,#8B5CF6,#D946EF,#22D3EE)`.

## 8. Content source (resume-derived)
Roles: Nixet (Director of Operations, current) · Compliance Innovation (Head HR, 3x→90+, SOC2/ISO27001) · IMA (payroll 200+) · Aditya Birla Housing Finance (finance). MBA-HR Amity. Email dhiraj.rana94@gmail.com · +91 7895731235 · linkedin.com/in/dhiraj-rana-79004a260.

## 9. Common tasks → where
- Copy/text → `src/data/*.ts`.  Colors/fonts → `tailwind.config.js` + `index.css :root`.
- Aurora look (brightness, palette, particles) → `3d/AuroraBackground.tsx` (frag shader + Particles).
- Hero legibility → scrim div in `Hero.tsx` + shader scrim term.
- New section → `sections/*` + register in `MainContainer.tsx` + add reveal selector to `setRevealTimelines()`.
- Entry/scroll motion → `utils/gsapAnimations.ts` / `utils/gsapTimelines.ts`.
- Nav links → `NAV_LINKS` in `ui/Navbar.tsx`.

## 10. Notes / debt
- three.js chunk ~880KB (236KB gz) — lazy-loaded with AuroraBackground; only cost on desktop scroll.
- `THREE.Clock deprecated` console warning from drei — harmless.
- Full-page screenshot tools show sections blank: reveals are scroll-triggered (`opacity:0` until in view) — by design, not a bug.
