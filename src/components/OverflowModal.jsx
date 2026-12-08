import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { ChunkyButton, Stepper } from './ui'

export default function OverflowModal({ onCancel, onAdd }) {
  const [label, setLabel]           = useState('Late Arrivals')
  const [maxPlayers, setMaxPlayers] = useState(5)

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-4 sm:pb-0"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onCancel}
      style={{ background: 'rgba(43,35,80,0.55)' }}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label="Add late arrivals set"
        className="w-full max-w-sm rounded-5xl sticker-lg bg-paper p-6 flex flex-col gap-5"
        initial={{ y: 120, rotate: 6, scale: 0.8 }}
        animate={{ y: 0, rotate: -1, scale: 1 }}
        exit={{ y: 120, rotate: 6, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 18 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">🏃 Late Arrivals</h2>
          <motion.button type="button" onClick={onCancel} whileTap={{ scale: 0.85, rotate: 90 }} aria-label="Close"
            className="w-10 h-10 rounded-full sticker-sm press bg-white flex items-center justify-center">
            <X size={20} strokeWidth={3} />
          </motion.button>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-bold text-sm uppercase tracking-wide opacity-70">Set name</span>
          <input
            type="text" value={label} maxLength={30} onChange={e => setLabel(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl sticker-sm bg-white text-lg font-semibold"
          />
        </label>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-lg">Max players</p>
            <p className="text-sm font-medium opacity-60">Spots in this set</p>
          </div>
          <Stepper value={maxPlayers} onChange={setMaxPlayers} min={1} max={30} label="max players" color="#2EE6C5" />
        </div>

        <div className="flex gap-3 pt-1">
          <ChunkyButton onClick={onCancel} color="#fff" className="flex-1 py-3.5 text-lg">Nah</ChunkyButton>
          <ChunkyButton onClick={() => onAdd(label.trim() || 'Extra Set', maxPlayers)} className="flex-1 py-3.5 text-lg">
            Add it! ✨
          </ChunkyButton>
        </div>
      </motion.div>
    </motion.div>
  )
}
