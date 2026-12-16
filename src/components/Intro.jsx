import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Heart from './Heart'

/**
 * Opening sequence
 *  0s   blank reddish-pink gradient
 *  2s   a tiny glowing heart appears in the centre and bounces
 *  3.8s it starts beating like a real heart while slowly growing; small hearts + particles drift in
 *  9s   the heart swells to fill the screen and the site is revealed
 */
export default function Intro({ onReveal, onDone }) {
  const reduce = useReducedMotion()
  const k = reduce ? 0.3 : 1
  const [stage, setStage] = useState('blank') // blank | appear | beat | leave
  const timers = useRef([])

  const particles = useMemo(
    () =>
      Array.from({ length: 44 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: 2 + Math.random() * 4,
        d: 2 + Math.random() * 3,
        dl: Math.random() * 3,
      })),
    [],
  )
  const minis = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2 + Math.random() * 0.4
        const r = 80 + Math.random() * 140
        return {
          id: i,
          x: Math.cos(a) * r,
          y: Math.sin(a) * r * 0.7,
          dx: (Math.random() - 0.5) * 60,
          dy: -(90 + Math.random() * 130),
          s: 10 + Math.random() * 16,
          d: 3 + Math.random() * 2.5,
          dl: Math.random() * 3,
          c: i % 3 === 0 ? 'text-white' : i % 2 ? 'text-pink-200' : 'text-rose-300',
        }
      }),
    [],
  )

  const leave = () => {
    timers.current.forEach(clearTimeout)
    setStage('leave')
    onReveal()
    timers.current = [setTimeout(onDone, 1600)]
  }

  useEffect(() => {
    timers.current = [
      setTimeout(() => setStage('appear'), 2000 * k),
      setTimeout(() => setStage('beat'), 3800 * k),
      setTimeout(leave, 9000 * k),
    ]
    return () => timers.current.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const heartAnim =
    stage === 'blank'
      ? { scale: 0, opacity: 0, y: 0 }
      : stage === 'appear'
        ? { scale: 1, opacity: 1, y: [0, -20, 0, -10, 0] }
        : stage === 'beat'
          ? { scale: 6.2, opacity: 1, y: 0 }
          : { scale: 70, opacity: 0, y: 0 }

  const heartTransition =
    stage === 'appear'
      ? {
          scale: { type: 'spring', stiffness: 220, damping: 12 },
          opacity: { duration: 0.6 },
          y: { duration: 1.6, ease: 'easeOut', times: [0, 0.3, 0.55, 0.8, 1] },
        }
      : stage === 'beat'
        ? { scale: { duration: 5.2 * k, ease: [0.22, 0.61, 0.36, 1] } }
        : { duration: 1.5, ease: 'easeIn' }

  const showAmbient = stage === 'beat' || stage === 'leave'

  return (
    <motion.div
      role="status"
      aria-label="Loading our love story"
      className="fixed inset-0 z-[100] overflow-hidden bg-[linear-gradient(160deg,#4a0a24_0%,#a3154f_55%,#e0457b_100%)]"
      animate={{ opacity: stage === 'leave' ? 0 : 1 }}
      transition={{ duration: 1.2, delay: stage === 'leave' ? 0.4 : 0 }}
    >
      {/* particles */}
      <div className="absolute inset-0 transition-opacity duration-[2000ms]" style={{ opacity: showAmbient ? 1 : 0 }}>
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute animate-twinkle rounded-full bg-pink-100"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.s,
              height: p.s,
              animationDuration: `${p.d}s`,
              animationDelay: `${p.dl}s`,
              boxShadow: '0 0 12px 2px rgba(255,200,220,.8)',
            }}
          />
        ))}
      </div>

      {/* heart */}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          className="absolute h-[28rem] w-[28rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,90,140,.55), transparent 65%)' }}
          animate={{ opacity: stage === 'blank' ? 0 : stage === 'appear' ? 0.5 : 1, scale: stage === 'beat' ? 1.5 : 1 }}
          transition={{ duration: 3 }}
        />
        {showAmbient &&
          minis.map((m) => (
            <Heart
              key={m.id}
              className={`absolute left-1/2 top-1/2 animate-introRise ${m.c}`}
              style={{
                width: m.s,
                height: m.s,
                '--x': `${m.x}px`,
                '--y': `${m.y}px`,
                '--dx': `${m.dx}px`,
                '--dy': `${m.dy}px`,
                animationDuration: `${m.d}s`,
                animationDelay: `${m.dl}s`,
                filter: 'drop-shadow(0 0 8px rgba(255,150,190,.9))',
              }}
            />
          ))}
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={heartAnim} transition={heartTransition} className="relative">
          <div className={stage === 'beat' ? 'animate-heartbeat' : ''}>
            <Heart
              className="h-11 w-11 text-[#ff4d79]"
              style={{ filter: 'drop-shadow(0 0 14px rgba(255,255,255,.55)) drop-shadow(0 0 30px rgba(255,60,110,.9))' }}
            />
          </div>
        </motion.div>
      </div>

      {/* romantic loading bar */}
      <motion.div
        className="absolute inset-x-0 bottom-[12%] flex flex-col items-center gap-3 px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === 'beat' ? 1 : 0 }}
        transition={{ duration: 1.2 }}
      >
        <p className="text-xl italic text-pink-50/90">Loading our love story…</p>
        <div className="h-[3px] w-48 overflow-hidden rounded-full bg-white/20">
          <motion.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-pink-200 to-white"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: stage === 'beat' || stage === 'leave' ? 1 : 0 }}
            transition={{ duration: 5.2 * k, ease: 'linear' }}
          />
        </div>
      </motion.div>

      {stage !== 'blank' && stage !== 'leave' && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={leave}
          className="absolute right-5 top-5 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-base text-white/90 backdrop-blur hover:bg-white/20"
        >
          Skip intro
        </motion.button>
      )}
    </motion.div>
  )
}
