import { useEffect, useState } from 'react'
import { TIMEZONE } from '../config'
import { dayKey, zonedParts } from '../lib/time'

/** before -> today -> after (mode "day") or before -> arrived (mode "month"). */
export function getPhase(wall, target, mode) {
  if (wall < target.getTime()) return 'before'
  if (mode === 'month') return 'arrived'
  return dayKey(new Date(wall), TIMEZONE) === dayKey(target, TIMEZONE) ? 'today' : 'after'
}

/**
 * Phase of an event. It only re-renders when the phase really changes: a single timeout is
 * scheduled for the next boundary instead of polling, and it re-checks when the tab wakes up.
 */
export function usePhase(target, mode) {
  const [phase, setPhase] = useState(() => getPhase(Date.now(), target, mode))

  useEffect(() => {
    let t
    const run = () => {
      clearTimeout(t)
      const wall = Date.now()
      const p = getPhase(wall, target, mode)
      setPhase(p)
      let delay = null
      if (p === 'before') delay = target.getTime() - wall + 30
      else if (p === 'today') {
        const q = zonedParts(new Date(wall), TIMEZONE)
        delay = (((23 - q.h) * 60 + (59 - q.mi)) * 60 + (59 - q.s)) * 1000 + 1100
      }
      if (delay != null) t = setTimeout(run, Math.min(delay, 3600000))
    }
    const onVisible = () => { if (!document.hidden) run() }
    run()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(t)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [target, mode])

  return phase
}
