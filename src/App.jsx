import { useState, useEffect } from 'react'
import './App.css'

const LAUNCH_DATE = new Date('2025-08-01T00:00:00')

function useCountdown(target) {
  const calc = () => {
    const diff = target - new Date()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    }
  }
  const [time, setTime] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

const locations = [
  { img: '/gym.jpg',     label: 'Gym & Fitness' },
  { img: '/padel.jpg',   label: 'Padel Court'   },
  { img: '/rs.jpg',      label: 'Hospital'       },
  { img: '/sekolah.jpg', label: 'School'         },
]

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Hassle-Free',
    desc: 'Pick, pay, grab — no queues, no complications. Done in seconds.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
    title: 'Cashless',
    desc: 'QRIS, e-wallet, or debit card — all accepted, all secure.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Instant',
    desc: 'Your product drops in seconds. Buy, refuel, and get back to training.',
  },
]

const products = [
  { emoji: '💧', name: 'Mineral Water',   cat: 'Drinks', color: '#1B4FD8' },
  { emoji: '⚡', name: 'Isotonic Drink',  cat: 'Drinks', color: '#E8272A' },
  { emoji: '🥤', name: 'Protein Shake',   cat: 'Drinks', color: '#7C3AED' },
  { emoji: '☕', name: 'Cold Coffee',     cat: 'Drinks', color: '#92400E' },
  { emoji: '🍫', name: 'Protein Bar',     cat: 'Snacks', color: '#B45309' },
  { emoji: '🥜', name: 'Mixed Nuts',      cat: 'Snacks', color: '#15803D' },
  { emoji: '🌾', name: 'Granola Bar',     cat: 'Snacks', color: '#B45309' },
  { emoji: '🍪', name: 'Energy Biscuit',  cat: 'Snacks', color: '#C2410C' },
]

function CountBox({ value, label }) {
  return (
    <div className="flex flex-col items-center bg-white/[0.04] border border-white/[0.08] rounded-2xl px-5 py-4 min-w-[72px] max-[400px]:min-w-[60px] max-[400px]:px-3.5 max-[400px]:py-3 backdrop-blur-[10px]">
      <span className="text-[clamp(2rem,7vw,3.5rem)] font-black leading-none tabular-nums tracking-[-0.02em]">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[0.65rem] tracking-[0.15em] uppercase text-brand-grey mt-1">
        {label}
      </span>
    </div>
  )
}

export default function App() {
  const { days, hours, minutes, seconds } = useCountdown(LAUNCH_DATE)
  const [email, setEmail]       = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-brand-dark text-white font-sans">

      {/* Marquee strip */}
      <div className="bg-brand-red overflow-hidden py-2.5 whitespace-nowrap">
        <div className="inline-flex gap-0 animate-marquee">
          {Array(8).fill('TOKOTAK • RE-FRESH • VENDING • ').map((t, i) => (
            <span key={i} className="text-[12px] font-bold tracking-[0.15em] uppercase pr-8 text-white">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center px-5 pt-12 pb-8 gap-12 max-w-[1100px] mx-auto w-full">

        {/* Logo */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[2.5rem] font-black text-white leading-none">T</span>
            <div className="grid grid-cols-3 grid-rows-3 gap-[2px]">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-sm ${[0,2,4,6,8].includes(i) ? 'bg-brand-red' : 'bg-brand-blue'}`}
                />
              ))}
            </div>
          </div>
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-black tracking-[0.06em] leading-none bg-gradient-to-br from-white from-40% to-[#aab4ff] bg-clip-text text-transparent">
            TOKOKOTAK
          </h1>
          <p className="text-[0.9rem] tracking-[0.25em] uppercase text-brand-grey">
            Re-fresh. Everywhere.
          </p>
        </div>

        {/* Headline */}
        <div className="text-center flex flex-col gap-4 items-center">
          <h2 className="text-[clamp(2rem,7vw,4rem)] font-extrabold leading-[1.15]">
            Fuel the{' '}
            <span className="text-brand-red italic">Grind.</span>
            <br />
            Right Where You Train.
          </h2>
          <p className="text-brand-grey text-[clamp(0.9rem,2.5vw,1.1rem)] leading-[1.7] max-w-[600px]">
            Smart vending machines stocked with drinks, snacks, and energy —
            <br className="hidden sm:inline" />
            available 24/7 at your gym, court, and beyond.
          </p>
        </div>

        {/* Countdown */}
        {/* <div className="flex items-center gap-2">
          <CountBox value={days}    label="Days"    />
          <div className="text-[clamp(1.5rem,5vw,2.5rem)] font-black text-brand-red mb-6 leading-none">:</div>
          <CountBox value={hours}   label="Hours"   />
          <div className="text-[clamp(1.5rem,5vw,2.5rem)] font-black text-brand-red mb-6 leading-none">:</div>
          <CountBox value={minutes} label="Minutes" />
          <div className="text-[clamp(1.5rem,5vw,2.5rem)] font-black text-brand-red mb-6 leading-none">:</div>
          <CountBox value={seconds} label="Seconds" />
        </div> */}

        {/* Email signup */}
        {/* <div className="w-full max-w-[480px]">
          {submitted ? (
            <div className="flex items-center gap-3 bg-brand-blue/15 border border-brand-blue/40 rounded-xl px-5 py-4 text-[0.95rem] text-[#aab4ff]">
              <span className="w-7 h-7 bg-brand-blue rounded-full flex items-center justify-center font-bold text-white shrink-0">
                ✓
              </span>
              You're in! We'll notify you when we launch.
            </div>
          ) : (
            <form className="flex gap-2 w-full max-[400px]:flex-col" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="flex-1 bg-white/[0.06] border border-white/[0.08] rounded-xl px-4 py-3.5 text-white text-[0.95rem] outline-none transition-colors focus:border-brand-blue placeholder:text-brand-grey"
              />
              <button
                type="submit"
                className="bg-brand-red text-white rounded-xl px-6 py-3.5 text-[0.9rem] font-bold tracking-[0.04em] whitespace-nowrap transition-all hover:bg-[#c8191b] active:scale-[0.97] max-[400px]:w-full"
              >
                Notify Me
              </button>
            </form>
          )}
        </div> */}

        {/* Services */}
        <section className="w-full flex flex-col items-center gap-6">
          <p className="text-[0.75rem] tracking-[0.2em] uppercase text-brand-grey">
            Why TOKOTAK?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
            {services.map(s => (
              <div
                key={s.title}
                className="bg-white/[0.04] border border-white/[0.08] rounded-[20px] p-7 flex flex-col gap-3 transition-all hover:border-white/[0.18] hover:bg-white/[0.07]"
              >
                <div className="w-11 h-11 bg-brand-red/[0.12] rounded-xl flex items-center justify-center text-brand-red">
                  {s.icon}
                </div>
                <h3 className="text-lg font-extrabold tracking-[0.02em]">{s.title}</h3>
                <p className="text-[0.88rem] text-brand-grey leading-[1.65]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Products */}
        <section className="w-full flex flex-col items-center gap-6">
          <p className="text-[0.75rem] tracking-[0.2em] uppercase text-brand-grey">
            Available Products
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            {products.map(p => (
              <div
                key={p.name}
                className="bg-white/[0.04] border border-white/[0.08] rounded-2xl py-5 px-3 flex flex-col items-center gap-2 transition-all hover:border-white/[0.18] hover:-translate-y-1"
              >
                <div
                  className="w-[60px] h-[60px] rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${p.color}33` }}
                >
                  <span className="text-[1.75rem] leading-none">{p.emoji}</span>
                </div>
                <span className="text-[0.65rem] tracking-[0.15em] uppercase text-brand-grey">
                  {p.cat}
                </span>
                <span className="text-[0.82rem] font-bold text-center leading-[1.3]">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[0.8rem] text-brand-grey tracking-[0.05em]">
            and many more options available ✦
          </p>
        </section>

        {/* Locations */}
        <section className="w-full flex flex-col items-center gap-6">
          <p className="text-[0.75rem] tracking-[0.2em] uppercase text-brand-grey">Available At</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
            {locations.map(loc => (
              <div
                key={loc.label}
                className="relative rounded-2xl overflow-hidden aspect-[3/4] md:aspect-[2/3] border border-white/[0.08] group"
              >
                <img
                  src={loc.img}
                  alt={loc.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent flex items-end p-4">
                  <span className="text-[0.85rem] font-bold tracking-[0.05em] uppercase text-white">
                    {loc.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="w-full flex flex-col items-center gap-6">
          <p className="text-[0.75rem] tracking-[0.2em] uppercase text-brand-grey">Get in Touch</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-[640px]">
            {/* Email */}
            <a
              href="mailto:marketing@designcornerjkt.com"
              className="group bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 flex items-center gap-4 no-underline transition-all hover:border-white/[0.18] hover:bg-white/[0.07]"
            >
              <div className="w-11 h-11 bg-brand-blue/[0.12] rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[0.65rem] tracking-[0.15em] uppercase text-brand-grey">Email</span>
                <span className="text-[0.9rem] font-bold text-white group-hover:text-brand-blue transition-colors break-all">
                  marketing@designcornerjkt.com
                </span>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+6281280217432"
              className="group bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 flex items-center gap-4 no-underline transition-all hover:border-white/[0.18] hover:bg-white/[0.07]"
            >
              <div className="w-11 h-11 bg-brand-red/[0.12] rounded-xl flex items-center justify-center text-brand-red shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6 6l1.27-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 15.92z" />
                </svg>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[0.65rem] tracking-[0.15em] uppercase text-brand-grey">Phone / WhatsApp</span>
                <span className="text-[0.9rem] font-bold text-white group-hover:text-brand-red transition-colors">
                  +62 812-8021-7432
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full text-center py-6 border-t border-white/[0.08] flex flex-col gap-2 text-brand-grey text-[0.8rem]">
          <p>© 2025 TOKOTAK · All rights reserved</p>
          <div className="flex justify-center gap-3">
            <a href="mailto:hello@tokotak.id" className="text-brand-grey no-underline transition-colors hover:text-white">
              hello@tokotak.id
            </a>
            <span>·</span>
            <a href="https://instagram.com/tokotak.id" target="_blank" rel="noreferrer"
              className="text-brand-grey no-underline transition-colors hover:text-white">
              @tokotak.id
            </a>
          </div>
        </footer>

      </main>
    </div>
  )
}
