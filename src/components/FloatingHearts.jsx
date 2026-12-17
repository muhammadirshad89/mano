import { memo, useMemo } from 'react'
import Heart from './Heart'

const TINTS = ['text-rose-300', 'text-pink-300', 'text-rose-400', 'text-red-300', 'text-pink-200']

// Fewer hearts on phones; no SVG filters (drop-shadow per heart is expensive). Only transform + opacity animate.
function FloatingHearts() {
  const hearts = useMemo(() => {
    const count = window.innerWidth < 640 ? 7 : 12
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 12 + Math.random() * 26,
      dur: 14 + Math.random() * 14,
      delay: -Math.random() * 26,
      dx: (Math.random() - 0.5) * 120,
      o: 0.25 + Math.random() * 0.35,
      tint: TINTS[i % TINTS.length],
    }))
  }, [])
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <Heart
          key={h.id}
          className={`absolute bottom-[-60px] animate-floatUp will-change-transform ${h.tint}`}
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            animationDuration: `${h.dur}s`,
            animationDelay: `${h.delay}s`,
            '--dx': `${h.dx}px`,
            '--o': h.o,
          }}
        />
      ))}
    </div>
  )
}

export default memo(FloatingHearts)
