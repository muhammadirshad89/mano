import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import Heart from './Heart'

const TINTS = ['#ff5c8a', '#ff8fb0', '#ffc2d6', '#ff3d6e', '#ffffff', '#f6d9a0']

export default function SendLove() {
  const ref = useRef(null)
  const [bursts, setBursts] = useState([])
  const [sent, setSent] = useState(0)

  const fire = () => {
    const r = ref.current.getBoundingClientRect()
    const burst = {
      id: Math.random(),
      cx: r.left + r.width / 2,
      cy: r.top + r.height / 2,
      items: Array.from({ length: 34 }, (_, i) => {
        const a = (i / 34) * Math.PI * 2 + Math.random() * 0.3
        const dist = 110 + Math.random() * 230
        return {
          i,
          x: Math.cos(a) * dist,
          y: Math.sin(a) * dist,
          size: 14 + Math.random() * 26,
          rot: (Math.random() - 0.5) * 90,
          delay: Math.random() * 0.12,
          color: TINTS[i % TINTS.length],
        }
      }),
    }
    setBursts((b) => [...b, burst])
    setSent((n) => n + 1)
    setTimeout(() => setBursts((b) => b.filter((x) => x !== burst)), 2200)
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.button
        ref={ref}
        onClick={fire}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="group relative overflow-hidden rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 px-10 py-4 text-2xl font-semibold text-white shadow-[0_0_40px_rgba(255,60,120,0.55)]"
      >
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/35 blur-md" />
        <span className="relative flex items-center gap-3">
          <Heart className="h-6 w-6 animate-heartbeat" /> Send Love ❤️
        </span>
      </motion.button>
      <p className="h-6 text-lg italic text-rose-100/90" aria-live="polite">
        {sent > 0 && `Love sent ${sent} ${sent === 1 ? 'time' : 'times'}, and it always reaches you.`}
      </p>
      {createPortal(
        <div className="pointer-events-none fixed inset-0 z-[85] overflow-hidden" aria-hidden="true">
          {bursts.map((b) =>
            b.items.map((h) => (
              <motion.div
                key={`${b.id}-${h.i}`}
                className="absolute"
                style={{ left: b.cx - h.size / 2, top: b.cy - h.size / 2, width: h.size, height: h.size, color: h.color }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                animate={{ x: [0, h.x, h.x * 1.05], y: [0, h.y, h.y - 90], scale: [0, 1.2, 0.8], opacity: [1, 1, 0], rotate: h.rot }}
                transition={{ duration: 1.7, delay: h.delay, ease: 'easeOut', times: [0, 0.55, 1] }}
              >
                <Heart className="h-full w-full" style={{ filter: 'drop-shadow(0 0 8px rgba(255,80,130,.8))' }} />
              </motion.div>
            )),
          )}
        </div>,
        document.body,
      )}
    </div>
  )
}
