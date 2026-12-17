import { useRef } from 'react'
import { m } from 'framer-motion'
import { usePauseOffscreen } from '../hooks/usePauseOffscreen'
import { ChevronDown } from 'lucide-react'
import Heart from './Heart'
import SendLove from './SendLove'

const rise = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.22, 0.61, 0.36, 1] },
})

export default function Hero() {
  const ref = useRef(null)
  usePauseOffscreen(ref)
  return (
    <section ref={ref} id="home" className="relative flex min-h-svh flex-col items-center justify-center px-6 pb-24 pt-28 text-center">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 animate-glowPulse rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,90,140,.35), transparent 65%)' }}
        aria-hidden="true"
      />
      <h1 className="relative" aria-label="Welcome Mr. Irshad and Mrs. Mahnoor ❤️">
        <m.span {...rise(0.2)} className="block text-2xl italic tracking-wide text-rose-100 sm:text-3xl" aria-hidden="true">
          Welcome
        </m.span>
        <m.span
          {...rise(0.45)}
          aria-hidden="true"
          className="mt-2 flex flex-col items-center gap-0 font-script text-[clamp(3.4rem,12vw,8rem)] leading-[1.05] sm:flex-row sm:gap-6"
          style={{ filter: 'drop-shadow(0 4px 30px rgba(255,70,120,.55))' }}
        >
          <span className="rose-text">Mr. Irshad</span>
          <Heart
            className="h-10 w-10 shrink-0 animate-heartbeat text-rose-400 sm:h-16 sm:w-16"
            style={{ filter: 'drop-shadow(0 0 16px rgba(255,60,110,.9))' }}
          />
          <span className="rose-text">Mrs. Mahnoor</span>
        </m.span>
      </h1>

      <m.p {...rise(0.9)} className="relative mt-10 max-w-2xl text-2xl leading-relaxed text-rose-50 sm:text-3xl">
        Some stories are written by destiny, and ours started on 8 January 2024.
      </m.p>
      <m.p {...rise(1.2)} className="relative mt-4 max-w-xl text-xl italic leading-relaxed text-rose-100/85 sm:text-2xl">
        From our first meeting to forever, every second with you is a beautiful memory.
      </m.p>

      <m.div {...rise(1.5)} className="relative mt-10">
        <SendLove />
      </m.div>

      <m.a
        href="#timer"
        aria-label="Scroll to our love timer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-rose-100/80"
      >
        <ChevronDown className="h-8 w-8 animate-bob" />
      </m.a>
    </section>
  )
}
