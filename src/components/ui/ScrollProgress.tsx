import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!barRef.current) return
    const tween = gsap.to(barRef.current, {
      width: '100%', ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
    })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [])
  return <div ref={barRef} className="scroll-progress fixed top-0 left-0 z-[9997]" style={{ width: '0%' }} />
}
