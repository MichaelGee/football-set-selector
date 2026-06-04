import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, RotateCcw, Plus, Check, X } from 'lucide-react'
import { SET_COLORS } from '../App'

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  show:   (i) => ({
    opacity: 1, y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 26, delay: i * 0.06 },
  }),
}

function SetCard({ set, allPicks, onManualAdd }) {
  const [adding, setAdding] = useState(false)
  const [name, setName]     = useState('')
  const [error, setError]   = useState('')
  const inputRef            = useRef(null)
  const isFull              = set.players.length >= set.cap

  function startAdding() {
    setAdding(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function commit() {
    const trimmed = name.trim()
    if (!trimmed) return
    const existing = allPicks.find(p => p.playerName.toLowerCase() === trimmed.toLowerCase())
    if (existing) {
      setError(`Already in Set ${existing.setIndex + 1}`)
      return
    }
    setError('')
    onManualAdd(trimmed, set.index)
    setName('')
  }

  function handleKey(e) {
    if (e.key === 'Enter') commit()
    if (e.key === 'Escape') { setAdding(false); setName(''); setError('') }
  }

  return (
    <motion.div
      className="rounded-3xl overflow-hidden"
      style={{ background: '#1C1C1E', border: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Set header */}
      <div
        className="flex items-center justify-between px-4 py-3.5"
        style={{ background: `${set.color.bg}12`, borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0"
            style={{ background: set.color.bg, color: set.color.text }}
          >
            {set.displayNum}
          </div>
          <div>
            <span className="text-base font-semibold text-white">
              {set.label ?? `Set ${set.displayNum}`}
            </span>
            {set.isOverflow && (
              <span
                className="ml-2 text-xs font-medium px-1.5 py-0.5 rounded-full"
                style={{ background: 'rgba(255,69,58,0.15)', color: '#FF453A' }}
              >
                Manual
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Users size={12} style={{ color: '#8E8E93' }} />
          <span
            className="text-sm font-semibold tabular-nums"
            style={{ color: isFull ? '#30D158' : '#8E8E93' }}
          >
            {set.players.length}/{set.cap}
          </span>
        </div>
      </div>

      {/* Players + manual add area */}
      <div className="px-4 py-3">
        {/* Player chips */}
        {set.players.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            <AnimatePresence>
              {set.players.map((name, j) => (
                <motion.span
                  key={name + j}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                  className="px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{ background: `${set.color.bg}18`, color: set.color.bg }}
                >
                  {name}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        )}

        {set.players.length === 0 && !set.isOverflow && (
          <p className="text-sm italic mb-2" style={{ color: 'rgba(255,255,255,0.2)' }}>
            No players yet
          </p>
        )}

        {/* Manual add UI — only for overflow sets */}
        {set.isOverflow && !isFull && (
          <AnimatePresence mode="wait">
            {adding ? (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex gap-2"
              >
                <div className="flex-1 flex flex-col gap-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={name}
                    onChange={e => { setName(e.target.value); setError('') }}
                    onKeyDown={handleKey}
                    placeholder="Player name…"
                    maxLength={30}
                    className="w-full px-3 py-2.5 rounded-xl text-sm text-white bg-transparent focus:outline-none"
                    style={{
                      background: 'rgba(255,255,255,0.07)',
                      border: `1px solid ${error ? '#FF453A' : 'rgba(255,255,255,0.12)'}`,
                    }}
                  />
                  {error && (
                    <p className="text-xs px-1" style={{ color: '#FF453A' }}>{error}</p>
                  )}
                </div>
                <motion.button
                  type="button"
                  onClick={commit}
                  whileTap={{ scale: 0.92 }}
                  disabled={!name.trim()}
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 disabled:opacity-30"
                  style={{ background: set.color.bg }}
                >
                  <Check size={16} style={{ color: set.color.text }} />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => { setAdding(false); setName(''); setError('') }}
                  whileTap={{ scale: 0.92 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(255,255,255,0.07)' }}
                >
                  <X size={16} style={{ color: '#8E8E93' }} />
                </motion.button>
              </motion.div>
            ) : (
              <motion.button
                key="add-btn"
                type="button"
                onClick={startAdding}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-sm font-medium py-1"
                style={{ color: set.color.bg }}
              >
                <Plus size={14} /> Add player
              </motion.button>
            )}
          </AnimatePresence>
        )}

        {set.isOverflow && isFull && set.players.length === 0 && (
          <p className="text-sm italic" style={{ color: 'rgba(255,255,255,0.2)' }}>
            No players yet
          </p>
        )}
      </div>
    </motion.div>
  )
}

export default function HubScreen({ session, picks, onNextPlayer, onAddSet, onManualAdd, onReset }) {
  const totalRegularSlots = session.numSets * session.playersPerSet
  const regularFilled     = picks.filter(p => p.setIndex < session.numSets).length
  const remaining         = totalRegularSlots - regularFilled
  const progress          = totalRegularSlots > 0 ? regularFilled / totalRegularSlots : 0

  // Regular sets
  const regularSets = Array.from({ length: session.numSets }, (_, i) => ({
    index: i,
    displayNum: i + 1,
    isOverflow: false,
    cap: session.playersPerSet,
    label: null,
    players: picks.filter(p => p.setIndex === i).map(p => p.playerName),
    color: SET_COLORS[i % SET_COLORS.length],
  }))

  // Overflow / late arrival sets
  const overflowSets = (session.overflowSets || []).map((os, j) => ({
    index: os.setIndex,
    displayNum: session.numSets + j + 1,
    isOverflow: true,
    cap: os.maxPlayers,
    label: os.label,
    players: picks.filter(p => p.setIndex === os.setIndex).map(p => p.playerName),
    color: SET_COLORS[(session.numSets + j) % SET_COLORS.length],
  }))

  const allSets = [...regularSets, ...overflowSets]

  return (
    <main className="flex flex-col h-full overflow-hidden">

      {/* ── Header ── */}
      <div
        className="px-5 pt-5 pb-4 shrink-0"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-white leading-tight">
              Football Session
            </h1>
            <p className="text-sm mt-0.5" style={{ color: '#8E8E93' }}>
              {session.numSets} sets · {session.playersPerSet} players each
            </p>
          </div>
          <button
            onClick={onReset}
            aria-label="New session"
            className="p-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          >
            <RotateCcw size={16} style={{ color: '#8E8E93' }} />
          </button>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium" style={{ color: '#8E8E93' }}>
              {regularFilled} of {totalRegularSlots} players assigned
            </span>
            <motion.span
              key={remaining}
              initial={{ scale: 1.3, color: '#30D158' }}
              animate={{ scale: 1, color: '#8E8E93' }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="text-xs font-medium tabular-nums"
            >
              {remaining} left
            </motion.span>
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: '#30D158' }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* ── Scrollable set list ── */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <motion.div className="flex flex-col gap-3" initial="hidden" animate="show">
          {allSets.map((set, i) => (
            <motion.div key={set.index} custom={i} variants={cardVariants}>
              <SetCard set={set} allPicks={picks} onManualAdd={onManualAdd} />
            </motion.div>
          ))}

          {/* Add extra set button */}
          <motion.button
            type="button"
            onClick={onAddSet}
            whileTap={{ scale: 0.97 }}
            className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium mb-4"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1.5px dashed rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.35)',
            }}
          >
            <Plus size={14} /> Add Late Arrivals Set
          </motion.button>
        </motion.div>
      </div>

      {/* ── Bottom CTA ── */}
      <div
        className="px-4 py-4 shrink-0"
        style={{ borderTop: '1px solid rgba(255,255,255,0.07)', background: '#0A0A0A' }}
      >
        <motion.button
          type="button"
          onClick={onNextPlayer}
          disabled={remaining <= 0}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2 disabled:opacity-30"
          style={{ background: '#30D158', color: '#000000' }}
        >
          🎲 Hand to Next Player
        </motion.button>
      </div>
    </main>
  )
}
