import { memo, useLayoutEffect, useRef } from 'react'
import { m } from 'framer-motion'
import { subscribe } from '../lib/ticker'

/**
 * Stopwatch-style grid of live counters.
 *
 * The digits are written straight into the DOM from the shared rAF ticker, so React never
 * re-renders while the numbers run. Every digit sits in a fixed-width cell, so fast-changing
 * milliseconds never make the layout jitter. Painting only runs while the grid is on screen.
 *
 * `units` must be a stable array: [{ label, digits, className? }]
 * `compute(wallMs)` returns one number per unit.
 */
function LiveGrid({ units, compute, label, className = '', cardClass = '', numClass = '', charClass = '', labelClass = '', reveal = false }) {
  const wrap = useRef(null)
  const cells = useRef(units.map(() => []))

  useLayoutEffect(() => {
    const cache = new Array(units.length).fill('')
    const paint = (wall) => {
      const vals = compute(wall)
      for (let i = 0; i < units.length; i++) {
        const n = units[i].digits
        const s = String(vals[i]).padStart(n, '0').slice(-n)
        if (cache[i] === s) continue
        cache[i] = s
        const row = cells.current[i]
        for (let j = 0; j < n; j++) if (row[j]) row[j].textContent = s[j]
      }
    }
    paint(Date.now())
    let unsub = null
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          paint(Date.now())
          if (!unsub) unsub = subscribe(paint)
        } else if (unsub) {
          unsub()
          unsub = null
        }
      },
      { rootMargin: '120px' },
    )
    io.observe(wrap.current)
    return () => {
      io.disconnect()
      if (unsub) unsub()
    }
  }, [units, compute])

  return (
    <div ref={wrap} className={className} role="timer" aria-label={label} aria-live="off">
      {units.map((u, i) => {
        const Card = reveal ? m.div : 'div'
        const extra = reveal
          ? {
              initial: { opacity: 0, y: 30, scale: 0.92 },
              whileInView: { opacity: 1, y: 0, scale: 1 },
              viewport: { once: true, margin: '-60px' },
              transition: { duration: 0.7, delay: i * 0.08 },
            }
          : {}
        return (
          <Card key={u.label} className={`${cardClass} ${u.className || ''}`} {...extra}>
            {u.pulse && (
              <span className="pointer-events-none absolute inset-0 animate-glowPulse rounded-3xl shadow-[0_0_36px_rgba(255,70,130,.55)]" />
            )}
            <div className={numClass} aria-hidden="true">
              <span className="relative inline-flex">
                {Array.from({ length: u.digits }, (_, j) => (
                  <span
                    key={j}
                    ref={(el) => {
                      cells.current[i][j] = el
                    }}
                    className={`inline-block w-[0.58em] text-center ${charClass}`}
                  >
                    0
                  </span>
                ))}
              </span>
            </div>
            <div className={labelClass}>{u.label}</div>
          </Card>
        )
      })}
    </div>
  )
}

export default memo(LiveGrid)
