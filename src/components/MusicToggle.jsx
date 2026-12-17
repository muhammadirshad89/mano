import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Music2, Pause } from 'lucide-react'
import { music } from '../lib/music'

export default function MusicToggle() {
  const [on, setOn] = useState(false)
  const [hinted, setHinted] = useState(true)

  const toggle = async () => {
    setHinted(false)
    if (music.playing) { music.stop(); setOn(false) } else { await music.start(); setOn(true) }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {hinted && (
          <m.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.5 }}
            className="glass glass-blur rounded-full px-4 py-1.5 text-base italic text-rose-50"
          >
            Play our song
          </m.span>
        )}
      </AnimatePresence>
      <button
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? 'Pause romantic music' : 'Play romantic music'}
        className="glass glass-blur relative grid h-14 w-14 place-items-center rounded-full text-rose-50 transition-transform hover:scale-110 active:scale-95"
      >
        {!on && <span className="absolute inset-0 animate-ring rounded-full border border-pink-300/70" />}
        {on ? <Pause className="h-6 w-6" /> : <Music2 className="h-6 w-6" />}
      </button>
    </div>
  )
}
