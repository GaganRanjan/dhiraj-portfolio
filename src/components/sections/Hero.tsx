import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { aboutData, heroRoles } from '../../data/about'
import { getLenis } from '../../hooks/useLenis'
import { splitToChars, startRoleLoop } from '../../utils/gsapAnimations'

const TITLE_LINES = ['HR & Operations', 'that scale.']

function scrollTo(id: string) {
  const el = document.querySelector(id)
  if (!el) return
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -70 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    /* pre-split title chars, hide them; initialFX animates them in */
    const lines = titleRef.current?.querySelectorAll<HTMLElement>('.hero-line')
    lines?.forEach((line) => {
      const txt = line.dataset.text ?? ''
      const chars = splitToChars(line, txt)
      gsap.set(chars, { y: '115%', opacity: 0 })
    })
    startRoleLoop(heroRoles)
  }, [])

  return (
    <section
      id="heroSection"
      className="hero-section relative min-h-screen flex items-center overflow-hidden grain"
    >
      {/* legibility scrim */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(100deg, rgba(7,7,13,0.85) 0%, rgba(7,7,13,0.5) 38%, transparent 70%)' }}
      />
      <div className="section-container relative z-10 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          {/* availability + role rotator */}
          <div className="hero-eyebrow flex flex-wrap items-center gap-4 mb-8">
            <span className="chip" style={{ borderColor: 'rgba(45,212,191,0.4)' }}>
              <span className="w-2 h-2 rounded-full bg-teal2 animate-pulse-dot" />
              Open to new mandates
            </span>
            <span className="eyebrow">{aboutData.location}</span>
          </div>

          {/* headline */}
          <h1
            ref={titleRef}
            className="font-display font-bold tracking-tight leading-[0.95] text-[clamp(2.3rem,7vw,5.4rem)]"
          >
            {TITLE_LINES.map((t, i) => (
              <span
                key={i}
                data-text={t}
                className={`hero-line block ${i === 1 ? 'text-gradient' : 'text-paper'}`}
              >
                {t}
              </span>
            ))}
          </h1>

          {/* rotating discipline */}
          <div className="hero-role-wrap flex items-center gap-3 mt-6 mb-7 text-[clamp(1.1rem,3vw,1.7rem)] font-display">
            <span className="font-mono-brand text-subtle text-base">{'//'}</span>
            <span className="text-muted">Leader in</span>
            <span
              className="hero-role text-gradient font-semibold"
              style={{ minWidth: '6ch' }}
            >
              {heroRoles[0]}
            </span>
          </div>

          {/* sub */}
          <p className="hero-sub max-w-xl text-muted text-lg leading-relaxed">
            {aboutData.shortBio}
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-wrap items-center gap-4 mt-10">
            <button
              onClick={() => scrollTo('#career')}
              className="btn-grad px-7 py-3.5 text-sm"
              data-cursor="hover"
            >
              View my track record <ArrowUpRight size={17} />
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-ghost px-7 py-3.5 text-sm font-medium"
              data-cursor="hover"
            >
              Get in touch
            </button>
          </div>

          {/* stats */}
          <div className="hero-stats grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6 mt-16 max-w-2xl">
            {aboutData.stats.map((s) => (
              <div key={s.label}>
                <div className="stat-num text-3xl md:text-4xl text-paper flex items-start">
                  <span data-count={s.value}>0</span>
                  <span className="text-gradient">{s.suffix}</span>
                </div>
                <div className="font-mono-brand text-[11px] tracking-wider text-subtle mt-1.5 uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => scrollTo('#about')}
        className="scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-subtle"
        data-cursor="hover"
        aria-label="Scroll down"
      >
        <span className="font-mono-brand text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  )
}
