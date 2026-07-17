import {
  Workflow, LineChart, Users, ShieldCheck, Cpu, BarChart3,
  type LucideIcon,
} from 'lucide-react'
import { services } from '../../data/whatido'

const ICONS: Record<string, LucideIcon> = {
  Workflow, LineChart, Users, ShieldCheck, Cpu, BarChart3,
}

export default function WhatIDo() {
  return (
    <section id="whatido" className="whatido-section relative py-28 md:py-36">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="eyebrow reveal-up mb-5">02 — What I Do</div>
            <h2 className="reveal-up font-display font-bold text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight tracking-tight">
              One operator,<br /><span className="text-gradient">three disciplines.</span>
            </h2>
          </div>
          <p className="reveal-up text-muted max-w-sm text-base leading-relaxed">
            Operations, finance and people aren't separate departments — they're one system.
            I run them together so the org compounds instead of leaking.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Workflow
            return (
              <article
                key={s.title}
                className="expertise-card glass glass-hover ring-grad p-7 group relative overflow-hidden"
                data-cursor="hover"
              >
                <div className="absolute top-0 right-0 font-display font-bold text-7xl text-white/[0.03] leading-none p-2 select-none">
                  0{i + 1}
                </div>
                <div className="w-12 h-12 rounded-xl grid place-items-center mb-6 border border-white/10"
                     style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.25),rgba(217,70,239,0.18))' }}>
                  <Icon size={22} className="text-cyan2" />
                </div>
                <h3 className="font-display font-semibold text-xl text-paper mb-3">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-6">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="font-mono-brand text-[11px] text-subtle border border-white/10 rounded-full px-2.5 py-1">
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
