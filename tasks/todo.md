# Portfolio Redesign — Dhiraj Rana

Direction: **Iridescent aurora** aesthetic · **Generative WebGL** hero · **Ops · Finance · HR** positioning.
Stack kept: React 19 + Vite + Tailwind + GSAP + Lenis + R3F/three (shader only). FBX dropped.

## Plan
- [ ] Design system: dark iridescent palette + Space Grotesk/Inter/JetBrains fonts
- [ ] index.html — fonts + SEO meta
- [ ] tailwind.config.js — palette, fonts, keyframes
- [ ] src/index.css — full new system (glass, gradients, grain, cursor, utilities)
- [ ] Data files from resume (about, career, initiatives, skills/whatido, contact)
- [ ] WebGL AuroraBackground (GLSL iridescent shader + particles, mouse/scroll reactive)
- [ ] Sections: Hero, About, Expertise, Skills, Career, Impact, Contact
- [ ] UI: Navbar, CustomCursor, ScrollProgress, SocialIcons, LoadingScreen restyle
- [ ] MainContainer/App wiring; remove FBX Scene
- [ ] gsap utils: align selectors
- [ ] Delete dead 3D (character/animationUtils/lighting/mouseUtils/Scene/setCharTimeline)
- [ ] Build + dev + screenshot verify; fix

## Review
All steps done. `npm run build` green; visually verified hero + all 6 sections in preview, no console errors.

Built:
- Iridescent aurora WebGL bg (GLSL simplex/fbm shader + particle field, mouse/scroll reactive), drops 2.9MB FBX.
- Dark iridescent design system (index.css + tailwind): glass, gradient borders, custom cursor, grain, marquee.
- 7 sections rebuilt from resume data: Hero (kinetic headline + role rotator + count-up stats), About, Work (services), Skills, Career (timeline), Impact (metrics), Contact.
- Positioning: Director of Operations — Ops · Finance · People.
- Removed all dead 3D (character/animationUtils/lighting/mouseUtils/Scene/setCharTimeline) + PhysicsBalls.

Env fix logged: rollup/esbuild darwin-arm64 native binaries were stripped/blocked → force-reinstalled + cleared quarantine (see CODEBASE.md §3).

Follow-ups (optional): trim three chunk if load matters; add OG image; wire a contact form if desired.
