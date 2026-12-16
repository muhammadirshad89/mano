import { motion } from 'framer-motion'
import Heart from './Heart'
import { Petals, Orn, GoldCard, Banner } from './Ornaments'
import { useNow } from '../hooks/useNow'
import { TIMEZONE } from '../config'
import { countdown, dayKey } from '../lib/time'

const THEMES = {
  nikkah: {
    bg: 'radial-gradient(ellipse at 50% 0%, rgba(255,140,170,.4), transparent 60%), linear-gradient(165deg,#3f0016 0%,#8a0b31 45%,#c2185b 100%)',
    petals: 22,
    sparks: 36,
  },
  wedding: {
    bg: 'radial-gradient(ellipse at 50% 0%, rgba(246,217,160,.38), transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(255,90,150,.35), transparent 60%), linear-gradient(170deg,#2b0420 0%,#6a0f3e 45%,#b3185a 100%)',
    petals: 36,
    sparks: 64,
  },
}

/**
 * Shared layout for the Nikkah Ceremony and the Wedding month.
 * mode "day":   countdown -> "today" message on that day -> "after" message.
 * mode "month": countdown -> "arrived" message from the first instant of the month onwards.
 */
export default function EventSection({
  id, target, mode, theme, heading, mainText, message, subline, countdownLabel, todayText, afterText, grand = false,
}) {
  const now = useNow()
  const left = countdown(target, now)
  const th = THEMES[theme]
  let state = 'before'
  if (left.total <= 0) {
    state = mode === 'month' ? 'arrived' : dayKey(now, TIMEZONE) === dayKey(target, TIMEZONE) ? 'today' : 'after'
  }

  return (
    <section id={id} className="relative isolate overflow-hidden px-5 py-32 sm:px-8 sm:py-40" style={{ background: th.bg }}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <Petals count={th.petals} sparkCount={th.sparks} />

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
          {grand && (
            <span className="absolute inset-0 animate-spinSlow" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transform: `rotate(${i * 36}deg) translateY(-8.4rem)` }}>
                  <Heart className="-ml-2 -mt-2 h-4 w-4 text-rose-300" style={{ filter: 'drop-shadow(0 0 8px rgba(255,120,160,.9))' }} />
                </span>
              ))}
            </span>
          )}
          <Heart
            className="relative h-32 w-32 animate-heartbeat text-rose-500 sm:h-40 sm:w-40"
            style={{ filter: 'drop-shadow(0 0 22px rgba(255,70,120,.95)) drop-shadow(0 0 3px rgba(246,217,160,.9))' }}
          />
          {grand && <span className="absolute right-12 top-14 animate-bob text-5xl" aria-hidden="true">💍</span>}
        </div>

        <h2 className="gold-text mt-4 font-script text-[clamp(2.8rem,8vw,5.6rem)] leading-tight">{heading}</h2>
        <Orn />
        <p className="gold-text mt-6 text-[clamp(2.2rem,7vw,4.5rem)] font-semibold uppercase tracking-[0.12em]">{mainText}</p>
        <p className="mt-4 max-w-2xl text-2xl italic leading-relaxed text-gold-300/90 sm:text-3xl">{message}</p>
        {subline && <p className="mt-3 text-xl text-rose-100/85 sm:text-2xl">{subline}</p>}

        <div className="mt-14 w-full">
          {state === 'before' && (
            <>
              {countdownLabel && <p className="mb-6 text-2xl italic text-gold-200">{countdownLabel}</p>}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6" role="timer" aria-live="off">
                <GoldCard value={left.days} label="Days" />
                <GoldCard value={left.hours} label="Hours" />
                <GoldCard value={left.minutes} label="Minutes" />
                <GoldCard value={left.seconds} label="Seconds" />
              </div>
            </>
          )}
          {(state === 'today' || state === 'arrived') && <Banner main={todayText} />}
          {state === 'after' && <Banner main={afterText} />}
        </div>
      </motion.div>
    </section>
  )
}
