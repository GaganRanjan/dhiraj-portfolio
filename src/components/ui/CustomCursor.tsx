import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const dot = dotRef.current, ring = ringRef.current
    if (!dot || !ring) return

    let mx = 0, my = 0, rx = 0, ry = 0
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY
      gsap.set(dot, { x: mx, y: my })
    }
    document.addEventListener('mousemove', onMove)

    const ticker = () => {
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15
      gsap.set(ring, { x: rx, y: ry })
    }
    gsap.ticker.add(ticker)

    const enter = () => { dot.classList.add('cursor-hover'); ring.classList.add('cursor-hover') }
    const leave = () => { dot.classList.remove('cursor-hover'); ring.classList.remove('cursor-hover') }
    const denter = () => { dot.classList.add('cursor-disable'); ring.classList.add('cursor-disable') }
    const dleave = () => { dot.classList.remove('cursor-disable'); ring.classList.remove('cursor-disable') }

    const bind = () => {
      document.querySelectorAll('a, button, [data-cursor="hover"]').forEach((el) => {
        el.removeEventListener('mouseenter', enter); el.addEventListener('mouseenter', enter)
        el.removeEventListener('mouseleave', leave); el.addEventListener('mouseleave', leave)
      })
      document.querySelectorAll('[data-cursor="disable"]').forEach((el) => {
        el.removeEventListener('mouseenter', denter); el.addEventListener('mouseenter', denter)
        el.removeEventListener('mouseleave', dleave); el.addEventListener('mouseleave', dleave)
      })
    }
    bind()
    const obs = new MutationObserver(bind)
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMove)
      gsap.ticker.remove(ticker)
      obs.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
