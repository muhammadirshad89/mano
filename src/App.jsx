import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Backdrop from './components/Backdrop'
import FloatingHearts from './components/FloatingHearts'
import Intro from './components/Intro'
import Header from './components/Header'
import Hero from './components/Hero'
import LoveTimer from './components/LoveTimer'
import Memories from './components/Memories'
import Nikkah from './components/Nikkah'
import NikkahCeremony from './components/NikkahCeremony'
import Wedding from './components/Wedding'
import Journey from './components/Journey'
import Surprise from './components/Surprise'
import ClickHearts from './components/ClickHearts'
import Cursor from './components/Cursor'
import MusicToggle from './components/MusicToggle'

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden'
  }, [introDone])

  return (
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
              <Memories />
              <Nikkah />
              <NikkahCeremony />
              <Wedding />
              <Journey />
              <Surprise />
            </main>
            <ClickHearts />
            <Cursor />
            <MusicToggle />
          </>
        )}
        {!introDone && <Intro onReveal={() => setRevealed(true)} onDone={() => setIntroDone(true)} />}
      </div>
    </MotionConfig>
  )
}
