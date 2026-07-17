import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa'
import { aboutData } from '../../data/about'

export default function Contact() {
  return (
    <section id="contact" className="contact-section relative py-28 md:py-40 grain overflow-hidden">
      {/* glow */}
      <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
           style={{ background: 'radial-gradient(circle,rgba(139,92,246,0.18),transparent 70%)' }} />

      <div className="section-container relative z-10 text-center contact-content">
        <div className="eyebrow justify-center mb-6">06 — Contact</div>

        <h2 className="font-display font-bold tracking-tight leading-[0.95] text-[clamp(2.4rem,8vw,5.5rem)] mb-8">
          Let's build the<br /><span className="text-gradient">operating system.</span>
        </h2>

        <p className="text-muted text-lg max-w-xl mx-auto mb-12">
          Scaling a team, tightening the P&L, or readying for an audit? I'd love to hear what
          you're building.
        </p>

        <a
          href={`mailto:${aboutData.email}`}
          className="btn-grad px-9 py-4 text-base mb-14"
          data-cursor="hover"
        >
          {aboutData.email} <ArrowUpRight size={18} />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-4 max-w-2xl mx-auto">
          <a href={`mailto:${aboutData.email}`} className="glass glass-hover px-5 py-3 flex items-center gap-2.5 text-sm text-muted" data-cursor="hover">
            <Mail size={16} className="text-cyan2" /> Email
          </a>
          <a href={`tel:${aboutData.phone.replace(/\s/g, '')}`} className="glass glass-hover px-5 py-3 flex items-center gap-2.5 text-sm text-muted" data-cursor="hover">
            <Phone size={16} className="text-cyan2" /> {aboutData.phone}
          </a>
          <a href={aboutData.linkedin} target="_blank" rel="noreferrer" className="glass glass-hover px-5 py-3 flex items-center gap-2.5 text-sm text-muted" data-cursor="hover">
            <FaLinkedinIn size={15} className="text-cyan2" /> LinkedIn
          </a>
        </div>

        <div className="hairline max-w-md mx-auto mt-20 mb-8" />
        <p className="font-mono-brand text-xs text-subtle">
          © {new Date().getFullYear()} {aboutData.name} · Built with AI, motion & intent
        </p>
      </div>
    </section>
  )
}
