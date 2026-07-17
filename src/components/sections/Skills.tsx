import { competencies, skillGroups, toolBadges } from '../../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="skills-section relative py-28 md:py-36">
      <div className="section-container">
        <div className="eyebrow reveal-up mb-5">03 — Capabilities</div>
        <h2 className="reveal-up font-display font-bold text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight tracking-tight mb-14">
          The toolkit behind <span className="text-gradient">the outcomes.</span>
        </h2>

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
          {/* grouped pillars */}
          <div className="skills-col grid sm:grid-cols-2 gap-4">
            {skillGroups.map((g) => (
              <div key={g.label} className="glass ring-grad p-6" data-cursor="hover">
                <div className="font-mono-brand text-xs tracking-widest text-cyan2 uppercase mb-4">
                  {g.label}
                </div>
                <ul className="space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 text-sm text-muted">
                      <span className="w-1.5 h-1.5 rounded-full"
                            style={{ background: 'linear-gradient(135deg,#22D3EE,#D946EF)' }} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* competency cloud */}
          <div className="skills-col">
            <p className="text-muted text-base leading-relaxed mb-7">
              Seven years across operations, finance and HR — spanning the strategy and the
              spreadsheet. These are the competencies I lead with day to day.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {competencies.map((c) => (
                <span key={c} className="chip text-sm" data-cursor="hover">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* tools marquee */}
      <div className="relative mt-20 py-5 border-y border-white/[0.06] overflow-hidden">
        <div className="marquee-track">
          {[...toolBadges, ...toolBadges].map((t, i) => (
            <span key={i} className="font-mono-brand text-sm text-subtle mx-7 flex items-center gap-7">
              {t} <span className="text-violet2">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
