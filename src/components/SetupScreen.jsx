import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChunkyButton, Stepper } from './ui'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } } }
const item = {
  hidden: { opacity: 0, y: 30, rotate: -3 },
  show:   { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 380, damping: 18 } },
}

export default function SetupScreen({ onCreate }) {
  const [numSets, setNumSets] = useState(4)
  const [playersPerSet, setPlayersPerSet] = useState(7)
  const total = numSets * playersPerSet

  function handleSubmit(e) {
    e.preventDefault()
    onCreate({ numSets, playersPerSet })
  }

  return (
    <main className="flex flex-col flex-1 overflow-y-auto">
      {/* Hero */}
      <div className="flex flex-col items-center pt-12 pb-6 px-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          whileTap={{ scale: 1.3, rotate: 360 }}
          className="text-7xl mb-3 cursor-pointer select-none"
          style={{ filter: 'drop-shadow(4px 4px 0 #2B2350)' }}
        >⚽</motion.div>
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 14 }}
          className="title-outline text-5xl text-center leading-[0.95] text-sunny"
        >
          Set<br /><span className="text-bubble">Picker!</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
          className="mt-4 px-4 py-1.5 rounded-full sticker-sm bg-white text-base font-semibold -rotate-2"
        >
          Spin the wheel, find your set 🎉
        </motion.p>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        variants={container} initial="hidden" animate="show"
        className="flex flex-col flex-1 px-5 pb-8 gap-4 max-w-sm mx-auto w-full"
      >
        <motion.div variants={item} className="rounded-4xl sticker bg-paper p-5 flex items-center justify-between rotate-[-1deg]">
          <div>
            <p className="font-display text-xl">How many sets?</p>
            <p className="text-sm font-medium opacity-60">Number of sets</p>
          </div>
          <Stepper value={numSets} onChange={setNumSets} min={2} max={20} label="sets" color="#4FC3F7" />
        </motion.div>

        <motion.div variants={item} className="rounded-4xl sticker bg-paper p-5 flex items-center justify-between rotate-[1deg]">
          <div>
            <p className="font-display text-xl">Players each?</p>
            <p className="text-sm font-medium opacity-60">Spots per set</p>
          </div>
          <Stepper value={playersPerSet} onChange={setPlayersPerSet} min={2} max={30} label="players" color="#FF6FB5" />
        </motion.div>

        <motion.div variants={item} className="rounded-4xl sticker p-4 flex items-center justify-between" style={{ background: '#FFD23F' }}>
          <p className="font-display text-xl">Total players 👟</p>
          <motion.span
            key={total}
            initial={{ scale: 1.8, rotate: 20 }} animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 12 }}
            className="font-display text-4xl tabular-nums"
          >{total}</motion.span>
        </motion.div>

        <div className="flex-1" />

        <motion.div variants={item}>
          <ChunkyButton type="submit" className="w-full py-5 text-2xl">
            Let's Play! 🚀
          </ChunkyButton>
        </motion.div>
      </motion.form>
    </main>
  )
}
