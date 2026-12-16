import { motion } from 'framer-motion'
import { Cake, Gem, Gift, HeartHandshake, PartyPopper, Sparkles, Star } from 'lucide-react'
import { SectionHead } from './LoveTimer'

// Chronological story of us.
const MEMORIES = [
  {
    icon: Sparkles,
    date: '08 January 2024',
    title: 'Our First Meeting',
    text: 'The day two beautiful lives crossed paths and a new story began.',
    idle: { scale: [1, 1.2, 1], rotate: [0, 15, 0] },
    dur: 2.2,
  },
  {
    icon: Gem,
    date: '15 June 2025',
    title: 'Our Engagement',
    text: 'The day we promised to walk together towards forever.',
    idle: { scale: [1, 1.12, 1], filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)'] },
    dur: 2.6,
  },
  {
    icon: Star,
    date: '18 December 2026',
    title: 'Our Original Nikkah Milestone',
    text: 'A special memory on our road to forever.',
    idle: { rotate: [0, 72, 144, 216, 288, 360], scale: [1, 1.15, 1] },
    dur: 6,
  },
  {
    icon: HeartHandshake,
    date: '12 March 2027',
    title: 'Our Nikkah Ceremony',
    text: 'The day we officially promise to belong to each other, forever.',
    idle: { scale: [1, 1.15, 1, 1.1, 1] },
    dur: 1.6,
  },
  {
    icon: PartyPopper,
    date: 'August 2027',
    title: 'Our Wedding Celebration',
    text: 'From two hearts to one beautiful family.',
    idle: { rotate: [-10, 10, -10], y: [0, -4, 0] },
    dur: 2,
  },
]

const BIRTHDAYS = [
  { icon: Cake, date: '08 November', title: "Mahnoor's Birthday", text: 'The day an angel was born into this world. ❤️', idle: { rotate: [-8, 8, -8] }, dur: 2.4 },
  { icon: Gift, date: '15 March', title: "Irshad's Birthday", text: 'The day my story began.', idle: { y: [0, -6, 0] }, dur: 1.6 },
]

function Memory({ m, i }) {
  const left = i % 2 === 0
  const Icon = m.icon
  return (
    <motion.li
      initial={{ opacity: 0, x: left ? -36 : 36 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
      className={`relative pl-[4.5rem] md:w-1/2 ${left ? 'md:pl-0 md:pr-14 md:text-right' : 'md:ml-auto md:pl-14'}`}
    >
      <span
        className={`glass absolute top-6 left-0 z-10 grid h-12 w-12 place-items-center rounded-full text-rose-100 shadow-[0_0_24px_rgba(255,80,140,.6)] ${
          left ? 'md:left-auto md:right-0 md:translate-x-1/2' : 'md:-translate-x-1/2'
        }`}
      >
        <motion.span animate={m.idle} transition={{ duration: m.dur, repeat: Infinity, ease: 'easeInOut' }}>
          <Icon className="h-6 w-6" />
        </motion.span>
      </span>
      <div className="glass glow-hover rounded-3xl p-6 sm:p-7">
        <span className="inline-block rounded-full border border-[#e9bf72]/60 bg-[#e9bf72]/10 px-4 py-1 text-lg text-gold-300">
          {m.date}
        </span>
        <h3 className="mt-3 text-3xl font-semibold text-white">{m.title}</h3>
        <p className="mt-2 text-xl italic leading-relaxed text-rose-100/90">{m.text}</p>
      </div>
    </motion.li>
  )
}

function Birthday({ b, i }) {
  const Icon = b.icon
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: i * 0.15 }}
      className="glass glow-hover flex items-start gap-4 rounded-3xl p-6"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-rose-100 shadow-[0_0_24px_rgba(255,80,140,.5)]">
        <motion.span animate={b.idle} transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut' }}>
          <Icon className="h-6 w-6" />
        </motion.span>
      </span>
      <div>
        <span className="inline-block rounded-full border border-[#e9bf72]/60 bg-[#e9bf72]/10 px-4 py-0.5 text-lg text-gold-300">
          {b.date}
        </span>
        <h3 className="mt-2 text-2xl font-semibold text-white">{b.title}</h3>
        <p className="mt-1 text-xl italic text-rose-100/90">{b.text}</p>
      </div>
    </motion.li>
  )
}

export default function Memories() {
  return (
    <section id="memories" className="relative px-5 py-28 sm:px-8">
      <SectionHead title="Our Special Memories" subtitle="The dates that wrote our story." />
      <div className="relative mx-auto mt-16 max-w-5xl">
        <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-transparent via-rose-300/60 to-transparent md:left-1/2" />
        <ol className="space-y-12">
          {MEMORIES.map((m, i) => (
            <Memory key={m.title} m={m} i={i} />
          ))}
        </ol>
      </div>

      <div className="mx-auto mt-24 max-w-4xl">
        <p className="mb-8 text-center font-script text-4xl text-rose-100">Two Birthdays, One Story</p>
        <ul className="grid gap-6 sm:grid-cols-2">
          {BIRTHDAYS.map((b, i) => (
            <Birthday key={b.title} b={b} i={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
