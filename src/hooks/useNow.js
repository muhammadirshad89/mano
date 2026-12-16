import { useEffect, useState } from 'react'

/** Current Date, re-rendered once per second, aligned to the real second boundary. */
export function useNow(interval = 1000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    let t
    const tick = () => {
      setNow(new Date())
      t = setTimeout(tick, interval - (Date.now() % interval) + 5)
    }
    t = setTimeout(tick, interval - (Date.now() % interval) + 5)
    return () => clearTimeout(t)
  }, [interval])
  return now
}
