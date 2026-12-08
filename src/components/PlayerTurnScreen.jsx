import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { ChunkyButton } from './ui'

export default function PlayerTurnScreen({ session, picks, onPick, onCancel }) {
  const [name, setName]   = useState('')
  const [error, setError] = useState('')
  const [shake, setShake] = useState(0)
  const inputRef          = useRef(null)

  // Only regular (randomly-picked) slots count — late-arrival players are separate.
  const totalSlots = session.numSets * session.playersPerSet
  const remaining  = totalSlots - picks.filter(p => p.setIndex < session.numSets).length

  function fail(msg) { setError(msg); setShake(s => s + 1); inputRef.current?.focus() }

  function handlePick() {
    const trimmed = name.trim()
    if (!trimmed) return fail('Oops! Type your name first 👀')
    const existing = picks.find(p => p.playerName.toLowerCase() === trimmed.toLowerCase())
    if (existing) return fail(`${trimmed} is already in Set ${existing.setIndex + 1}!`)
    setError('')
    onPick(trimmed)
  }

  return (
    <main className="flex flex-col flex-1">
      <div className="px-5 pt-5 shrink-0">
        <motion.button
          type="button" onClick={onCancel} whileTap={{ scale: 0.9 }}
          className="flex items-center gap-1 pl-2 pr-4 py-2 rounded-full sticker-sm press bg-white font-semibold"
        >
          <ChevronLeft size={18} strokeWidth={3} /> Back
        </motion.button>
      </div>

      <div className="flex flex-col flex-1 items-center justify-center px-5 pb-10">
        <div className="w-full max-w-sm flex flex-col gap-6">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 10 }}
              className="text-7xl mb-2 inline-block wiggle" style={{ filter: 'drop-shadow(3px 3px 0 #2B2350)' }}
            >🙋</motion.div>
            <motion.h1
              initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.1 }}
              className="title-outline text-5xl text-bubble"
            >Your Turn!</motion.h1>
            <p className="mt-2 text-lg font-semibold opacity-70">Who's playing? Type your name 👇</p>
          </div>

          <motion.div key={shake} animate={shake ? { x: [0, -12, 12, -8, 8, 0] } : {}} transition={{ duration: 0.4 }}>
            <input
              ref={inputRef} type="text" value={name} maxLength={30} autoFocus
              onChange={e => { setName(e.target.value); setError('') }}
              onKeyDown={e => e.key === 'Enter' && handlePick()}
              placeholder="My name is…"
              aria-label="Your name"
              className="w-full px-5 py-4 rounded-3xl sticker bg-white text-2xl font-semibold text-center placeholder:text-ink/30"
              style={error ? { borderColor: '#FF5A6E', boxShadow: '4px 4px 0 #FF5A6E' } : undefined}
            />
            {error && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-center font-bold text-[#E0334A]">{error}</motion.p>
            )}
          </motion.div>

          <ChunkyButton
            onClick={handlePick} disabled={remaining <= 0} color="#FFD23F"
            className="w-full py-6 text-3xl flex items-center justify-center gap-3"
          >
            <span className="wiggle inline-block">🎰</span> Spin It!
          </ChunkyButton>

          <p className="text-center font-semibold">
            <span className="px-3 py-1 rounded-full sticker-sm bg-white">
              {remaining} spot{remaining !== 1 ? 's' : ''} left
            </span>
          </p>
        </div>
      </div>
    </main>
  )
}
