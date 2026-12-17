import { useRef } from 'react'
import { m } from 'framer-motion'
import { usePauseOffscreen } from '../hooks/usePauseOffscreen'
import Heart from './Heart'
import SendLove from './SendLove'

const line = (d) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 1, delay: d },
})

export default function Surprise() {
  const ref = useRef(null)
  usePauseOffscreen(ref)
  return (
    <section ref={ref} id="forever" className="relative isolate overflow-hidden px-6 pb-16 pt-32 text-center sm:pt-40">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[40rem] w-[40rem] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 animate-glowPulse rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,80,130,.45), transparent 65%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid h-36 w-36 place-items-center">
        <span className="absolute inset-0 animate-ring rounded-full border border-pink-300/70" />
        <span className="absolute inset-0 animate-ring rounded-full border border-pink-300/70 [animation-delay:1.3s]" />
        <Heart
          className="h-24 w-24 animate-heartbeat text-rose-400"
          style={{ filter: 'drop-shadow(0 0 24px rgba(255,70,120,.95))' }}
        />
      </div>

      <m.h2 {...line(0)} className="rose-text mt-10 font-script text-[clamp(3rem,9vw,6rem)] leading-tight">
        Dear Mahnoor ❤️
      </m.h2>
      <m.p {...line(0.3)} className="mx-auto mt-6 max-w-2xl text-2xl leading-relaxed text-rose-50 sm:text-3xl">
        From 8 January 2024 to every tomorrow, you will always be my favorite part of life.
      </m.p>
      <m.p {...line(0.6)} className="mt-6 text-2xl italic text-rose-100/90 sm:text-3xl">
        One promise, one journey, one forever.
      </m.p>
      <m.p
        {...line(0.9)}
        className="gold-text mt-12 font-script text-[clamp(2.4rem,7vw,4.4rem)] leading-snug"
      >
        Forever Yours,
        <br />
        Irshad ❤️
      </m.p>

      <m.div {...line(1.2)} className="mt-12 flex justify-center">
        <SendLove />
      </m.div>

      <p className="mt-24 text-lg italic text-rose-200/70">Made with all my love, for you.</p>
    </section>
  )
}
