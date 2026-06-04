import { useState } from 'react'
import { motion } from 'framer-motion'


function StepperPill({ value, onChange, min, max, label }) {
  const decDisabled = value <= min
  const incDisabled = value >= max
  return (
    <div
      className="flex items-center gap-0 rounded-2xl overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
    >
      <motion.button
        type="button"
        aria-label={`Decrease ${label}`}
        onTap={() => !decDisabled && onChange(Math.max(min, value - 1))}
        whileTap={{ scale: 0.88 }}
        disabled={decDisabled}
        className="w-11 h-11 flex items-center justify-center text-2xl font-light text-white disabled:opacity-25 select-none"
      >
        −
      </motion.button>
      <span className="w-10 text-center text-lg font-bold text-white tabular-nums select-none">
        {value}
      </span>
      <motion.button
        type="button"
        aria-label={`Increase ${label}`}
        onTap={() => !incDisabled && onChange(Math.min(max, value + 1))}
        whileTap={{ scale: 0.88 }}
        disabled={incDisabled}
        className="w-11 h-11 flex items-center justify-center text-2xl font-light text-white disabled:opacity-25 select-none"
      >
        +
      </motion.button>
    </div>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 12 },
  show:   { opacity: 1, y: 0, transition: { ease: [0.25, 0.1, 0.25, 1], duration: 0.35 } },
}

export default function SetupScreen({ onCreate }) {
  const [numSets, setNumSets] = useState(4)
  const [playersPerSet, setPlayersPerSet] = useState(7)

  const total = numSets * playersPerSet
  const valid = numSets >= 2 && playersPerSet >= 2

  function handleSubmit(e) {
    e.preventDefault()
    if (!valid) return
    onCreate({ numSets, playersPerSet })
  }

  return (
    <main className="flex flex-col flex-1 overflow-y-auto">
      {/* Hero */}
      <div
        className="flex flex-col items-center justify-center pt-16 pb-8 px-6"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(48,209,88,0.14) 0%, transparent 80%)',
        }}
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.05 }}
          className="text-6xl mb-5"
          style={{ filter: 'drop-shadow(0 0 20px rgba(48,209,88,0.5))' }}
        >
          ⚽
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="text-3xl font-bold text-white tracking-tight text-center"
        >
          Football Set Selector
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-sm mt-1.5 text-center"
          style={{ color: '#8E8E93' }}
        >
          Create a session. Everyone picks their set.
        </motion.p>
      </div>

      {/* Form card */}
      <motion.form
        onSubmit={handleSubmit}
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col flex-1 px-4 pb-8 gap-3 max-w-sm mx-auto w-full"
      >
        {/* Sets + Players */}
        <motion.div variants={item} className="rounded-3xl overflow-hidden" style={{ background: '#1C1C1E' }}>
          {/* Number of sets */}
          <div className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-base font-medium text-white">Number of Sets</p>
              <p className="text-xs mt-0.5" style={{ color: '#8E8E93' }}>How many teams?</p>
            </div>
            <StepperPill value={numSets} onChange={setNumSets} min={2} max={20} label="sets" />
          </div>

          <div className="separator mx-5" />

          {/* Players per set */}
          <div className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-base font-medium text-white">Players per Set</p>
              <p className="text-xs mt-0.5" style={{ color: '#8E8E93' }}>Slots per team</p>
            </div>
            <StepperPill value={playersPerSet} onChange={setPlayersPerSet} min={2} max={30} label="players" />
          </div>

          <div className="separator mx-5" />

          {/* Total */}
          <div className="flex items-center justify-between px-5 py-4">
            <p className="text-base font-medium" style={{ color: '#8E8E93' }}>Total players</p>
            <motion.span
              key={total}
              initial={{ scale: 1.25, color: '#30D158' }}
              animate={{ scale: 1, color: '#ffffff' }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="text-xl font-bold tabular-nums"
            >
              {total}
            </motion.span>
          </div>
        </motion.div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* CTA */}
        <motion.div variants={item}>
          <motion.button
            type="submit"
            disabled={!valid}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-2xl text-base font-bold disabled:opacity-30 transition-opacity"
            style={{ background: '#30D158', color: '#000000' }}
          >
            Create Session
          </motion.button>
        </motion.div>
      </motion.form>
    </main>
  )
}
