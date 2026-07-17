import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { career } from '../../data/career'
import { setCareerTimeline } from '../../utils/gsapTimelines'

export default function Career() {
  useEffect(() => {
    const t = setTimeout(setCareerTimeline, 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="career" className="career-section relative py-28 md:py-36">
      <div className="section-container">
        <div className="eyebrow reveal-up mb-5">04 — Trajectory</div>
        <h2 className="reveal-up font-display font-bold text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight tracking-tight mb-16">
          Seven years, <span className="text-gradient">compounding.</span>
        </h2>

        <div className="relative pl-8 md:pl-0">
          {/* rail */}
          <div className="absolute left-[7px] md:left-1/2 top-2 bottom-2 w-px bg-white/10 md:-translate-x-1/2">
            <div className="career-line-fill absolute inset-0 w-px"
                 style={{ background: 'linear-gradient(#22D3EE,#8B5CF6,#D946EF)', transformOrigin: 'top' }} />
          </div>

          <div className="space-y-10 md:space-y-16">
            {career.map((c, i) => {
              const left = i % 2 === 0
              return (
                <div
                  key={c.company}
                  className="career-card relative md:grid md:grid-cols-2 md:gap-12"
                >
                  {/* node */}
                  <span className="absolute -left-[29px] md:left-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full border-2 border-ink z-10"
                        style={{ background: c.current ? '#22D3EE' : '#8B5CF6', boxShadow: '0 0 16px rgba(34,211,238,0.7)' }} />

                  <div className={`glass glass-hover ring-grad p-6 ${left ? 'md:col-start-1' : 'md:col-start-2 md:row-start-1'}`}
                       data-cursor="hover">
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span className="font-mono-brand text-[11px] text-cyan2">{c.period}</span>
                      {c.current && (
                        <span className="font-mono-brand text-[10px] uppercase tracking-wider text-teal2 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal2 animate-pulse-dot" /> Now
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-semibold text-xl text-paper">{c.role}</h3>
                    <div className="flex items-center gap-2 text-muted text-sm mb-4">
                      <ArrowUpRight size={14} className="text-violet2" />
                      {c.company} · {c.location}
                    </div>
                    <p className="text-muted text-sm leading-relaxed mb-4">{c.description}</p>
                    <ul className="space-y-2">
                      {c.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5 text-sm text-subtle">
                          <span className="text-cyan2 mt-1.5 w-1 h-1 rounded-full bg-cyan2 shrink-0" />
                          <span className="text-muted/90">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
