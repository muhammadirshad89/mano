import { useMemo } from 'react'

export function Petals({ count = 20, sparkCount = 36 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        w: 10 + Math.random() * 10,
        dur: 11 + Math.random() * 9,
        delay: -Math.random() * 20,
        dx: (Math.random() - 0.5) * 220,
      })),
    [count],
  )
  const sparks = useMemo(
    () =>
      Array.from({ length: sparkCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: 2 + Math.random() * 3,
        d: 2.5 + Math.random() * 3,
        dl: Math.random() * 4,
      })),
    [sparkCount],
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {sparks.map((s) => (
        <span
          key={s.id}
          className="absolute animate-twinkle rounded-full bg-gold-300"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s,
            height: s.s,
            animationDuration: `${s.d}s`,
            animationDelay: `${s.dl}s`,
            boxShadow: '0 0 10px 2px rgba(246,217,160,.7)',
          }}
        />
      ))}
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal absolute top-0 animate-petalFall"
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.w * 1.3,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            '--dx': `${p.dx}px`,
          }}
        />
      ))}
    </div>
  )
}

export function Orn() {
  return (
    <div className="mx-auto flex w-64 items-center gap-3" aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-400" />
      <span className="h-2 w-2 rotate-45 bg-gold-400" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-400" />
    </div>
  )
}

export function GoldCard({ value, label }) {
  return (
    <div className="rounded-3xl border border-[#e9bf72]/60 bg-gradient-to-b from-white/15 to-white/[0.04] px-3 py-7 text-center shadow-[0_0_40px_rgba(233,191,114,.18),inset_0_1px_0_rgba(255,255,255,.3)] backdrop-blur-xl sm:py-9">
      <div className="gold-text text-5xl font-semibold tabular-nums sm:text-6xl md:text-7xl">{String(value).padStart(2, '0')}</div>
      <div className="mt-3 text-xl italic text-gold-300/90">{label}</div>
    </div>
  )
}

export function Banner({ main, sub }) {
  return (
    <div className="rounded-[2rem] border border-[#e9bf72]/70 bg-white/10 px-6 py-12 shadow-[0_0_80px_rgba(255,90,140,.45)] backdrop-blur-xl">
      <p className="gold-text font-script text-[clamp(2.4rem,7vw,4.6rem)] leading-tight">{main}</p>
      {sub && <p className="mt-4 text-2xl italic text-gold-300/90">{sub}</p>}
    </div>
  )
}
