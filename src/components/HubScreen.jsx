import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Plus, Check, X } from 'lucide-react'
import { buildSets } from '../lib/sets'
import { ChunkyButton, SetBadge } from './ui'

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  show: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { type: 'spring', stiffness: 380, damping: 18, delay: i * 0.06 },
  }),
}

function SetCard({ set, allPicks, onManualAdd, tilt }) {
  const [adding, setAdding] = useState(false)
  const [name, setName]     = useState('')
  const [error, setError]   = useState('')
  const inputRef            = useRef(null)
  const isFull              = set.players.length >= set.cap
  const emptySlots          = Math.max(0, set.cap - set.players.length)

  function startAdding() {
    setAdding(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function cancel() { setAdding(false); setName(''); setError('') }

  function commit() {
    const trimmed = name.trim()
    if (!trimmed) return
    const existing = allPicks.find(p => p.playerName.toLowerCase() === trimmed.toLowerCase())
    if (existing) { setError(`Already in Set ${existing.setIndex + 1}!`); return }
    setError('')
    onManualAdd(trimmed, set.index)
    setName('')
  }

  return (
    <div
      className="rounded-4xl sticker overflow-hidden"
      style={{ background: set.color.soft, transform: `rotate(${tilt}deg)` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3" style={{ background: set.color.bg, borderBottom: '3px solid #2B2350' }}>
        <div className="flex items-center gap-3">
          <SetBadge color={{ ...set.color, bg: '#fff' }} num={set.displayNum} size={40} />
          <div className="leading-tight">
            <p className="font-display text-xl">{set.label ?? `Set ${set.displayNum}`}</p>
            {set.isOverflow && <p className="text-xs font-bold uppercase tracking-wide">✋ Add by hand</p>}
          </div>
        </div>
        <motion.span
          key={set.players.length}
          initial={{ scale: 1.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 12 }}
          className="px-3 py-1 rounded-full sticker-sm bg-white font-display text-base tabular-nums"
        >
          {isFull ? '⭐ FULL' : `${set.players.length}/${set.cap}`}
        </motion.span>
      </div>

      {/* Players */}
      <div className="px-4 py-3">
        <div className="flex flex-wrap gap-2">
          <AnimatePresence>
            {set.players.map((name, j) => (
              <motion.span
                key={name + j}
                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: j % 2 ? 2 : -2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 14 }}
                className="px-3 py-1 rounded-full sticker-sm bg-white text-base font-semibold"
              >{name}</motion.span>
            ))}
          </AnimatePresence>
          {/* Empty slot dots (regular sets only) */}
          {!set.isOverflow && Array.from({ length: Math.min(emptySlots, 12) }, (_, k) => (
            <span key={`e${k}`} className="w-8 h-8 rounded-full border-[2.5px] border-dashed border-ink/30" aria-hidden="true" />
          ))}
        </div>

        {set.isOverflow && !isFull && (
          <div className="mt-3">
            <AnimatePresence mode="wait">
              {adding ? (
                <motion.div key="input" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-2">
                  <div className="flex-1 flex flex-col gap-1">
                    <input
                      ref={inputRef} type="text" value={name} maxLength={30}
                      onChange={e => { setName(e.target.value); setError('') }}
                      onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') cancel() }}
                      placeholder="Player name…"
                      className="w-full px-3 py-2.5 rounded-2xl sticker-sm bg-white text-base font-semibold placeholder:text-ink/30"
                      style={error ? { borderColor: '#FF5A6E' } : undefined}
                    />
                    {error && <p className="text-sm font-bold px-1 text-[#E0334A]">{error}</p>}
                  </div>
                  <motion.button type="button" onClick={commit} whileTap={{ scale: 0.85 }} disabled={!name.trim()} aria-label="Add"
                    className="w-11 h-11 rounded-2xl sticker-sm press flex items-center justify-center shrink-0 disabled:opacity-30"
                    style={{ background: set.color.bg }}>
                    <Check size={20} strokeWidth={3} />
                  </motion.button>
                  <motion.button type="button" onClick={cancel} whileTap={{ scale: 0.85 }} aria-label="Cancel"
                    className="w-11 h-11 rounded-2xl sticker-sm press flex items-center justify-center shrink-0 bg-white">
                    <X size={20} strokeWidth={3} />
                  </motion.button>
                </motion.div>
              ) : (
                <motion.button key="add-btn" type="button" onClick={startAdding} whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full sticker-sm press bg-white font-semibold">
                  <Plus size={16} strokeWidth={3} /> Add player
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}

export default function HubScreen({ session, picks, onNextPlayer, onAddSet, onManualAdd, onReset }) {
  const totalRegularSlots = session.numSets * session.playersPerSet
  const regularFilled     = picks.filter(p => p.setIndex < session.numSets).length
  const remaining         = totalRegularSlots - regularFilled
  const progress          = totalRegularSlots > 0 ? regularFilled / totalRegularSlots : 0
  const allSets           = buildSets(session, picks)

  return (
    <main className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 shrink-0">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="title-outline text-4xl text-sunny leading-none">Match Day!</h1>
            <p className="mt-1.5 font-semibold opacity-70">
              {session.numSets} sets · {session.playersPerSet} players each
            </p>
          </div>
          <motion.button
            onClick={onReset} aria-label="New session" title="New session"
            whileTap={{ rotate: -360, scale: 0.9 }} transition={{ duration: 0.5 }}
            className="w-11 h-11 rounded-2xl sticker-sm press bg-white flex items-center justify-center"
          >
            <RotateCcw size={20} strokeWidth={3} />
          </motion.button>
        </div>

        {/* Progress: ball rolling along the pitch */}
        <div className="flex items-center justify-between mb-1.5 font-semibold text-sm">
          <span>{regularFilled} of {totalRegularSlots} picked</span>
          <motion.span key={remaining} initial={{ scale: 1.6 }} animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 12 }} className="font-display text-base">
            {remaining} to go!
          </motion.span>
        </div>
        <div className="relative w-full h-6 rounded-full sticker-sm overflow-visible" style={{ background: '#fff' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'repeating-linear-gradient(90deg,#5BD16B 0 14px,#4CC35C 14px 28px)' }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          />
          <motion.span
            className="absolute top-1/2 text-2xl leading-none"
            style={{ translateY: '-50%', translateX: '-50%' }}
            animate={{ left: `${Math.max(4, Math.min(96, progress * 100))}%`, rotate: progress * 720 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            aria-hidden="true"
          >⚽</motion.span>
        </div>
      </div>

      {/* Sets */}
      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-4">
        <motion.div className="flex flex-col gap-5" initial="hidden" animate="show">
          {allSets.map((set, i) => (
            <motion.div key={set.index} custom={i} variants={cardVariants}>
              <SetCard set={set} allPicks={picks} onManualAdd={onManualAdd} tilt={i % 2 ? 0.8 : -0.8} />
            </motion.div>
          ))}

          <motion.button
            type="button" onClick={onAddSet} whileTap={{ scale: 0.96 }}
            className="w-full py-4 rounded-4xl flex items-center justify-center gap-2 font-display text-lg mb-2 bg-white/60"
            style={{ border: '3px dashed #2B2350' }}
          >
            <Plus size={20} strokeWidth={3} /> Late arrivals? Add a set
          </motion.button>
        </motion.div>
      </div>

      {/* CTA */}
      <div className="px-5 pt-3 pb-5 shrink-0">
        <ChunkyButton onClick={onNextPlayer} disabled={remaining <= 0} className="w-full py-5 text-2xl flex items-center justify-center gap-3">
          <span className="wiggle inline-block">🎲</span> {regularFilled === 0 ? 'First Player!' : 'Next Player!'}
        </ChunkyButton>
      </div>
    </main>
  )
}
