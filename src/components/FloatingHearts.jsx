import { useMemo } from 'react'
import Heart from './Heart'

const TINTS = ['text-rose-300', 'text-pink-300', 'text-rose-400', 'text-red-300', 'text-pink-200']

export default function FloatingHearts({ count = 16 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 26,
        dur: 14 + Math.random() * 14,
        delay: -Math.random() * 26,
        dx: (Math.random() - 0.5) * 120,
        o: 0.25 + Math.random() * 0.35,
        tint: TINTS[i % TINTS.length],
      })),
    [count],
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <Heart
          key={h.id}
          className={`absolute bottom-[-60px] animate-floatUp ${h.tint}`}
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            animationDuration: `${h.dur}s`,
            animationDelay: `${h.delay}s`,
            '--dx': `${h.dx}px`,
            '--o': h.o,
            filter: 'drop-shadow(0 0 8px rgba(255,90,140,.6))',
          }}
        />
      ))}
    </div>
  )
}
