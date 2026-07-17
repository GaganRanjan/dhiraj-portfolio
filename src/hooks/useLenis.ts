import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenisInstance: Lenis | null = null

export function getLenis() { return lenisInstance }

export default function useLenis() {
  useEffect(() => {
    /* Don't init on touch devices — native scroll feels better */
    if (window.matchMedia('(pointer: coarse)').matches) return

    const lenis = new Lenis({
      duration:  1.4,
      easing:    (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })
    lenisInstance = lenis

    /* Sync Lenis with GSAP ScrollTrigger */
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0, 0)

    return () => {
      lenis.destroy()
      lenisInstance = null
    }
  }, [])
}
