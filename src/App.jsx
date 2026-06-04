import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SetupScreen from './components/SetupScreen'
import HubScreen from './components/HubScreen'
import PlayerTurnScreen from './components/PlayerTurnScreen'
import RevealOverlay from './components/RevealOverlay'
import SessionComplete from './components/SessionComplete'
import OverflowModal from './components/OverflowModal'

export const SET_COLORS = [
  { bg: '#FFD60A', text: '#000000', glow: 'rgba(255,214,10,0.3)',  name: 'Yellow' },
  { bg: '#30D158', text: '#000000', glow: 'rgba(48,209,88,0.3)',   name: 'Green'  },
  { bg: '#FF453A', text: '#ffffff', glow: 'rgba(255,69,58,0.3)',   name: 'Red'    },
  { bg: '#0A84FF', text: '#ffffff', glow: 'rgba(10,132,255,0.3)',  name: 'Blue'   },
  { bg: '#BF5AF2', text: '#ffffff', glow: 'rgba(191,90,242,0.3)', name: 'Purple' },
  { bg: '#FF9F0A', text: '#000000', glow: 'rgba(255,159,10,0.3)', name: 'Orange' },
]

const PAGE = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0,  transition: { duration: 0.28, ease: [0.25, 0.1, 0.25, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.18, ease: [0.25, 0.1, 0.25, 1] } },
}

const STORAGE_KEY = 'fss_v1'

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const { screen, session, picks } = JSON.parse(raw)
    if (session?.numSets && Array.isArray(picks)) return { screen, session, picks }
  } catch { /* ignore corrupt data */ }
  return null
}

export default function App() {
  const saved = loadSaved()

  const [screen, setScreen]             = useState(saved?.screen ?? 'setup')
  const [session, setSession]           = useState(saved?.session ?? { numSets: 4, playersPerSet: 7, overflowSets: [] })
  const [picks, setPicks]               = useState(saved?.picks ?? [])
  const [pendingPick, setPendingPick]   = useState(null)
  const [showReveal, setShowReveal]     = useState(false)
  const [showOverflow, setShowOverflow] = useState(false)

  // Persist whenever screen / session / picks change (skip transient overlay screens)
  useEffect(() => {
    if (screen === 'setup') return // nothing worth saving on the setup screen
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ screen, session, picks }))
    } catch { /* storage full or unavailable */ }
  }, [screen, session, picks])

  function handleCreate(sess) {
    setSession({ numSets: sess.numSets, playersPerSet: sess.playersPerSet, overflowSets: [] })
    setPicks([])
    setScreen('hub')
  }

  function handleNextPlayer() {
    setScreen('player-turn')
  }

  // Random pick — only considers regular sets
  function handlePick(playerName) {
    const slotCounts = Array.from({ length: session.numSets }, (_, i) => ({
      index: i,
      count: picks.filter(p => p.setIndex === i).length,
    }))
    const available = slotCounts.filter(s => s.count < session.playersPerSet)
    if (!available.length) return

    const chosen = available[Math.floor(Math.random() * available.length)]
    setPendingPick({ playerName, setIndex: chosen.index })
    setShowReveal(true)
  }

  function handleRevealDone() {
    if (!pendingPick) return
    const newPicks = [...picks, pendingPick]
    setPicks(newPicks)
    setPendingPick(null)
    setShowReveal(false)
    // Complete = all regular slots filled
    const regularFilled = newPicks.filter(p => p.setIndex < session.numSets).length
    if (regularFilled >= session.numSets * session.playersPerSet) {
      setScreen('complete')
    } else {
      setScreen('hub')
    }
  }

  // Overflow set — does NOT increment numSets (kept separate from random pool).
  // Navigates back to hub so organizer can manually add players.
  function handleAddOverflowSet(label, maxPlayers) {
    setSession(prev => ({
      ...prev,
      overflowSets: [
        ...(prev.overflowSets || []),
        { label: label || 'Extra Set', maxPlayers, setIndex: prev.numSets + (prev.overflowSets?.length ?? 0) },
      ],
    }))
    setShowOverflow(false)
    setScreen('hub')
  }

  // Manual add — directly assigns a player to an overflow set, no reveal
  function handleManualAdd(playerName, setIndex) {
    setPicks(prev => [...prev, { playerName, setIndex }])
  }

  function handleReset() {
    localStorage.removeItem(STORAGE_KEY)
    setSession({ numSets: 4, playersPerSet: 7, overflowSets: [] })
    setPicks([])
    setPendingPick(null)
    setScreen('setup')
  }

  return (
    <div className="flex flex-col h-dvh bg-surface-1 overflow-hidden">
      <AnimatePresence mode="wait">
        {screen === 'setup' && (
          <motion.div key="setup" className="flex flex-col h-full overflow-hidden" {...PAGE}>
            <SetupScreen onCreate={handleCreate} />
          </motion.div>
        )}
        {screen === 'hub' && (
          <motion.div key="hub" className="flex flex-col h-full overflow-hidden" {...PAGE}>
            <HubScreen
              session={session}
              picks={picks}
              onNextPlayer={handleNextPlayer}
              onAddSet={() => setShowOverflow(true)}
              onManualAdd={handleManualAdd}
              onReset={handleReset}
            />
          </motion.div>
        )}
        {screen === 'player-turn' && (
          <motion.div key="player-turn" className="flex flex-col h-full overflow-hidden" {...PAGE}>
            <PlayerTurnScreen
              session={session}
              picks={picks}
              onPick={handlePick}
              onCancel={() => setScreen('hub')}
            />
          </motion.div>
        )}
        {screen === 'complete' && (
          <motion.div key="complete" className="flex flex-col h-full overflow-hidden" {...PAGE}>
            <SessionComplete
              session={session}
              picks={picks}
              onAddSet={() => setShowOverflow(true)}
              onNewSession={handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showReveal && pendingPick && (
          <RevealOverlay key="reveal" setIndex={pendingPick.setIndex} onDone={handleRevealDone} />
        )}
        {showOverflow && (
          <OverflowModal
            key="overflow"
            onCancel={() => setShowOverflow(false)}
            onAdd={handleAddOverflowSet}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
