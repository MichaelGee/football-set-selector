// Candy colours + a mascot per set (sets are always called "Set 1", "Set 2"…). All use dark ink text for a cartoon look.
export const SET_COLORS = [
  { bg: '#FFD23F', soft: '#FFF3B8', emoji: '🐥' },
  { bg: '#5BD16B', soft: '#D6F7D9', emoji: '🐸' },
  { bg: '#FF6FB5', soft: '#FFD9EC', emoji: '🦩' },
  { bg: '#4FC3F7', soft: '#D4F1FD', emoji: '🐳' },
  { bg: '#A78BFA', soft: '#E6DDFF', emoji: '🦄' },
  { bg: '#FF8A3D', soft: '#FFE0CA', emoji: '🦊' },
  { bg: '#2EE6C5', soft: '#CFFAF2', emoji: '🐢' },
  { bg: '#FF5A6E', soft: '#FFD6DB', emoji: '🐞' },
]

export const colorFor = i => SET_COLORS[i % SET_COLORS.length]

/** Build display data for regular + late-arrival sets. */
export function buildSets(session, picks) {
  const regular = Array.from({ length: session.numSets }, (_, i) => ({
    index: i,
    displayNum: i + 1,
    isOverflow: false,
    cap: session.playersPerSet,
    label: null,
    players: picks.filter(p => p.setIndex === i).map(p => p.playerName),
    color: colorFor(i),
  }))
  const overflow = (session.overflowSets || []).map((os, j) => ({
    index: os.setIndex,
    displayNum: session.numSets + j + 1,
    isOverflow: true,
    cap: os.maxPlayers,
    label: os.label,
    players: picks.filter(p => p.setIndex === os.setIndex).map(p => p.playerName),
    color: colorFor(session.numSets + j),
  }))
  return [...regular, ...overflow]
}
