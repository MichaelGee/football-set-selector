import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, Dice5 } from 'lucide-react'

export default function PlayerTurnScreen({ session, picks, onPick, onCancel }) {
  const [name, setName]   = useState('')
  const [error, setError] = useState('')
  const inputRef          = useRef(null)

  const totalSlots = session.numSets * session.playersPerSet
  const remaining  = totalSlots - picks.length

  function handlePick() {
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Please enter your name')
      inputRef.current?.focus()
      return
    }
    const existing = picks.find(p => p.playerName.toLowerCase() === trimmed.toLowerCase())
    if (existing) {
      setError(`${trimmed} is already in Set ${existing.setIndex + 1}`)
      return
    }
    setError('')
    onPick(trimmed)
  }

  return (
    <main className="flex flex-col flex-1">

      {/* Back button for organiser */}
      <div className="px-4 pt-4 shrink-0">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-1 text-sm font-medium"
          style={{ color: '#8E8E93' }}
        >
          <ChevronLeft size={16} /> Back
        </button>
      </div>

      {/* Centered content */}
      <div className="flex flex-col flex-1 items-center justify-center px-5 pb-10">
        <div className="w-full max-w-sm flex flex-col gap-5">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <p className="text-sm font-medium mb-1" style={{ color: '#8E8E93' }}>
              Football Session
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">Your Turn!</h1>
            <p className="text-base mt-1.5" style={{ color: '#8E8E93' }}>
              Enter your name and pick a set
            </p>
          </motion.div>

          {/* Name input */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.3 }}
            className="flex flex-col gap-2"
          >
            <div
              className="rounded-3xl overflow-hidden"
              style={{ background: '#1C1C1E', border: error ? '1.5px solid #FF453A' : '1.5px solid transparent' }}
            >
              <div className="px-5 pt-4 pb-1">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#8E8E93' }}>
                  Your Name
                </p>
              </div>
              <input
                ref={inputRef}
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && handlePick()}
                placeholder="Enter your name…"
                maxLength={30}
                autoFocus
                className="w-full px-5 py-3 bg-transparent text-white text-xl placeholder-white/20 focus:outline-none"
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm px-1"
                style={{ color: '#FF453A' }}
              >
                {error}
              </motion.p>
            )}
          </motion.div>

          {/* Pick button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.3 }}
          >
            <motion.button
              type="button"
              onClick={handlePick}
              disabled={remaining <= 0}
              whileTap={{ scale: 0.97 }}
              className="w-full py-6 rounded-3xl text-xl font-bold flex items-center justify-center gap-3 disabled:opacity-30"
              style={{ background: '#30D158', color: '#000000' }}
            >
              <Dice5 size={24} />
              Pick My Set
            </motion.button>
          </motion.div>

          {/* Remaining count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center text-sm"
            style={{ color: '#8E8E93' }}
          >
            {remaining} slot{remaining !== 1 ? 's' : ''} remaining
          </motion.p>
        </div>
      </div>
    </main>
  )
}
