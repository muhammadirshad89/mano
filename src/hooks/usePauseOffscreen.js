import { useEffect } from 'react'

/**
 * Pauses every CSS animation inside a section while it is off screen (see index.css).
 * Toggles a data attribute directly, so it never causes a React re-render.
 */
export function usePauseOffscreen(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.dataset.paused = 'true'
    const io = new IntersectionObserver(([e]) => { el.dataset.paused = e.isIntersecting ? 'false' : 'true' }, { rootMargin: '150px' })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
}
