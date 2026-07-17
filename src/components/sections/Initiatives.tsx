import {
  TrendingUp, ShieldCheck, Wallet, Receipt, Bot, Zap,
  type LucideIcon,
} from 'lucide-react'
import { initiatives } from '../../data/initiatives'

const ICONS: Record<string, LucideIcon> = {
  TrendingUp, ShieldCheck, Wallet, Receipt, Bot, Zap,
}

export default function Initiatives() {
  return (
    <section id="initiatives" className="impact-section relative py-28 md:py-36">
      <div className="section-container">
        <div className="eyebrow reveal-up mb-5">05 — Impact</div>
        <h2 className="reveal-up font-display font-bold text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight tracking-tight mb-14">
          Outcomes, not <span className="text-gradient">activity.</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {initiatives.map((it) => {
            const Icon = ICONS[it.icon] ?? Zap
            return (
              <article
                key={it.title}
                className="impact-card glass glass-hover ring-grad p-7 relative overflow-hidden"
                data-cursor="hover"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl grid place-items-center border border-white/10"
                       style={{ background: 'linear-gradient(135deg,rgba(34,211,238,0.2),rgba(139,92,246,0.2))' }}>
                    <Icon size={20} className="text-cyan2" />
                  </div>
                  <div className="text-right">
                    <div className="stat-num text-3xl text-gradient leading-none">{it.metric}</div>
                    <div className="font-mono-brand text-[10px] tracking-wider text-subtle uppercase mt-1">
                      {it.metricLabel}
                    </div>
                  </div>
                </div>
                <h3 className="font-display font-semibold text-lg text-paper mb-2.5">{it.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-5">{it.description}</p>
                <div className="flex flex-wrap gap-2">
                  {it.tags.map((t) => (
                    <span key={t} className="font-mono-brand text-[10px] text-subtle border border-white/10 rounded-full px-2 py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
