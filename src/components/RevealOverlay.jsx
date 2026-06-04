import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SET_COLORS } from '../App'

const ITEM_H = 120

// Strip: enough numbers spinning before landing on the target
function buildStrip(setNum, totalSets) {
  const all = Array.from({ length: totalSets }, (_, i) => i + 1)
  const cycles = []
  for (let i = 0; i < 5; i++) cycles.push(...all)
  cycles.push(setNum) // land here
  return cycles
}

export default function RevealOverlay({ setIndex, onDone }) {
  const color  = SET_COLORS[setIndex % SET_COLORS.length]
  const setNum = setIndex + 1

  const [phase, setPhase] = useState('spinning') // 'spinning' | 'revealed'

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (prefersReduced) { setPhase('revealed'); return }
    const t = setTimeout(() => setPhase('revealed'), 2200)
    return () => clearTimeout(t)
  }, [prefersReduced])

  // We'll dynamically build strip based on totalSets (up to 6 for now)
  const totalSets = 6 // max colors
  const items = buildStrip(setNum, Math.min(totalSets, 9))
  const finalY = -((items.length - 1) * ITEM_H)

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Set reveal"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      style={{ background: 'rgba(0,0,0,0.97)', backdropFilter: 'blur(20px)' }}
    >
      {/* Color bloom after reveal */}
      <AnimatePresence>
        {phase === 'revealed' && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9 }}
            style={{
              background: `radial-gradient(ellipse 90% 70% at 50% 45%, ${color.glow} 0%, transparent 68%)`,
            }}
          />
        )}
      </AnimatePresence>

      <div className="relative flex flex-col items-center gap-8 w-full max-w-xs">

        <AnimatePresence mode="wait">
          {phase === 'spinning' ? (

            /* ── Spinning drum ── */
            <motion.div
              key="spinning"
              className="flex flex-col items-center gap-6 w-full"
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            >
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-base font-medium"
                style={{ color: '#8E8E93' }}
              >
                Picking your set…
              </motion.p>

              {/* Single large spinning drum */}
              {!prefersReduced && (
                <div
                  className="relative overflow-hidden rounded-4xl w-full"
                  style={{
                    height: ITEM_H,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1.5px solid rgba(255,255,255,0.1)',
                  }}
                  aria-hidden="true"
                >
                  {/* top + bottom gradient masks */}
                  <div
                    className="absolute inset-0 z-10 pointer-events-none"
                    style={{
                      background: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 35%, transparent 65%, rgba(0,0,0,0.9) 100%)',
                    }}
                  />
                  {/* Center highlight line */}
                  <div
                    className="absolute inset-x-0 z-20 pointer-events-none"
                    style={{
                      top: '50%',
                      transform: 'translateY(-50%)',
                      height: ITEM_H,
                      border: `1.5px solid ${color.bg}44`,
                      borderRadius: 16,
                    }}
                  />

                  <motion.div
                    initial={{ y: 0 }}
                    animate={{ y: finalY }}
                    transition={{ duration: 2.0, ease: [0.05, 0.6, 0.1, 1.0] }}
                  >
                    {items.map((n, i) => {
                      const c = SET_COLORS[(n - 1) % SET_COLORS.length]
                      return (
                        <div
                          key={i}
                          style={{ height: ITEM_H }}
                          className="flex items-center justify-center"
                        >
                          <span
                            className="text-6xl font-black tabular-nums select-none"
                            style={{ color: c.bg }}
                          >
                            {n}
                          </span>
                        </div>
                      )
                    })}
                  </motion.div>
                </div>
              )}
            </motion.div>

          ) : (

            /* ── Revealed ── */
            <motion.div
              key="revealed"
              className="flex flex-col items-center gap-6 w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-base font-medium"
                style={{ color: '#8E8E93' }}
              >
                You're in…
              </motion.p>

              {/* Big set card */}
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.05 }}
                className="w-full rounded-4xl flex flex-col items-center justify-center py-14 px-6"
                style={{
                  background: `linear-gradient(145deg, ${color.bg} 0%, ${color.bg}cc 100%)`,
                  boxShadow: `0 0 80px 0 ${color.glow}, 0 24px 60px rgba(0,0,0,0.5)`,
                }}
              >
                <span
                  className="text-9xl font-black tabular-nums leading-none"
                  style={{ color: color.text }}
                >
                  {setNum}
                </span>
                <span
                  className="text-sm font-bold uppercase tracking-[0.2em] mt-4 opacity-60"
                  style={{ color: color.text }}
                >
                  {color.name} Set
                </span>
              </motion.div>

              {/* Got it */}
              <motion.button
                type="button"
                onClick={onDone}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 24 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 rounded-2xl text-base font-bold"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                Got it! 🎉
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
