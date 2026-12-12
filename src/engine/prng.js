/**
 * Deterministic Mulberry32 PRNG.
 */
export function nextRandom(rngState) {
  let t = (rngState + 0x6d2b79f5) | 0;
  let r = Math.imul(t ^ (t >>> 15), t | 1);
  r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
  const value = ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  return { value, nextState: t };
}

export function randomFloat(state) {
  const { value, nextState } = nextRandom(state.rngState);
  state.rngState = nextState;
  return value;
}

export function randomInt(state, min, maxInclusive) {
  const v = randomFloat(state);
  return min + Math.floor(v * (maxInclusive - min + 1));
}

export function pickRandom(state, array) {
  const idx = Math.floor(randomFloat(state) * array.length);
  return array[idx];
}

export function shuffleWithState(state, array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(randomFloat(state) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
