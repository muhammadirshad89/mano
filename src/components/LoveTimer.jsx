import { AnimatePresence, motion } from 'framer-motion'
import { useNow } from '../hooks/useNow'
import { LOVE_START, TIMEZONE } from '../config'
import { calendarDiff, longDate, pad } from '../lib/time'

const START = new Date(LOVE_START)

function Flip({ value }) {
  return (
    <span className="relative inline-block h-[1.05em] overflow-hidden leading-none">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function SectionHead({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9 }}
      className="mx-auto max-w-3xl text-center"
    >
      <h2 className="rose-text font-script text-[clamp(2.6rem,7vw,4.6rem)] leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-xl italic text-rose-100/85 sm:text-2xl">{subtitle}</p>}
    </motion.div>
  )
}

export default function LoveTimer() {
  const now = useNow()
  const t = calendarDiff(START, now < START ? START : now, TIMEZONE)
  const cards = [
    ['Years', t.years],
    ['Months', t.months],
    ['Days', t.days],
    ['Hours', t.hours],
    ['Minutes', t.minutes],
    ['Seconds', t.seconds],
  ]

  return (
    <section id="timer" className="relative px-5 py-28 sm:px-8">
      <SectionHead title="Every Second With You Is Forever ❤️" subtitle="And the beautiful journey continues..." />
      <p className="mt-6 text-center text-lg text-rose-200/80">Counting since {longDate(START, TIMEZONE)}</p>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" role="timer" aria-live="off">
        {cards.map(([label, value], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="glass glow-hover relative rounded-3xl px-3 py-7 text-center sm:py-9"
            style={{ borderColor: 'rgba(255,120,165,.55)' }}
          >
            {label === 'Seconds' && (
              <span className="pointer-events-none absolute inset-0 animate-glowPulse rounded-3xl shadow-[0_0_36px_rgba(255,70,130,.55)]" />
            )}
            <div className="rose-text text-5xl font-semibold sm:text-6xl">
              <Flip value={pad(value)} />
            </div>
            <div className="mt-3 text-xl italic text-rose-100/90">{label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
