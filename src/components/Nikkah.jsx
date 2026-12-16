import { motion } from 'framer-motion'
import Heart from './Heart'
import { Petals, Orn, GoldCard, Banner } from './Ornaments'
import { useNow } from '../hooks/useNow'
import { NIKKAH, TIMEZONE } from '../config'
import { countdown, dayKey, daysBetween, longDate } from '../lib/time'

const TARGET = new Date(NIKKAH)

/** The original 18 December 2026 milestone. The real Nikkah ceremony has its own section. */
export default function Nikkah() {
  const now = useNow()
  const left = countdown(TARGET, now)
  const state = left.total > 0 ? 'before' : dayKey(now, TIMEZONE) === dayKey(TARGET, TIMEZONE) ? 'today' : 'after'
  const dateText = longDate(TARGET, TIMEZONE)
  const since = state === 'after' ? daysBetween(TARGET, now, TIMEZONE) : 0

  return (
    <section
      id="milestone"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,120,160,.35),transparent_60%),linear-gradient(165deg,#3a0013_0%,#7d0a2c_42%,#b5154f_100%)] px-5 py-32 sm:px-8 sm:py-40"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <Petals />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 1.5, ease: [0.22, 0.61, 0.36, 1] }}
        className="relative mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <div className="relative grid h-72 w-72 place-items-center sm:h-80 sm:w-80">
          <span className="absolute inset-0 animate-spinSlow rounded-full border border-dashed border-[#e9bf72]/50" />
          <span className="absolute inset-6 animate-spinSlowRev rounded-full border border-[#e9bf72]/30" />
          <span className="absolute inset-12 animate-glowPulse rounded-full bg-[radial-gradient(circle,rgba(255,60,110,.7),transparent_70%)]" />
          <Heart
            className="relative h-32 w-32 animate-heartbeat text-rose-500 sm:h-40 sm:w-40"
            style={{ filter: 'drop-shadow(0 0 22px rgba(255,70,120,.95)) drop-shadow(0 0 3px rgba(246,217,160,.9))' }}
          />
        </div>

        <h2 className="gold-text mt-4 font-script text-[clamp(2.8rem,8vw,5.6rem)] leading-tight">
          Our Original Nikkah Milestone
        </h2>
        <Orn />
        <p className="gold-text mt-6 text-[clamp(2.2rem,7vw,4.5rem)] font-semibold uppercase tracking-[0.12em]">{dateText}</p>
        <p className="mt-3 text-2xl italic text-gold-300/90 sm:text-3xl">The Day Two Souls Become One</p>
        <p className="mt-1 text-xl text-rose-100/80">{dateText} – Our Forever Begins.</p>

        <div className="mt-14 w-full">
          {state === 'before' && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6" role="timer" aria-live="off">
              <GoldCard value={left.days} label="Days" />
              <GoldCard value={left.hours} label="Hours" />
              <GoldCard value={left.minutes} label="Minutes" />
              <GoldCard value={left.seconds} label="Seconds" />
            </div>
          )}
          {state === 'today' && <Banner main="Today, Forever Begins! ❤️" />}
          {state === 'after' && (
            <Banner
              main="A milestone we will always treasure ❤️"
              sub={`${since} ${since === 1 ? 'day' : 'days'} since our special milestone on ${dateText}.`}
            />
          )}
        </div>
      </motion.div>
    </section>
  )
}
