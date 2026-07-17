import { MapPin, Mail, GraduationCap, Sparkles } from 'lucide-react'
import { aboutData } from '../../data/about'

const PRINCIPLES = [
  'Systems over heroics',
  'People-first operations',
  'Measure, then move',
  'Compliance as a feature',
]

export default function About() {
  const bioParas = aboutData.bio.split('\n\n')

  return (
    <section id="about" className="about-section relative py-28 md:py-36">
      <div className="section-container">
        <div className="eyebrow reveal-up mb-5">01 — About</div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-start about-content">
          {/* left — narrative */}
          <div>
            <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight tracking-tight mb-8">
              I turn ambiguity into <span className="text-gradient">operating systems</span>.
            </h2>
            {bioParas.map((p, i) => (
              <p key={i} className="text-muted text-lg leading-relaxed mb-5">
                {p}
              </p>
            ))}

            <div className="flex flex-wrap gap-2.5 mt-8">
              {PRINCIPLES.map((p) => (
                <span key={p} className="chip" data-cursor="hover">
                  <Sparkles size={13} className="text-cyan2" /> {p}
                </span>
              ))}
            </div>
          </div>

          {/* right — identity card */}
          <div className="glass ring-grad p-7 relative overflow-hidden" data-cursor="hover">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-fuchsia2/20 blur-3xl pointer-events-none" />

            {/* monogram */}
            <div className="flex items-center gap-4 mb-7">
              <div className="w-16 h-16 rounded-2xl grid place-items-center font-display font-bold text-2xl text-paper"
                   style={{ background: 'linear-gradient(135deg,#6366F1,#D946EF)' }}>
                DR
              </div>
              <div>
                <div className="font-display font-semibold text-lg text-paper">{aboutData.name}</div>
                <div className="font-mono-brand text-xs text-cyan2">{aboutData.title}</div>
              </div>
            </div>

            <div className="hairline mb-6" />

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-muted">
                <MapPin size={16} className="text-violet2" /> {aboutData.location}
              </li>
              <li className="flex items-center gap-3 text-muted">
                <GraduationCap size={16} className="text-violet2" /> MBA, Human Resources — Amity University
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Mail size={16} className="text-violet2" />
                <a href={`mailto:${aboutData.email}`} className="hover:text-paper transition-colors" data-cursor="hover">
                  {aboutData.email}
                </a>
              </li>
            </ul>

            <div className="hairline my-6" />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="stat-num text-2xl text-gradient">3</div>
                <div className="font-mono-brand text-[10px] tracking-wide text-subtle uppercase mt-1">Disciplines · Ops/Fin/HR</div>
              </div>
              <div>
                <div className="stat-num text-2xl text-gradient">4</div>
                <div className="font-mono-brand text-[10px] tracking-wide text-subtle uppercase mt-1">Companies Shaped</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
