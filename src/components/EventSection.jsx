import { useCallback, useMemo, useRef } from 'react'
import { m } from 'framer-motion'
import Heart from './Heart'
import LiveGrid from './LiveGrid'
import { Petals, Orn, Banner } from './Ornaments'
import { usePhase } from '../hooks/usePhase'
import { usePauseOffscreen } from '../hooks/usePauseOffscreen'
import { TIMEZONE } from '../config'
import { countdownUnits, daysBetween } from '../lib/time'

const THEMES = {
  milestone: {
    bg: 'radial-gradient(ellipse at 50% 0%, rgba(255,120,160,.35), transparent 60%), linear-gradient(165deg,#3a0013 0%,#7d0a2c 42%,#b5154f 100%)',
    petals: 14,
    sparks: 24,
  },
  nikkah: {
    bg: 'radial-gradient(ellipse at 50% 0%, rgba(255,140,170,.4), transparent 60%), linear-gradient(165deg,#3f0016 0%,#8a0b31 45%,#c2185b 100%)',
    petals: 16,
    sparks: 26,
  },
  wedding: {
    bg: 'radial-gradient(ellipse at 50% 0%, rgba(246,217,160,.38), transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(255,90,150,.35), transparent 60%), linear-gradient(170deg,#2b0420 0%,#6a0f3e 45%,#b3185a 100%)',
    petals: 22,
    sparks: 36,
  },
}

/**
 * Shared layout for the 18 Dec milestone, the Nikkah Ceremony and the Wedding month.
 * mode "day":   countdown -> "today" message on that day -> "after" message.
 * mode "month": countdown -> "arrived" message from the first instant of the month onwards.
 * The numbers run in LiveGrid (no React re-renders); this component only re-renders when the phase changes.
 */
export default function EventSection({
  id, target, mode, theme, heading, mainText, message, subline, countdownLabel, todayText, afterText, afterSub, grand = false,
}) {
  const ref = useRef(null)
  usePauseOffscreen(ref)
  const phase = usePhase(target, mode)
  const th = THEMES[theme]

  const units = useMemo(() => {
    const days = Math.floor(Math.max(0, target.getTime() - Date.now()) / 864e5)
    return [
      { label: 'Days', digits: Math.max(2, String(days).length) },
      { label: 'Hours', digits: 2 },
      { label: 'Minutes', digits: 2 },
      { label: 'Seconds', digits: 2 },
      { label: 'Milliseconds', digits: 3, className: 'col-span-2 sm:col-span-1' },
    ]
  }, [target])
  const compute = useCallback((wall) => countdownUnits(target, wall), [target])

  return (
    <section ref={ref} id={id} className="relative isolate overflow-hidden px-5 py-32 sm:px-8 sm:py-40" style={{ background: th.bg }}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <Petals count={th.petals} sparkCount={th.sparks} />

      <m.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 1.4, ease: [0.22, 0.61, 0.36, 1] }}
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
                  <Heart className="-ml-2 -mt-2 h-4 w-4 text-rose-300" />
                </span>
              ))}
            </span>
          )}
          <Heart
            className="relative h-32 w-32 animate-heartbeat text-rose-500 sm:h-40 sm:w-40"
            style={{ filter: 'drop-shadow(0 0 22px rgba(255,70,120,.95))' }}
          />
          {grand && <span className="absolute right-12 top-14 animate-bob text-5xl" aria-hidden="true">💍</span>}
        </div>

        <h2 className="gold-text mt-4 font-script text-[clamp(2.8rem,8vw,5.6rem)] leading-tight">{heading}</h2>
        <Orn />
        <p className="gold-text mt-6 text-[clamp(2.2rem,7vw,4.5rem)] font-semibold uppercase tracking-[0.12em]">{mainText}</p>
        <p className="mt-4 max-w-2xl text-2xl italic leading-relaxed text-gold-300/90 sm:text-3xl">{message}</p>
        {subline && <p className="mt-3 text-xl text-rose-100/85 sm:text-2xl">{subline}</p>}

        <div className="mt-14 w-full">
          {phase === 'before' && (
            <>
              {countdownLabel && <p className="mb-6 text-2xl italic text-gold-200">{countdownLabel}</p>}
              <LiveGrid
                units={units}
                compute={compute}
                label={countdownLabel || `Countdown: ${mainText}`}
                className="grid grid-cols-2 gap-4 sm:grid-cols-5 sm:gap-4"
                cardClass="rounded-3xl border border-[#e9bf72]/60 bg-gradient-to-b from-white/[0.16] to-white/[0.05] px-2 py-7 text-center shadow-[0_0_30px_rgba(233,191,114,.16),inset_0_1px_0_rgba(255,255,255,.3)] sm:py-9"
                numClass="text-5xl font-semibold sm:text-4xl md:text-6xl"
                charClass="gold-text"
                labelClass="mt-3 text-base italic text-gold-300/90 md:text-xl"
              />
            </>
          )}
          {(phase === 'today' || phase === 'arrived') && <Banner main={todayText} />}
          {phase === 'after' && (
            <Banner main={afterText} sub={afterSub ? afterSub(daysBetween(target, new Date(), TIMEZONE)) : undefined} />
          )}
        </div>
      </m.div>
    </section>
  )
}
