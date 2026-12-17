import { Suspense, lazy, useEffect, useState } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import Backdrop from './components/Backdrop'
import FloatingHearts from './components/FloatingHearts'
import Intro from './components/Intro'
import Header from './components/Header'
import Hero from './components/Hero'
import LoveTimer from './components/LoveTimer'
import ClickHearts from './components/ClickHearts'
import Cursor from './components/Cursor'
import MusicToggle from './components/MusicToggle'

// Below-the-fold sections are separate chunks. They are fetched while the opening animation plays,
// so the first paint stays light and nothing pops in when the site is revealed.
const loaders = {
  Memories: () => import('./components/Memories'),
  Nikkah: () => import('./components/Nikkah'),
  NikkahCeremony: () => import('./components/NikkahCeremony'),
  Wedding: () => import('./components/Wedding'),
  Journey: () => import('./components/Journey'),
  Surprise: () => import('./components/Surprise'),
}
const Memories = lazy(loaders.Memories)
const Nikkah = lazy(loaders.Nikkah)
const NikkahCeremony = lazy(loaders.NikkahCeremony)
const Wedding = lazy(loaders.Wedding)
const Journey = lazy(loaders.Journey)
const Surprise = lazy(loaders.Surprise)

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200))
    idle(() => Object.values(loaders).forEach((load) => load()))
  }, [])

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [introDone])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="relative isolate min-h-svh overflow-x-clip">
          <Backdrop />
          {revealed && (
            <>
              <FloatingHearts />
              <Header />
              <main className="relative z-10">
                <Hero />
                <LoveTimer />
                <Suspense fallback={null}>
                  <Memories />
                  <Nikkah />
                  <NikkahCeremony />
                  <Wedding />
                  <Journey />
                  <Surprise />
                </Suspense>
              </main>
              <ClickHearts />
              <Cursor />
              <MusicToggle />
            </>
          )}
          {!introDone && <Intro onReveal={() => setRevealed(true)} onDone={() => setIntroDone(true)} />}
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
