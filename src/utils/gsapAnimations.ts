import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Split a string into char spans for staggered motion */
export function splitToChars(el: HTMLElement, text: string): HTMLElement[] {
  el.innerHTML = text
    .split('')
    .map((c) =>
      c === ' '
        ? '<span class="char">&nbsp;</span>'
        : `<span class="char-wrap"><span class="char">${c}</span></span>`,
    )
    .join('')
  return Array.from(el.querySelectorAll<HTMLElement>('.char'))
}

/* Hero entrance — called once after loader dismisses */
export function initialFX() {
  document.body.style.overflowY = 'auto'

  gsap.to('.hero-line .char', {
    y: 0, opacity: 1,
    duration: 1.1, ease: 'power4.out', stagger: 0.03, delay: 0.15,
  })

  gsap.fromTo(
    ['.hero-eyebrow', '.hero-sub', '.hero-cta', '.hero-stats', '.hero-role-wrap'],
    { opacity: 0, y: 26 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.6 },
  )

  gsap.fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.6 })

  animateCounters()
}

/* Rotating role word in the hero headline */
let roleRunning = false
export function startRoleLoop(roles: string[]) {
  if (roleRunning || !roles.length) return
  const el = document.querySelector<HTMLElement>('.hero-role')
  if (!el) return
  roleRunning = true
  let i = 0

  const show = (idx: number) => {
    const chars = splitToChars(el, roles[idx])
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(chars, {
          y: -40, opacity: 0, filter: 'blur(6px)',
          duration: 0.5, ease: 'power2.in', stagger: 0.025, delay: 1.7,
          onComplete: () => { i = (idx + 1) % roles.length; show(i) },
        })
      },
    })
    tl.fromTo(
      chars,
      { y: 44, opacity: 0, filter: 'blur(6px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out', stagger: 0.03 },
    )
  }
  show(0)
}

/* Count-up on scroll for [data-count] elements */
export function animateCounters() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count ?? '0')
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target, duration: 1.8, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.v).toString() },
        })
      },
    })
  })
}
