import { lazy, Suspense, useEffect } from 'react'
import Navbar from './ui/Navbar'
import CustomCursor from './ui/CustomCursor'
import ScrollProgress from './ui/ScrollProgress'
import SocialIcons from './ui/SocialIcons'
import Hero from './sections/Hero'
import About from './sections/About'
import WhatIDo from './sections/WhatIDo'
import Skills from './sections/Skills'
import Career from './sections/Career'
import Initiatives from './sections/Initiatives'
import Contact from './sections/Contact'
import useLenis from '../hooks/useLenis'
import { useLoading } from '../context/LoadingContext'
import { setRevealTimelines, setParallax } from '../utils/gsapTimelines'

const AuroraBackground = lazy(() => import('./3d/AuroraBackground'))

export default function MainContainer() {
  const { setPercent } = useLoading()
  useLenis()

  /* mark loaded once mounted (aurora + fonts ready) */
  useEffect(() => {
    const t = setTimeout(() => setPercent(100), 500)
    return () => clearTimeout(t)
  }, [setPercent])

  /* scroll reveals */
  useEffect(() => {
    const t = setTimeout(() => { setRevealTimelines(); setParallax() }, 650)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative">
      <Suspense fallback={null}>
        <AuroraBackground />
      </Suspense>
      <div className="aurora-scrim" />

      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <SocialIcons />

      <main className="main-body">
        <Hero />
        <About />
        <WhatIDo />
        <Skills />
        <Career />
        <Initiatives />
        <Contact />
      </main>
    </div>
  )
}
