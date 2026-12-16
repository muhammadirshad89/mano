import { motion } from 'framer-motion'
import Heart from './Heart'

const LINKS = [
  ['#home', 'Our Story'],
  ['#timer', 'Love Timer'],
  ['#memories', 'Memories'],
  ['#milestone', 'Milestone'],
  ['#nikkah', 'Nikkah'],
  ['#wedding', 'Wedding'],
  ['#journey', 'Journey'],
  ['#forever', 'Forever'],
]

export default function Header() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.8 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav aria-label="Sections" className="glass flex items-center gap-1 rounded-full px-3 py-2 sm:gap-2 sm:px-4">
        <a href="#home" aria-label="Back to top" className="grid h-8 w-8 place-items-center text-rose-300">
          <Heart className="h-5 w-5 animate-heartbeat" />
        </a>
        {LINKS.map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="hidden rounded-full px-3 py-1 text-lg text-rose-50/90 transition-colors hover:bg-white/15 hover:text-white lg:block"
          >
            {label}
          </a>
        ))}
      </nav>
    </motion.header>
  )
}
