// A soft, looping piano-box melody generated live with the Web Audio API.
// No audio file needed, and nothing plays until the visitor presses the music button.

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)

// I - V - vi - IV, 4 seconds per chord
const CHORDS = [
  { bass: 48, pad: [64, 67, 71], arp: [64, 67, 71, 76] },
  { bass: 43, pad: [62, 67, 71], arp: [62, 67, 71, 74] },
  { bass: 45, pad: [60, 64, 69], arp: [60, 64, 69, 72] },
  { bass: 41, pad: [60, 65, 69], arp: [60, 65, 69, 72] },
]
const PATTERN = [0, 1, 2, 3, 2, 1, 2, 1]
const CHORD_LEN = 4

let ctx = null
let master = null
let timer = null
let nextTime = 0
let index = 0

function tone(type, freq, start, dur, peak, attack, dest) {
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, start)
  g.gain.exponentialRampToValueAtTime(peak, start + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur)
  o.connect(g).connect(dest)
  o.start(start)
  o.stop(start + dur + 0.05)
}

function scheduleChord(c, t) {
  tone('sine', hz(c.bass), t, CHORD_LEN + 1, 0.09, 0.4, master)
  c.pad.forEach((n) => {
    tone('sine', hz(n), t, CHORD_LEN + 1.5, 0.03, 1.2, master)
    tone('triangle', hz(n) * 1.004, t, CHORD_LEN + 1.5, 0.012, 1.2, master)
  })
  PATTERN.forEach((p, i) => tone('triangle', hz(c.arp[p] + 12), t + i * 0.5, 2, 0.045, 0.015, master))
}

function build() {
  const AC = window.AudioContext || window.webkitAudioContext
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = 0
  const delay = ctx.createDelay(1)
  delay.delayTime.value = 0.42
  const fb = ctx.createGain()
  fb.gain.value = 0.38
  const tone2 = ctx.createBiquadFilter()
  tone2.type = 'lowpass'
  tone2.frequency.value = 2400
  master.connect(ctx.destination)
  master.connect(delay)
  delay.connect(tone2).connect(fb).connect(delay)
  tone2.connect(ctx.destination)
}

export const music = {
  playing: false,
  async start() {
    if (!ctx) build()
    await ctx.resume()
    this.playing = true
    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.4)
    nextTime = ctx.currentTime + 0.1
    clearInterval(timer)
    timer = setInterval(() => {
      while (nextTime < ctx.currentTime + 2) {
        scheduleChord(CHORDS[index % CHORDS.length], nextTime)
        nextTime += CHORD_LEN
        index++
      }
    }, 400)
  },
  stop() {
    if (!ctx) return
    this.playing = false
    clearInterval(timer)
    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.25)
    setTimeout(() => { if (!this.playing) ctx.suspend() }, 1500)
  },
}
