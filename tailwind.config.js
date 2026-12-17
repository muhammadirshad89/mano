/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        garnet: { 950: '#1f030e', 900: '#2e0516', 800: '#4a0a24', 700: '#6e0d33' },
        gold: { 200: '#fff2cf', 300: '#f6d9a0', 400: '#e9bf72', 500: '#d29a40' },
      },
      animation: {
        heartbeat: 'heartbeat 1.3s ease-in-out infinite',
        bob: 'bob 2.4s ease-in-out infinite',
        spinSlow: 'spinSlow 40s linear infinite',
        spinSlowRev: 'spinSlow 60s linear infinite reverse',
        drift: 'drift 18s ease-in-out infinite',
        shine: 'shine 3.6s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        glowPulse: 'glowPulse 3.2s ease-in-out infinite',
        ring: 'ring 2.6s ease-out infinite',
        floatUp: 'floatUp 18s linear infinite',
        petalFall: 'petalFall 14s linear infinite',
        introRise: 'introRise 4s ease-out infinite',
        clickRise: 'clickRise 2.2s ease-out forwards',
        burst: 'burst 1.7s ease-out forwards',
        wiggle: 'wiggle 2.4s ease-in-out infinite',
        hop: 'hop 1.6s ease-in-out infinite',
        sparkle: 'sparkle 2.2s ease-in-out infinite',
        gem: 'gem 2.6s ease-in-out infinite',
        starSpin: 'starSpin 6s linear infinite',
        pop: 'pop 1.6s ease-in-out infinite',
        party: 'party 2s ease-in-out infinite',
      },
      keyframes: {
        heartbeat: {
          '0%,100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.18)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.12)' },
          '70%': { transform: 'scale(1)' },
        },
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(8px)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(40px,-30px,0)' },
        },
        shine: {
          '0%': { transform: 'translateX(-130%) skewX(-20deg)' },
          '60%,100%': { transform: 'translateX(300%) skewX(-20deg)' },
        },
        twinkle: {
          '0%,100%': { opacity: '.15', transform: 'scale(.6)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        glowPulse: {
          '0%,100%': { opacity: '.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        ring: { '0%': { transform: 'scale(.8)', opacity: '.7' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
        floatUp: {
          '0%': { transform: 'translate3d(0,0,0) scale(.7) rotate(-8deg)', opacity: '0' },
          '12%': { opacity: 'var(--o,.5)' },
          '85%': { opacity: 'var(--o,.5)' },
          '100%': { transform: 'translate3d(var(--dx,30px),-115vh,0) scale(1.1) rotate(10deg)', opacity: '0' },
        },
        petalFall: {
          '0%': { transform: 'translate3d(0,-10vh,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '.9' },
          '90%': { opacity: '.9' },
          '100%': { transform: 'translate3d(var(--dx,60px),112vh,0) rotate(540deg)', opacity: '0' },
        },
        introRise: {
          '0%': { transform: 'translate3d(var(--x),var(--y),0) scale(.3)', opacity: '0' },
          '25%': { opacity: '.95' },
          '100%': {
            transform: 'translate3d(calc(var(--x) + var(--dx)),calc(var(--y) + var(--dy)),0) scale(1)',
            opacity: '0',
          },
        },
        burst: {
          '0%': { transform: 'translate3d(0,0,0) scale(0) rotate(0deg)', opacity: '1' },
          '55%': { transform: 'translate3d(var(--tx),var(--ty),0) scale(1.2) rotate(var(--r))', opacity: '1' },
          '100%': { transform: 'translate3d(calc(var(--tx) * 1.05),calc(var(--ty) - 90px),0) scale(.8) rotate(var(--r))', opacity: '0' },
        },
        wiggle: { '0%,100%': { transform: 'rotate(-8deg)' }, '50%': { transform: 'rotate(8deg)' } },
        hop: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        sparkle: { '0%,100%': { transform: 'scale(1) rotate(0deg)' }, '50%': { transform: 'scale(1.2) rotate(15deg)' } },
        gem: { '0%,100%': { transform: 'scale(1)', opacity: '.85' }, '50%': { transform: 'scale(1.12)', opacity: '1' } },
        starSpin: { to: { transform: 'rotate(360deg)' } },
        pop: {
          '0%,100%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.15)' },
          '50%': { transform: 'scale(1)' },
          '75%': { transform: 'scale(1.1)' },
        },
        party: {
          '0%,100%': { transform: 'rotate(-10deg) translateY(0)' },
          '50%': { transform: 'rotate(10deg) translateY(-4px)' },
        },
        clickRise: {
          '0%': { transform: 'translate3d(0,0,0) scale(.4)', opacity: '0' },
          '15%': { opacity: '1' },
          '100%': { transform: 'translate3d(var(--dx),-150px,0) scale(1.1)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
