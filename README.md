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
| `LOVE_START` | The live "Every Second With You" timer             |
| `NIKKAH`     | The 18 Dec 2026 "original Nikkah milestone" section |
| `NIKKAH_CEREMONY` | The actual Nikkah ceremony (12 March 2027)    |
| `WEDDING_MONTH`   | Start of the wedding month (1 August 2027). The exact wedding day is not final, so none is shown |
| `ENGAGEMENT` | Engagement date used by the Forever Journey timeline |
| `TIMEZONE`   | Time zone used for calendar maths (default Karachi)|

Both dates are ISO strings with an explicit offset (e.g. `2026-12-18T00:00:00+05:00`),
so every visitor sees the same instant, wherever they are. Change the time part of
`NIKKAH` if the ceremony happens at a specific hour.

## How the timers work

* Love timer: real calendar difference (years, months, days, hours, minutes, seconds),
  borrowing from the actual previous month, so leap years and 28/30/31-day months are exact.
* Nikkah countdown: counts down to `NIKKAH`. During the Nikkah day it shows
  "Today, Forever Begins! ❤️". After that day it shows a celebration message instead of a negative countdown.

## Project structure

```
src/
  config.js            dates, time zone
  App.jsx              page composition + intro/reveal flow
  lib/time.js          date maths
  lib/music.js         generated background music (Web Audio, no audio file)
  hooks/useNow.js      one-second clock
  components/          Intro, Hero, LoveTimer, Memories, Nikkah, Surprise, SendLove, ...
```

## Notes

* Music starts only when the visitor presses the music button (browsers require a tap anyway).
* Animations respect the "reduce motion" system setting.
* Deploy anywhere static: `npm run build`, then upload `dist/` (Vercel, Netlify, GitHub Pages).

## Sections (in order)

Hero, Love Timer, Memories (chronological), Original Nikkah Milestone (18 Dec 2026), Nikkah Ceremony (12 Mar 2027), Wedding Celebration (Aug 2027), Forever Journey, final letter.
All countdowns update every second from real dates in Asia/Karachi and handle completed events.
