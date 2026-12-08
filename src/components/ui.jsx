import { useState } from 'react'
import { motion } from 'framer-motion'
import { SET_COLORS } from '../lib/sets'

const BOUNCE = { type: 'spring', stiffness: 500, damping: 15 }

/** Big chunky cartoon button. */
export function ChunkyButton({ children, color = '#5BD16B', className = '', ...props }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03, rotate: -1 }}
      transition={BOUNCE}
      className={`sticker press rounded-3xl font-display text-ink disabled:opacity-40 disabled:grayscale ${className}`}
      style={{ background: color }}
      {...props}
    >
      {children}
    </motion.button>
  )
}

/** − value + stepper. */
export function Stepper({ value, onChange, min, max, label, color = '#FFD23F' }) {
  const btn = 'w-11 h-11 rounded-2xl sticker-sm press flex items-center justify-center text-2xl font-bold text-ink select-none disabled:opacity-30'
  return (
    <div className="flex items-center gap-2">
      <motion.button
        type="button" aria-label={`Decrease ${label}`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min} whileTap={{ scale: 0.85, rotate: -8 }}
        className={btn} style={{ background: '#fff' }}
      >−</motion.button>
      <motion.span
        key={value}
        initial={{ scale: 1.5, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={BOUNCE}
        className="w-12 h-12 rounded-full sticker-sm flex items-center justify-center font-display text-2xl tabular-nums select-none"
        style={{ background: color }}
      >{value}</motion.span>
      <motion.button
        type="button" aria-label={`Increase ${label}`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max} whileTap={{ scale: 0.85, rotate: 8 }}
        className={btn} style={{ background: '#fff' }}
      >+</motion.button>
    </div>
  )
}

/** Floating doodles behind every screen. */
const DOODLES = [
  { e: '⚽', x: '90%', y: '44%', s: 34, r: -12, d: 0 },
  { e: '⭐', x: '84%', y: '6%',  s: 30, r: 15,  d: 0.6 },
  { e: '☁️', x: '70%', y: '30%', s: 40, r: 0,   d: 1.2 },
  { e: '🌈', x: '4%',  y: '52%', s: 34, r: -8,  d: 0.3 },
  { e: '🎈', x: '88%', y: '62%', s: 32, r: 10,  d: 0.9 },
  { e: '✨', x: '14%', y: '84%', s: 28, r: 0,   d: 1.5 },
  { e: '🥅', x: '80%', y: '88%', s: 32, r: 6,   d: 0.4 },
]
export function Doodles() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {DOODLES.map((d, i) => (
        <span
          key={i}
          className="bob absolute opacity-40"
          style={{ left: d.x, top: d.y, fontSize: d.s, '--r': `${d.r}deg`, animationDelay: `${d.d}s` }}
        >{d.e}</span>
      ))}
    </div>
  )
}

/** Confetti burst (visual only). */
function makePieces(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    drift: (Math.random() - 0.5) * 160,
    rot: Math.random() * 720 - 360,
    delay: Math.random() * 0.35,
    dur: 1.8 + Math.random() * 1.4,
    w: 8 + Math.random() * 8,
    round: Math.random() > 0.6,
    color: SET_COLORS[i % SET_COLORS.length].bg,
  }))
}

export function Confetti({ count = 70 }) {
  const [pieces] = useState(() => makePieces(count))
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[60]" aria-hidden="true">
      {pieces.map(p => (
        <motion.span
          key={p.id}
          className="absolute top-0"
          style={{
            left: `${p.x}%`, width: p.w, height: p.round ? p.w : p.w * 1.6,
            background: p.color, borderRadius: p.round ? '50%' : 3,
            border: '2px solid #2B2350',
          }}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '105vh', x: p.drift, rotate: p.rot, opacity: [1, 1, 0.9] }}
          transition={{ duration: p.dur, delay: p.delay, ease: [0.2, 0.6, 0.4, 1] }}
        />
      ))}
    </div>
  )
}

/** Small rounded mascot badge for a set. */
export function SetBadge({ color, num, size = 44 }) {
  return (
    <div
      className="relative rounded-2xl sticker-sm flex items-center justify-center shrink-0"
      style={{ background: color.bg, width: size, height: size, fontSize: size * 0.55 }}
    >
      <span aria-hidden="true">{color.emoji}</span>
      <span
        className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full sticker-sm bg-white font-display text-xs flex items-center justify-center"
      >{num}</span>
    </div>
  )
}
