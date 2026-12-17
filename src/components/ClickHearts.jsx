import { useEffect, useRef, useState } from 'react'
import Heart from './Heart'

const TINTS = ['text-rose-300', 'text-pink-300', 'text-red-400', 'text-pink-200']

export default function ClickHearts() {
  const [items, setItems] = useState([])
  const timers = useRef(new Set())

  useEffect(() => {
    const onDown = (e) => {
      const n = 2 + Math.floor(Math.random() * 2)
      const made = Array.from({ length: n }, () => ({
        id: Math.random(),
        x: e.clientX + (Math.random() - 0.5) * 24,
        y: e.clientY + (Math.random() - 0.5) * 16,
        dx: (Math.random() - 0.5) * 100,
        s: 14 + Math.random() * 18,
        tint: TINTS[Math.floor(Math.random() * TINTS.length)],
      }))
      setItems((p) => [...p.slice(-18), ...made])
      const t = setTimeout(() => {
        timers.current.delete(t)
        setItems((p) => p.filter((h) => !made.includes(h)))
      }, 2300)
      timers.current.add(t)
    }
    const pending = timers.current
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', onDown)
      pending.forEach(clearTimeout)
      pending.clear()
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
      {items.map((h) => (
        <Heart
          key={h.id}
          className={`absolute animate-clickRise will-change-transform ${h.tint}`}
          style={{ left: h.x - h.s / 2, top: h.y - h.s / 2, width: h.s, height: h.s, '--dx': `${h.dx}px` }}
        />
      ))}
    </div>
  )
}
