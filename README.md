# Irshad ❤️ Mahnoor — Our Love Story

A cinematic, fully animated one-page love story website.
Built with React, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Run it

```bash
npm install
npm run dev
```

Production build: `npm run build` (output in `dist/`), preview with `npm run preview`.

## Change the dates

Everything date-related lives in `src/config.js`:

| Setting      | What it controls                                   |
| ------------ | -------------------------------------------------- |
| `LOVE_START` | First meeting: 08 Jan 2024, 12:00 PM Pakistan time (`2024-01-08T12:00:00+05:00`) |
| `NIKKAH`     | The 18 Dec 2026 "original Nikkah milestone" section |
| `NIKKAH_CEREMONY` | The actual Nikkah ceremony (12 March 2027)    |
| `WEDDING_MONTH`   | Start of the wedding month (1 August 2027). The exact wedding day is not final, so none is shown |
| `ENGAGEMENT` | Engagement date used by the Forever Journey timeline |
| `TIMEZONE`   | Time zone used for calendar maths (default Karachi)|

Both dates are ISO strings with an explicit offset (e.g. `2026-12-18T00:00:00+05:00`),
so every visitor sees the same instant, wherever they are. Change the time part of
`NIKKAH` if the ceremony happens at a specific hour.

## How the stopwatch works

* **One shared loop.** `src/lib/ticker.js` runs a single `requestAnimationFrame` loop for every live counter
  (love timer + three countdowns). No `setInterval` drives any display.
* **No drift.** Each frame reads the real wall clock (`Date.now()`) and calculates the value from the fixed
  start/target instant. Nothing is accumulated, so the numbers are always the true elapsed time, also after
  a sleeping tab or phone. `performance.now()` (the rAF timestamp) only paces the updates to at most ~60 fps.
* **Calendar-exact.** `src/lib/time.js` splits the elapsed time into years / months / days / hours / minutes /
  seconds / milliseconds using Asia/Karachi wall-clock parts, borrowing from the real previous month
  (leap years and 28/30/31-day months are handled). The zone offset is looked up once a minute and cached.
* **No React re-renders per frame.** `LiveGrid` writes digits straight into fixed-width digit cells. It only
  runs while the counter is on screen and unsubscribes on unmount.
* **Phases.** Event sections only re-render when their phase changes (before -> today/arrived -> after),
  scheduled with one timeout to the next boundary (`src/hooks/usePhase.js`).
* **Completed events** show the celebration messages instead of a negative countdown.
* With "reduce motion" enabled, the counters update 4 times a second instead of every frame.

## Performance notes

* Below-the-fold sections are lazy-loaded chunks, fetched while the opening animation plays.
* Framer Motion runs through `LazyMotion` (smaller bundle). Idle icon animations are CSS keyframes.
* No `backdrop-filter` on cards over animated layers, no per-element SVG `filter`s on floating hearts,
  petals and sparks are limited (fewer on phones) and all CSS animations pause while a section is off screen.
* The opening heart is drawn at full size and only `transform`s are animated.

## Project structure

```
src/
  config.js            dates, time zone
  App.jsx              page composition + intro/reveal flow
  lib/time.js          date maths
  lib/ticker.js        shared requestAnimationFrame loop
  lib/music.js         generated background music (Web Audio, no audio file)
  hooks/usePhase.js    before / today / after phase of an event
  hooks/useNow.js      slow clock (Journey only)
  components/          Intro, Hero, LoveTimer, Memories, Nikkah, Surprise, SendLove, ...
```

## Notes

* Music starts only when the visitor presses the music button (browsers require a tap anyway).
* Animations respect the "reduce motion" system setting.
* Deploy anywhere static: `npm run build`, then upload `dist/` (Vercel, Netlify, GitHub Pages).

## Sections (in order)

Hero, Love Timer (stopwatch), Memories (chronological), Original Nikkah Milestone (18 Dec 2026), Nikkah Ceremony (12 Mar 2027), Wedding Celebration (Aug 2027), Forever Journey, final letter.
All countdowns update every second from real dates in Asia/Karachi and handle completed events.
