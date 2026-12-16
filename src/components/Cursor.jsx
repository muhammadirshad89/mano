import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import Heart from './Heart'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 })

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)
    const move = (e) => { x.set(e.clientX); y.set(e.clientY) }
    const over = (e) => setActive(!!e.target.closest?.('a, button'))
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-5 -mt-5 h-10 w-10 rounded-full border border-pink-200/60 bg-pink-400/10"
        style={{ x: sx, y: sy }}
        animate={{ scale: active ? 1.7 : 1 }}
        transition={{ duration: 0.25 }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-2 -mt-2"
        style={{ x, y }}
        aria-hidden="true"
      >
        <Heart className="h-4 w-4 text-rose-300" style={{ filter: 'drop-shadow(0 0 6px rgba(255,90,140,.9))' }} />
      </motion.div>
    </>
  )
}
