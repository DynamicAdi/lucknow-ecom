// Deterministic helpers for the placeholder data in this folder.
// (No Math.random / Date.now: the server and the browser must render identical markup.)

export function seeded(seed = 7) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const REFERENCE = new Date('2026-11-30T09:00:00+05:30').getTime()
export const daysAgo = (n, hours = 0) => new Date(REFERENCE - n * 86400000 - hours * 3600000).toISOString()
export const daysAhead = (n) => new Date(REFERENCE + n * 86400000).toISOString()
export const pick = (rand, list) => list[Math.floor(rand() * list.length)]
