import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Generic scroll reveals — fade/blur/translate in, once */
export function setRevealTimelines() {
  const targets = [
    '.reveal-up',
    '.about-content',
    '.expertise-card',
    '.skills-col',
    '.impact-card',
    '.contact-content',
    '.career-card',
  ]

  targets.forEach((selector) => {
    const els = gsap.utils.toArray<HTMLElement>(selector)
    if (!els.length) return
    gsap.set(els, { opacity: 0, y: 48, filter: 'blur(8px)' })
    ScrollTrigger.batch(els, {
      start: 'top 86%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1, y: 0, filter: 'blur(0px)',
          duration: 0.85, ease: 'power3.out', stagger: 0.12,
        }),
    })
  })

  ScrollTrigger.refresh()
}

/* Career timeline — draw the vertical line + reveal nodes */
export function setCareerTimeline() {
  const line = document.querySelector<HTMLElement>('.career-line-fill')
  if (line) {
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1, ease: 'none', transformOrigin: 'top',
        scrollTrigger: {
          trigger: '.career-section',
          start: 'top 60%',
          end: 'bottom 80%',
          scrub: 0.4,
        },
      },
    )
  }
}

/* Subtle parallax on elements tagged .parallax (data-speed) */
export function setParallax() {
  gsap.utils.toArray<HTMLElement>('.parallax').forEach((el) => {
    const speed = parseFloat(el.dataset.speed ?? '0.2')
    gsap.to(el, {
      yPercent: -speed * 100,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })
}
