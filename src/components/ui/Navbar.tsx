import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { getLenis } from '../../hooks/useLenis'

const NAV_LINKS = [
  { label: 'About',   href: '#about' },
  { label: 'Work',    href: '#whatido' },
  { label: 'Career',  href: '#career' },
  { label: 'Impact',  href: '#initiatives' },
]

function navTo(href: string) {
  const el = document.querySelector(href)
  if (!el) return
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -70 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

function HoverLink({ text, href }: { text: string; href: string }) {
  const top = useRef<HTMLSpanElement>(null)
  const bot = useRef<HTMLSpanElement>(null)
  return (
    <a
      href={href}
      onClick={(e) => { e.preventDefault(); navTo(href) }}
      onMouseEnter={() => {
        gsap.to(top.current, { yPercent: -100, duration: 0.3, ease: 'power2.inOut' })
        gsap.to(bot.current, { yPercent: 0, duration: 0.3, ease: 'power2.inOut' })
      }}
      onMouseLeave={() => {
        gsap.to(top.current, { yPercent: 0, duration: 0.3, ease: 'power2.inOut' })
        gsap.to(bot.current, { yPercent: 100, duration: 0.3, ease: 'power2.inOut' })
      }}
      className="relative overflow-hidden inline-block text-sm text-muted hover:text-paper"
      data-cursor="hover"
    >
      <span ref={top} className="block">{text}</span>
      <span ref={bot} className="block absolute top-0 left-0 text-paper" style={{ transform: 'translateY(100%)' }}>{text}</span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-[200] flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-500 ${
        scrolled ? 'bg-ink/70 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'
      }`}
    >
      <a href="#heroSection" onClick={(e) => { e.preventDefault(); navTo('#heroSection') }}
         className="flex items-center gap-2.5 font-display font-bold text-paper" data-cursor="hover">
        <span className="w-7 h-7 rounded-lg grid place-items-center text-xs"
              style={{ background: 'linear-gradient(135deg,#6366F1,#D946EF)' }}>DR</span>
        <span className="hidden sm:block tracking-tight">Dhiraj Rana</span>
      </a>

      <ul className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((l) => <li key={l.href}><HoverLink {...l} text={l.label} /></li>)}
      </ul>

      <button
        onClick={() => navTo('#contact')}
        className="btn-grad text-xs px-5 py-2.5"
        data-cursor="hover"
      >
        Let's talk
      </button>
    </nav>
  )
}
