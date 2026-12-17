import { useRef, useState } from 'react'
import { m } from 'framer-motion'
import { Gem, HeartHandshake, Infinity as InfinityIcon, PartyPopper, Sparkles } from 'lucide-react'
import Heart from './Heart'
import { SectionHead } from './LoveTimer'
import { useNow } from '../hooks/useNow'
import { usePauseOffscreen } from '../hooks/usePauseOffscreen'
import { ENGAGEMENT, LOVE_START, NIKKAH_CEREMONY, WEDDING_MONTH } from '../config'

const NODES = [
  { label: 'First Meeting', date: '08 January 2024', at: new Date(LOVE_START), icon: Sparkles },
  { label: 'Engagement', date: '15 June 2025', at: new Date(ENGAGEMENT), icon: Gem },
  { label: 'Nikkah', date: '12 March 2027', at: new Date(NIKKAH_CEREMONY), icon: HeartHandshake },
  { label: 'Wedding', date: 'August 2027', at: new Date(WEDDING_MONTH), icon: PartyPopper },
  { label: 'Forever', date: 'Always', at: null, icon: InfinityIcon },
]

const clamp = (n) => Math.min(1, Math.max(0, n))

export default function Journey() {
  const ref = useRef(null)
  usePauseOffscreen(ref)
  const now = useNow(60000) // milestones move on a scale of days: once a minute is plenty
  const [seen, setSeen] = useState(false)
  const t = now.getTime()

  // How full each connecting line is: 0..1, from real time between two milestones.
  const fills = NODES.slice(0, -1).map((n, i) => {
    const next = NODES[i + 1]
    if (!next.at) return t >= n.at.getTime() ? 1 : 0
    return clamp((t - n.at.getTime()) / (next.at.getTime() - n.at.getTime()))
  })
  const done = NODES.map((n, i) => (n.at ? t >= n.at.getTime() : fills[3] >= 1))

  const status = (n, i) => {
    if (!n.at) return 'Every day with you'
    if (done[i]) return 'A treasured memory'
    const days = Math.ceil((n.at.getTime() - t) / 864e5)
    return `${days} ${days === 1 ? 'day' : 'days'} to go`
  }

  return (
    <section ref={ref} id="journey" className="relative px-5 py-28 sm:px-8">
      <SectionHead title="Our Forever Journey" subtitle="First Meeting ❤️ Engagement ❤️ Nikkah ❤️ Wedding ❤️ Forever" />

      <m.ol
        onViewportEnter={() => setSeen(true)}
        viewport={{ once: true, margin: '-100px' }}
        className="relative mx-auto mt-20 grid max-w-6xl gap-12 md:grid-cols-5 md:gap-4"
      >
        {NODES.map((n, i) => {
          const Icon = n.icon
          const isDone = done[i]
          return (
            <m.li
              key={n.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="relative flex items-start gap-5 md:flex-col md:items-center md:gap-6 md:text-center"
            >
              {i < NODES.length - 1 && (
                <span
                  className="absolute left-8 top-8 -ml-0.5 h-[calc(100%+3rem)] w-1 overflow-hidden rounded-full bg-white/15 md:left-1/2 md:top-[1.875rem] md:ml-0 md:h-1 md:w-[calc(100%+1rem)]"
                  aria-hidden="true"
                >
                  <span
                    className="absolute left-0 top-0 h-[var(--f)] w-full bg-gradient-to-b from-rose-300 via-pink-400 to-gold-400 shadow-[0_0_14px_rgba(255,90,150,.9)] transition-[height,width] duration-[1600ms] ease-out md:h-full md:w-[var(--f)] md:bg-gradient-to-r"
                    style={{ '--f': `${seen ? fills[i] * 100 : 0}%`, transitionDelay: `${i * 0.5}s` }}
                  />
                </span>
              )}

              <span className="relative z-10 shrink-0">
                {isDone && <span className="absolute inset-0 animate-ring rounded-full border border-pink-300/70" />}
                <span
                  className={`relative grid h-16 w-16 place-items-center rounded-full border text-white ${
                    isDone
                      ? 'border-pink-200/70 bg-gradient-to-br from-rose-500 to-pink-600 shadow-[0_0_30px_rgba(255,80,140,.8)]'
                      : n.at
                        ? 'glass border-dashed text-rose-100'
                        : 'border-[#e9bf72]/70 bg-[#e9bf72]/15 text-gold-300 shadow-[0_0_26px_rgba(233,191,114,.45)]'
                  }`}
                >
                  <Icon className="h-7 w-7" />
                </span>
                <Heart
                  className={`absolute -right-1 -top-1 h-5 w-5 ${isDone ? 'animate-heartbeat text-rose-200' : 'text-rose-300/70'}`}
                  style={{ filter: 'drop-shadow(0 0 6px rgba(255,90,140,.9))' }}
                />
              </span>

              <div className="glass glow-hover w-full rounded-2xl p-4 md:p-5">
                <h3 className="text-2xl font-semibold text-white">{n.label}</h3>
                <span className="mt-2 inline-block rounded-full border border-[#e9bf72]/60 bg-[#e9bf72]/10 px-3 py-0.5 text-lg text-gold-300">
                  {n.date}
                </span>
                <p className="mt-2 text-lg italic text-rose-100/85">{status(n, i)}</p>
              </div>
            </m.li>
          )
        })}
      </m.ol>

      <m.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1 }}
        className="mx-auto mt-24 max-w-3xl text-center"
      >
        <p className="text-2xl italic leading-relaxed text-rose-50 sm:text-3xl">
          From the day we met, to the day we got engaged, to our Nikkah, and finally our wedding celebration – every moment
          brings us closer to forever.
        </p>
        <p className="rose-text mt-8 font-script text-[clamp(2.4rem,7vw,4rem)]">Mr. Irshad ❤️ Mrs. Mahnoor</p>
        <p className="mt-2 text-2xl text-gold-300">One Love. One Journey. One Forever.</p>
      </m.div>
    </section>
  )
}
