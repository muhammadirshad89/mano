// ONE requestAnimationFrame loop shared by every live counter on the page.
//
// * Wall-clock time comes from Date.now() on every frame, so the displayed value is always
//   the real elapsed time and cannot drift (nothing is accumulated).
// * performance.now() (the rAF timestamp) only paces the updates: capped at ~60 fps, even on
//   120 Hz screens, and slowed down for people who prefer reduced motion.
// * The loop stops by itself when nothing is subscribed, and rAF pauses in hidden tabs.

const subs = new Set()
let raf = 0
let last = 0
const reduce = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null

function loop(ts) {
  raf = requestAnimationFrame(loop)
  if (ts - last < (reduce && reduce.matches ? 250 : 14)) return
  last = ts
  const wall = Date.now()
  subs.forEach((fn) => fn(wall))
}

export function subscribe(fn) {
  subs.add(fn)
  if (subs.size === 1) raf = requestAnimationFrame(loop)
  return () => {
    subs.delete(fn)
    if (subs.size === 0) cancelAnimationFrame(raf)
  }
}
