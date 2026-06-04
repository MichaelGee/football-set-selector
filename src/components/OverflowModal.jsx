import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

function StepperPill({ value, onChange, min, max, label }) {
  return (
    <div
      className="flex items-center rounded-2xl overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
    >
      <motion.button
        type="button"
        aria-label={`Decrease ${label}`}
        onTap={() => value > min && onChange(Math.max(min, value - 1))}
        whileTap={{ scale: 0.88 }}
        disabled={value <= min}
        className="w-11 h-11 flex items-center justify-center text-2xl font-light text-white disabled:opacity-25 select-none"
      >
        −
      </motion.button>
      <span className="w-10 text-center text-lg font-bold text-white tabular-nums select-none">{value}</span>
      <motion.button
        type="button"
        aria-label={`Increase ${label}`}
        onTap={() => value < max && onChange(Math.min(max, value + 1))}
        whileTap={{ scale: 0.88 }}
        disabled={value >= max}
        className="w-11 h-11 flex items-center justify-center text-2xl font-light text-white disabled:opacity-25 select-none"
      >
        +
      </motion.button>
    </div>
  )
}

export default function OverflowModal({ onCancel, onAdd }) {
  const [label, setLabel]           = useState('Late Arrivals')
  const [maxPlayers, setMaxPlayers] = useState(5)

  return (
    /* Backdrop */
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-4 sm:pb-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
    >
      {/* Sheet */}
      <motion.div
        className="w-full max-w-sm rounded-4xl p-6 flex flex-col gap-5"
        style={{ background: '#1C1C1E', border: '1px solid rgba(255,255,255,0.1)' }}
        initial={{ y: 40, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Add Late Arrivals Set</h2>
          <motion.button
            type="button"
            onClick={onCancel}
            whileTap={{ scale: 0.9 }}
            aria-label="Close"
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          >
            <X size={16} className="text-white" />
          </motion.button>
        </div>

        {/* Label input */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)' }}
        >
          <div className="px-4 pt-3 pb-1">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#8E8E93' }}>Label</p>
          </div>
          <input
            type="text"
            value={label}
            onChange={e => setLabel(e.target.value)}
            maxLength={30}
            className="w-full px-4 py-3 bg-transparent text-white text-base placeholder-white/20 focus:outline-none"
          />
        </div>

        {/* Max players */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-base font-medium text-white">Max Players</p>
            <p className="text-xs mt-0.5" style={{ color: '#8E8E93' }}>Slots in this set</p>
          </div>
          <StepperPill value={maxPlayers} onChange={setMaxPlayers} min={1} max={30} label="max players" />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <motion.button
            type="button"
            onClick={onCancel}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3.5 rounded-2xl text-base font-medium"
            style={{ background: 'rgba(255,255,255,0.08)', color: '#8E8E93' }}
          >
            Cancel
          </motion.button>
          <motion.button
            type="button"
            onClick={() => onAdd(label.trim() || 'Extra Set', maxPlayers)}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3.5 rounded-2xl text-base font-bold"
            style={{ background: '#30D158', color: '#000000' }}
          >
            Add Set
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
