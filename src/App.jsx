import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SetupScreen from './components/SetupScreen'
import HubScreen from './components/HubScreen'
import PlayerTurnScreen from './components/PlayerTurnScreen'
import RevealOverlay from './components/RevealOverlay'
import SessionComplete from './components/SessionComplete'
import OverflowModal from './components/OverflowModal'
import { Doodles } from './components/ui'
import { drawSet } from './lib/random'

const PAGE = {
  initial: { opacity: 0, scale: 0.92, y: 30 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 22 } },
  exit:    { opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.15 } },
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
  const [saved] = useState(loadSaved)

  const [screen, setScreen]             = useState(saved?.screen ?? 'setup')
  const [session, setSession]           = useState(saved?.session ?? { numSets: 4, playersPerSet: 7, overflowSets: [] })
  const [picks, setPicks]               = useState(saved?.picks ?? [])
  const [pendingPick, setPendingPick]   = useState(null)
  const [showOverflow, setShowOverflow] = useState(false)

  useEffect(() => {
    if (screen === 'setup') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ screen, session, picks }))
    } catch { /* storage full or unavailable */ }
  }, [screen, session, picks])

  function handleCreate(sess) {
    setSession({ numSets: sess.numSets, playersPerSet: sess.playersPerSet, overflowSets: [] })
    setPicks([])
    setScreen('hub')
  }

  // Fair pick: one "ticket" per open slot, drawn with the crypto RNG.
  function handlePick(playerName) {
    const setIndex = drawSet(session.numSets, session.playersPerSet, picks)
    if (setIndex === null) return
    setPendingPick({ playerName, setIndex })
  }

  function handleRevealDone() {
    if (!pendingPick) return
    const newPicks = [...picks, pendingPick]
    setPicks(newPicks)
    setPendingPick(null)
    const regularFilled = newPicks.filter(p => p.setIndex < session.numSets).length
    setScreen(regularFilled >= session.numSets * session.playersPerSet ? 'complete' : 'hub')
  }

  // Late-arrival sets are filled manually and kept out of the random pool.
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

  const wrap = 'relative flex flex-col h-full overflow-hidden'

  return (
    <div className="relative flex flex-col h-dvh overflow-hidden">
      <Doodles />
      <AnimatePresence mode="wait">
        {screen === 'setup' && (
          <motion.div key="setup" className={wrap} {...PAGE}>
            <SetupScreen onCreate={handleCreate} />
          </motion.div>
        )}
        {screen === 'hub' && (
          <motion.div key="hub" className={wrap} {...PAGE}>
            <HubScreen
              session={session}
              picks={picks}
              onNextPlayer={() => setScreen('player-turn')}
              onAddSet={() => setShowOverflow(true)}
              onManualAdd={handleManualAdd}
              onReset={handleReset}
            />
          </motion.div>
        )}
        {screen === 'player-turn' && (
          <motion.div key="player-turn" className={wrap} {...PAGE}>
            <PlayerTurnScreen
              session={session}
              picks={picks}
              onPick={handlePick}
              onCancel={() => setScreen('hub')}
            />
          </motion.div>
        )}
        {screen === 'complete' && (
          <motion.div key="complete" className={wrap} {...PAGE}>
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
        {pendingPick && (
          <RevealOverlay
            key="reveal"
            playerName={pendingPick.playerName}
            setIndex={pendingPick.setIndex}
            numSets={session.numSets}
            onDone={handleRevealDone}
          />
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
