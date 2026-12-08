import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, RotateCcw } from 'lucide-react'
import { buildSets } from '../lib/sets'
import { ChunkyButton, Confetti, SetBadge } from './ui'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.3 } } }
const cardItem = {
  hidden: { opacity: 0, y: 40, scale: 0.8 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 380, damping: 16 } },
}

export default function SessionComplete({ session, picks, onAddSet, onNewSession }) {
  const allSets = buildSets(session, picks)
  const [party] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  return (
    <main className="flex flex-col flex-1 overflow-hidden h-full">
      {party && <Confetti count={90} />}
      <div className="px-5 pt-6 pb-4 shrink-0 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 9 }}
          className="text-7xl inline-block" style={{ filter: 'drop-shadow(4px 4px 0 #2B2350)' }}
        >🏆</motion.div>
        <motion.h1
          initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.15 }}
          className="title-outline text-5xl text-sunny mt-1"
        >Sets Ready!</motion.h1>
        <p className="mt-1 font-semibold opacity-70">Everyone's got a set. Let's goooo! ⚽</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-2">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-5 lg:grid lg:grid-cols-2">
          {allSets.map((set, i) => (
            <motion.div key={set.index} variants={cardItem}
              className="rounded-4xl sticker overflow-hidden"
              style={{ background: set.color.soft, rotate: i % 2 ? 1 : -1 }}>
              <div className="flex items-center justify-between px-4 py-3" style={{ background: set.color.bg, borderBottom: '3px solid #2B2350' }}>
                <div className="flex items-center gap-3">
                  <SetBadge color={{ ...set.color, bg: '#fff' }} num={set.displayNum} size={40} />
                  <span className="font-display text-xl">{set.label ?? `Set ${set.displayNum}`}</span>
                </div>
                <span className="px-3 py-1 rounded-full sticker-sm bg-white font-display tabular-nums">
                  {set.players.length}/{set.cap}
                </span>
              </div>
              <div className="px-4 py-3 flex flex-wrap gap-2">
                {set.players.length > 0
                  ? set.players.map((name, j) => (
                      <span key={j} className="px-3 py-1 rounded-full sticker-sm bg-white font-semibold"
                        style={{ rotate: `${j % 2 ? 2 : -2}deg` }}>{name}</span>
                    ))
                  : <span className="font-semibold opacity-50">Nobody yet 🦗</span>}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex flex-col gap-4 mt-6 pb-8">
          <motion.button type="button" onClick={onAddSet} whileTap={{ scale: 0.96 }}
            className="w-full py-4 rounded-4xl flex items-center justify-center gap-2 font-display text-lg bg-white/60"
            style={{ border: '3px dashed #2B2350' }}>
            <Plus size={20} strokeWidth={3} /> Late arrivals? Add a set
          </motion.button>
          <ChunkyButton onClick={onNewSession} color="#FF6FB5" className="w-full py-4 text-xl flex items-center justify-center gap-2">
            <RotateCcw size={20} strokeWidth={3} /> Play Again!
          </ChunkyButton>
        </div>
      </div>
    </main>
  )
}
