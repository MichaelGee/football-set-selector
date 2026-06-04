import { motion } from 'framer-motion'
import { Plus, RotateCcw } from 'lucide-react'
import { SET_COLORS } from '../App'

const container = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}
const cardItem = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
}

export default function SessionComplete({ session, picks, onAddSet, onNewSession }) {
  const regularSets = Array.from({ length: session.numSets }, (_, i) => ({
    index: i, displayNum: i + 1, isOverflow: false,
    cap: session.playersPerSet, label: null,
    players: picks.filter(p => p.setIndex === i).map(p => p.playerName),
    color: SET_COLORS[i % SET_COLORS.length],
  }))

  const overflowSets = (session.overflowSets || []).map((os, j) => ({
    index: os.setIndex, displayNum: session.numSets + j + 1, isOverflow: true,
    cap: os.maxPlayers, label: os.label,
    players: picks.filter(p => p.setIndex === os.setIndex).map(p => p.playerName),
    color: SET_COLORS[(session.numSets + j) % SET_COLORS.length],
  }))

  const allSets = [...regularSets, ...overflowSets]

  return (
    <main className="flex flex-col flex-1 overflow-hidden h-full">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-5 py-5 shrink-0 text-center"
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          background: 'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(255,214,10,0.08) 0%, transparent 70%)',
        }}
      >
        <motion.div
          initial={{ scale: 0.5, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 14, delay: 0.05 }}
          className="text-5xl mb-2"
        >
          🏆
        </motion.div>
        <h1 className="text-2xl font-bold text-white">All Sets Filled!</h1>
      </motion.div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-3 lg:grid lg:grid-cols-2">
          {allSets.map(set => (
            <motion.div
              key={set.index}
              variants={cardItem}
              className="rounded-3xl overflow-hidden"
              style={{ background: '#1C1C1E', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div
                className="flex items-center justify-between px-4 py-3.5"
                style={{ background: `${set.color.bg}14`, borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0"
                    style={{ background: set.color.bg, color: set.color.text }}
                  >
                    {set.displayNum}
                  </div>
                  <span className="text-base font-semibold text-white">
                    {set.label ?? `Set ${set.displayNum}`}
                  </span>
                </div>
                <span className="text-sm font-semibold" style={{ color: '#30D158' }}>
                  {set.players.length}/{set.cap} ✓
                </span>
              </div>
              <div className="px-4 py-3 flex flex-wrap gap-2">
                {set.players.length > 0
                  ? set.players.map((name, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-full text-sm font-medium"
                        style={{ background: `${set.color.bg}18`, color: set.color.bg }}>
                        {name}
                      </span>
                    ))
                  : <span className="text-sm italic" style={{ color: '#8E8E93' }}>Empty</span>
                }
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: allSets.length * 0.07 + 0.2 }}
          className="flex flex-col gap-3 mt-4 pb-6"
        >
          <motion.button type="button" onClick={onAddSet} whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-base font-semibold"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px dashed rgba(255,255,255,0.18)', color: '#8E8E93' }}>
            <Plus size={18} /> Add Late Arrivals Set
          </motion.button>
          <motion.button type="button" onClick={onNewSession} whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-base font-semibold"
            style={{ background: 'rgba(255,255,255,0.05)', color: '#8E8E93' }}>
            <RotateCcw size={16} /> New Session
          </motion.button>
        </motion.div>
      </div>
    </main>
  )
}
