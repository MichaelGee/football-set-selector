import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { colorFor } from '../lib/sets'
import { ChunkyButton, Confetti } from './ui'

const ITEM_H = 150

// A fresh, random-looking reel every spin: only real set numbers, no
// back-to-back repeats, random length, and a "near miss" just before landing.
function buildReel(target, numSets) {
  const len = 22 + Math.floor(Math.random() * 14)
  const reel = []
  let prev = -1
  for (let i = 0; i < len; i++) {
    let n
    do { n = Math.floor(Math.random() * numSets) } while (numSets > 1 && n === prev)
    reel.push(n); prev = n
  }
  if (numSets > 1 && reel[len - 1] === target) {
    reel[len - 1] = (target + 1 + Math.floor(Math.random() * (numSets - 1))) % numSets
  }
  reel.push(target)
  return reel
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function RevealOverlay({ playerName, setIndex, numSets, onDone }) {
  const color = colorFor(setIndex)
  const [reduced] = useState(reducedMotion)
  const [reel]    = useState(() => buildReel(setIndex, numSets))
  const [dur]     = useState(() => 2.3 + Math.random() * 1.2)
  const [phase, setPhase] = useState(reduced ? 'revealed' : 'spinning')

  // Hold on the landed number briefly before the big reveal.
  const [landed, setLanded] = useState(false)
  useEffect(() => {
    if (!landed) return
    const t = setTimeout(() => setPhase('revealed'), 550)
    return () => clearTimeout(t)
  }, [landed])

  const finalY = -((reel.length - 1) * ITEM_H)

  return (
    <motion.div
      role="dialog" aria-modal="true" aria-label="Set reveal"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 overflow-hidden"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{
        backgroundColor: phase === 'revealed' ? color.bg : '#4FC3F7',
        backgroundImage: 'repeating-conic-gradient(from 0deg at 50% 45%, rgba(255,255,255,0.22) 0deg 12deg, transparent 12deg 24deg)',
        transition: 'background-color .4s',
      }}
    >
      {phase === 'revealed' && !reduced && <Confetti />}

      <div className="relative flex flex-col items-center gap-6 w-full max-w-xs">
        <AnimatePresence mode="wait">
          {phase === 'spinning' ? (
            <motion.div key="spinning" className="flex flex-col items-center gap-6 w-full"
              exit={{ scale: 1.15, opacity: 0, transition: { duration: 0.15 } }}>
              <p className="title-outline text-4xl text-white text-center">Spinning…</p>
              <p className="px-4 py-1 rounded-full sticker-sm bg-white font-display text-lg -rotate-2">{playerName}</p>

              <motion.div
                className="relative overflow-hidden rounded-5xl sticker-lg w-full bg-white"
                style={{ height: ITEM_H }}
                animate={landed ? { scale: [1, 1.08, 1], rotate: [0, -3, 3, 0] } : {}}
                transition={{ duration: 0.45 }}
                aria-hidden="true"
              >
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: finalY }}
                  transition={{ duration: dur, ease: [0.12, 0.7, 0.18, 1] }}
                  onAnimationComplete={() => setLanded(true)}
                >
                  {reel.map((n, i) => {
                    const c = colorFor(n)
                    return (
                      <div key={i} style={{ height: ITEM_H, background: c.bg }}
                        className="flex items-center justify-center gap-3 border-b-4 border-ink">
                        <span className="text-6xl">{c.emoji}</span>
                        <span className="title-outline text-7xl text-white tabular-nums">{n + 1}</span>
                      </div>
                    )
                  })}
                </motion.div>
                {/* pointer arrows */}
                <span className="absolute left-1 top-1/2 -translate-y-1/2 text-3xl">▶</span>
                <span className="absolute right-1 top-1/2 -translate-y-1/2 text-3xl">◀</span>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div key="revealed" className="flex flex-col items-center gap-6 w-full"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.p
                initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                className="title-outline text-4xl text-white text-center leading-tight"
              >
                Woohoo, {playerName}! 🎉
              </motion.p>

              <motion.div
                initial={{ scale: 0, rotate: -25 }}
                animate={{ scale: 1, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 260, damping: 11 }}
                className="w-full rounded-5xl sticker-lg bg-white flex flex-col items-center justify-center py-8 px-6"
              >
                <motion.span
                  className="text-8xl"
                  animate={{ y: [0, -14, 0] }}
                  transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                >{color.emoji}</motion.span>
                <span className="font-semibold text-lg mt-2 opacity-70">You're in</span>
                <span className="title-outline text-6xl text-center" style={{ color: color.bg }}>
                  Set {setIndex + 1}
                </span>
              </motion.div>

              <motion.div className="w-full" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 300, damping: 18 }}>
                <ChunkyButton onClick={onDone} color="#fff" className="w-full py-5 text-2xl">
                  Yay! Got it 👍
                </ChunkyButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
