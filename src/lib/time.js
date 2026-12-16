// Date maths. Everything is computed from real instants (Date), never hardcoded numbers.

const fmtCache = new Map()

function formatter(tz) {
  if (!fmtCache.has(tz)) {
    fmtCache.set(
      tz,
      new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        hourCycle: 'h23',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    )
  }
  return fmtCache.get(tz)
}

/** Wall-clock parts of an instant, as seen in a given time zone. */
export function zonedParts(date, tz) {
  const p = {}
  for (const { type, value } of formatter(tz).formatToParts(date)) p[type] = value
  return { y: +p.year, mo: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second }
}

const daysInMonth = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate() // m is 1-12

/** "2026-12-18" for the calendar day of an instant in a time zone. */
export function dayKey(date, tz) {
  const { y, mo, d } = zonedParts(date, tz)
  return `${y}-${mo}-${d}`
}

/** Whole calendar days from one day to another (in a time zone). */
export function daysBetween(from, to, tz) {
  const a = zonedParts(from, tz)
  const b = zonedParts(to, tz)
  return Math.round((Date.UTC(b.y, b.mo - 1, b.d) - Date.UTC(a.y, a.mo - 1, a.d)) / 864e5)
}

/**
 * Calendar difference between two instants: years, months, days, hours, minutes, seconds.
 * Handles leap years and different month lengths by borrowing from the real previous month.
 */
export function calendarDiff(start, end, tz) {
  const a = zonedParts(start, tz)
  const b = zonedParts(end, tz)
  let y = b.y - a.y
  let mo = b.mo - a.mo
  let d = b.d - a.d
  let h = b.h - a.h
  let mi = b.mi - a.mi
  let s = b.s - a.s

  if (s < 0) { s += 60; mi-- }
  if (mi < 0) { mi += 60; h-- }
  if (h < 0) { h += 24; d-- }

  let py = b.mo === 1 ? b.y - 1 : b.y
  let pm = b.mo === 1 ? 12 : b.mo - 1
  while (d < 0) {
    d += daysInMonth(py, pm)
    mo--
    pm = pm === 1 ? 12 : pm - 1
    if (pm === 12) py--
  }
  if (mo < 0) { mo += 12; y-- }

  return { years: y, months: mo, days: d, hours: h, minutes: mi, seconds: s }
}

/** Time left until a target instant (all zeros once it has passed). */
export function countdown(target, now) {
  const total = target.getTime() - now.getTime()
  const t = Math.max(0, total)
  return {
    total,
    days: Math.floor(t / 864e5),
    hours: Math.floor(t / 36e5) % 24,
    minutes: Math.floor(t / 6e4) % 60,
    seconds: Math.floor(t / 1000) % 60,
  }
}

export function longDate(date, tz) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: tz, day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

export const pad = (n) => String(n).padStart(2, '0')
