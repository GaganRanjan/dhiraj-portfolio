import { useEffect, useRef } from 'react'
import Marquee from 'react-fast-marquee'
import gsap from 'gsap'
import { useLoading } from '../../context/LoadingContext'
import { initialFX } from '../../utils/gsapAnimations'

const TICKER = [
  'OPERATIONS', 'FINANCE', 'PEOPLE & HR', 'P&L', 'COMPLIANCE', 'SCALING',
]

export default function LoadingScreen({ percent }: { percent: number }) {
  const { setIsLoading } = useLoading()
  const containerRef = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (numRef.current) numRef.current.textContent = `${Math.round(percent)}%`
  }, [percent])

  useEffect(() => {
    if (percent >= 100) {
      gsap.to(containerRef.current, {
        opacity: 0, duration: 0.7, ease: 'power3.inOut', delay: 0.35,
        onComplete: () => { setIsLoading(false); initialFX() },
      })
    }
  }, [percent, setIsLoading])

  return (
    <div ref={containerRef}
         className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-ink">
      <div className="absolute w-[28rem] h-[28rem] rounded-full blur-[120px] pointer-events-none"
           style={{ background: 'radial-gradient(circle,rgba(99,102,241,0.3),transparent 70%)' }} />

      <div className="relative z-10 text-center mb-12 px-6">
        <p className="font-mono-brand text-[11px] tracking-[0.5em] text-cyan2 mb-5 uppercase">Portfolio</p>
        <h1 className="font-display font-bold text-6xl md:text-8xl tracking-tight leading-none">
          <span className="text-paper">Dhiraj </span>
          <span className="text-gradient">Rana</span>
        </h1>
        <p className="font-mono-brand text-xs text-subtle mt-4 tracking-wider">HR &amp; OPERATIONS LEADER</p>
      </div>

      <div className="relative z-10 w-64 mb-6">
        <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div className="loading-bar-fill h-full" style={{ width: `${percent}%` }} />
        </div>
        <div className="flex justify-between mt-2 font-mono-brand text-xs">
          <span className="text-white/30">Initialising</span>
          <span ref={numRef} className="text-cyan2">0%</span>
        </div>
      </div>

      <div className="relative z-10 w-full border-t border-white/5 pt-4">
        <Marquee speed={55} gradient={false}>
          {TICKER.map((t, i) => (
            <span key={i} className="font-mono-brand text-xs text-white/20 tracking-widest mx-8">
              {t} <span className="text-violet2 mx-3">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  )
}
