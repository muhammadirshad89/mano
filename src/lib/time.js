// Date maths. Everything is computed from real instants (Date.now / Date), never hardcoded numbers.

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

/** Wall-clock parts of an instant as seen in a time zone (uses Intl; second precision). */
export function zonedParts(date, tz) {
  const p = {}
  for (const { type, value } of formatter(tz).formatToParts(date)) p[type] = value
  return { y: +p.year, mo: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second }
}

// --- Fast path used 60 times a second ------------------------------------------------------
// Intl is slow, so the zone's UTC offset is looked up once per minute and cached. Between
// lookups the wall-clock parts come from cheap Date.getUTC*() calls.
let offKey = -1
let offTz = ''
let offVal = 0

export function tzOffset(wall, tz) {
  const key = Math.floor(wall / 60000)
  if (key !== offKey || tz !== offTz) {
    const p = zonedParts(new Date(wall), tz)
    offVal = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s) - Math.floor(wall / 1000) * 1000
    offKey = key
    offTz = tz
  }
  return offVal
}

/** Wall-clock parts including milliseconds, for an epoch-ms instant, in a time zone. */
export function fastParts(wall, tz) {
  const d = new Date(wall + tzOffset(wall, tz))
  return {
    y: d.getUTCFullYear(),
    mo: d.getUTCMonth() + 1,
    d: d.getUTCDate(),
    h: d.getUTCHours(),
    mi: d.getUTCMinutes(),
    s: d.getUTCSeconds(),
    ms: d.getUTCMilliseconds(),
  }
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
 * Calendar difference between two wall-clock part objects (a earlier than b).
 * Borrows from the real previous month, so leap years and 28/30/31-day months are exact.
 */
export function diffParts(a, b) {
  let y = b.y - a.y
  let mo = b.mo - a.mo
  let d = b.d - a.d
  let h = b.h - a.h
  let mi = b.mi - a.mi
  let s = b.s - a.s
  let ms = (b.ms || 0) - (a.ms || 0)

  if (ms < 0) { ms += 1000; s-- }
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

  return { years: y, months: mo, days: d, hours: h, minutes: mi, seconds: s, ms }
}

/** [days, hours, minutes, seconds, ms] left until target (all zeros once it has passed). */
export function countdownUnits(target, wall) {
  const t = Math.max(0, target.getTime() - wall)
  return [Math.floor(t / 864e5), Math.floor(t / 36e5) % 24, Math.floor(t / 6e4) % 60, Math.floor(t / 1e3) % 60, t % 1000]
}

export function longDate(date, tz) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: tz, day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

export function longDateTime(date, tz) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}
