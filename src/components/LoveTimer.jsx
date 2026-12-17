import { m } from 'framer-motion'
import { useRef } from 'react'
import LiveGrid from './LiveGrid'
import { usePauseOffscreen } from '../hooks/usePauseOffscreen'
import { LOVE_START, TIMEZONE } from '../config'
import { diffParts, fastParts, longDateTime } from '../lib/time'

const START = new Date(LOVE_START)
const START_MS = START.getTime()
const START_PARTS = fastParts(START_MS, TIMEZONE)

// Real elapsed time since the first meeting, as calendar years/months/days + h/m/s/ms.
const elapsed = (wall) => {
  const d = diffParts(START_PARTS, fastParts(Math.max(wall, START_MS), TIMEZONE))
  return [d.years, d.months, d.days, d.hours, d.minutes, d.seconds, d.ms]
}

const UNITS = [
  { label: 'Years', digits: 2 },
  { label: 'Months', digits: 2 },
  { label: 'Days', digits: 2 },
  { label: 'Hours', digits: 2 },
  { label: 'Minutes', digits: 2 },
  { label: 'Seconds', digits: 2, pulse: true },
  { label: 'Milliseconds', digits: 3, className: 'col-span-2 lg:col-span-1' },
]

export function SectionHead({ title, subtitle }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9 }}
      className="mx-auto max-w-3xl text-center"
    >
      <h2 className="rose-text font-script text-[clamp(2.6rem,7vw,4.6rem)] leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-xl italic text-rose-100/85 sm:text-2xl">{subtitle}</p>}
    </m.div>
  )
}

export default function LoveTimer() {
  const ref = useRef(null)
  usePauseOffscreen(ref)

  return (
    <section ref={ref} id="timer" className="relative px-5 py-28 sm:px-8">
      <SectionHead title="Every Second With You Is Forever ❤️" subtitle="And the beautiful journey continues..." />
      <p className="mt-6 text-center text-lg text-rose-200/80">Counting since {longDateTime(START, TIMEZONE)} (Pakistan time)</p>

      <LiveGrid
        reveal
        units={UNITS}
        compute={elapsed}
        label="Time since we first met"
        className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7"
        cardClass="glass-lite glow-hover relative rounded-3xl px-2 py-7 text-center sm:py-9"
        numClass="text-5xl font-semibold"
        charClass="rose-text"
        labelClass="mt-3 text-base italic text-rose-100/90 sm:text-lg"
      />
    </section>
  )
}
