// Fair randomness helpers.
//
// Math.random() is fine for visuals, but for the actual set pick we use the
// browser's cryptographic RNG with rejection sampling so every outcome is
// exactly equally likely (no modulo bias).

const MAX_UINT32 = 0x100000000

/** Uniform integer in [0, n). */
export function randomInt(n) {
  if (n <= 0) throw new Error('randomInt: n must be > 0')
  const c = globalThis.crypto
  if (!c?.getRandomValues) return Math.floor(Math.random() * n)
  const limit = MAX_UINT32 - (MAX_UINT32 % n) // largest multiple of n below 2^32
  const buf = new Uint32Array(1)
  let x
  do { c.getRandomValues(buf); x = buf[0] } while (x >= limit)
  return x % n
}

/** Fisher–Yates shuffle (returns a new array). */
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Pick a set like drawing a ticket from a hat: every *open slot* is one ticket.
 * A set with 6 empty spots is 6x as likely as one with a single spot left.
 * This keeps sets filling evenly, so the outcome stays open until the very end
 * (instead of a few sets filling early and the last players being forced).
 */
export function drawSet(numSets, playersPerSet, picks) {
  let tickets = []
  for (let i = 0; i < numSets; i++) {
    const taken = picks.filter(p => p.setIndex === i).length
    for (let k = taken; k < playersPerSet; k++) tickets.push(i)
  }
  if (!tickets.length) return null

  // No back-to-back: with more than 2 sets, the next player never lands in the
  // same set as the previous player. Only falls back to it if it's the only
  // set with space left. (Late-arrival sets are ignored — they're manual.)
  if (numSets > 2) {
    const lastSet = picks.findLast(p => p.setIndex < numSets)?.setIndex
    const others = tickets.filter(t => t !== lastSet)
    if (others.length) tickets = others
  }

  return tickets[randomInt(tickets.length)]
}
