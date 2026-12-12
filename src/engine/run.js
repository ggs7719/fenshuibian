import { generateMap } from './map.js';
import { nextRandom } from './prng.js';

export const UNLOCK_STORAGE_KEY = 'fenshuibian_unlocks_v1';

export const UNLOCK_BATCH_LABELS = {
  U1: '首次擊敗菁英',
  U2: '首次抵達 Boss（進入第 10 層）',
  U3: '首次通關'
};

export function loadUnlockProgress(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const defaultData = { version: 1, batches: [] };
  if (!storage) return defaultData;
  try {
    const raw = storage.getItem(UNLOCK_STORAGE_KEY);
    if (!raw) return defaultData;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.batches)) return parsed;
    return defaultData;
  } catch {
    return defaultData;
  }
}

export function saveUnlockProgress(progress, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return;
  storage.setItem(UNLOCK_STORAGE_KEY, JSON.stringify(progress));
}

export function unlockBatch(batchId, cardCatalog, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const progress = loadUnlockProgress(storage);
  if (progress.batches.includes(batchId)) {
    return { unlockedNow: [], progress };
  }
  progress.batches.push(batchId);
  saveUnlockProgress(progress, storage);
  const unlockedNow = cardCatalog.filter((c) => c.unlock_batch === batchId);
  return { unlockedNow, progress };
}

export function isCardUnlocked(card, unlockProgress) {
  if (!card.unlock_batch) return true;
  return (unlockProgress?.batches || []).includes(card.unlock_batch);
}

export function createRun({ seed, starterDeck }) {
  const map = generateMap(seed);
  return {
    seed: seed | 0,
    rngState: (seed ^ 0x9e3779b9) | 0,
    faction: 'purifier',
    heroHp: 20,
    heroMaxHp: 20,
    tickets: 0, // 水票
    deck: starterDeck.map((id) => ({ id, upgraded: false })),
    reserve: [],
    relics: [],
    nextBattleBonusWater: 0,
    startedAt: Date.now(),
    map,
    currentLayer: 0, // 0 = before layer 1
    currentNodeId: null
  };
}

export function restHeal(runState) {
  const baseHeal = Math.round(runState.heroMaxHp * 0.3);
  const bonus = runState.relics.includes('levee_map') ? 3 : 0;
  const total = baseHeal + bonus;
  const actual = Math.min(total, runState.heroMaxHp - runState.heroHp);
  runState.heroHp += actual;
  return actual;
}

export function upgradeDeckCard(runState, deckIndex) {
  const entry = runState.deck[deckIndex];
  if (!entry) throw new Error('Invalid card index');
  if (entry.upgraded) throw new Error('Card is already upgraded');
  entry.upgraded = true;
}

export const MIN_ACTIVE_DECK_SIZE = 10;

export function moveCardToReserve(runState, deckIndex) {
  if (!Array.isArray(runState.reserve)) runState.reserve = [];
  if (runState.deck.length <= MIN_ACTIVE_DECK_SIZE) {
    throw new Error(`出戰牌組至少需保留 ${MIN_ACTIVE_DECK_SIZE} 張牌`);
  }
  if (deckIndex < 0 || deckIndex >= runState.deck.length) {
    throw new Error('Invalid deck index');
  }
  const [card] = runState.deck.splice(deckIndex, 1);
  runState.reserve.push(card);
}

export function moveCardToDeck(runState, reserveIndex) {
  if (!Array.isArray(runState.reserve)) runState.reserve = [];
  if (reserveIndex < 0 || reserveIndex >= runState.reserve.length) {
    throw new Error('Invalid reserve index');
  }
  const [card] = runState.reserve.splice(reserveIndex, 1);
  runState.deck.push(card);
}

export function applyPostBattleRecovery(runState, amount = 5) {
  const before = runState.heroHp;
  const target = before + amount;
  const newHp = Math.min(runState.heroMaxHp, target);
  const overflowTickets = Math.max(0, target - runState.heroMaxHp);
  runState.heroHp = newHp;
  runState.tickets += overflowTickets;
  return {
    healed: newHp - before,
    overflowTickets
  };
}

export function pickEncounterForFloor(floor, isElite, runState, enemyCatalog) {
  let rState = runState.rngState;
  const rand = () => {
    const res = nextRandom(rState);
    rState = res.nextState;
    return res.value;
  };

  let pool;
  if (isElite) {
    pool = enemyCatalog.encounters.filter((e) => e.tier === 'elite');
  } else {
    pool = enemyCatalog.encounters.filter(
      (e) => e.tier !== 'elite' && (e.floors || []).includes(floor)
    );
  }
  if (!pool.length) {
    pool = enemyCatalog.encounters.filter((e) => e.tier === 'early');
  }
  const chosen = pool[Math.floor(rand() * pool.length)];
  runState.rngState = rState;
  return chosen;
}

export function generateBattleRewards(runState, isElite, cardCatalog, relicCatalog, unlockProgress) {
  let rState = runState.rngState;
  const rand = () => {
    const res = nextRandom(rState);
    rState = res.nextState;
    return res.value;
  };

  // Water tickets: normal 15-20, elite 30, +25% if 水票袋
  let baseTickets = isElite ? 30 : 15 + Math.floor(rand() * 6);
  if (runState.relics.includes('ticket_pouch')) {
    baseTickets = Math.round(baseTickets * 1.25);
  }

  // Reward pool: exclude starter cards, include only unlocked cards
  const ownedEpics = new Set(
    runState.deck
      .map((entry) => cardCatalog.find((c) => c.id === entry.id))
      .filter((c) => c && c.rarity === 'epic')
      .map((c) => c.id)
  );

  const rewardPool = cardCatalog.filter(
    (c) =>
      c.rarity !== 'starter' &&
      isCardUnlocked(c, unlockProgress) &&
      !(c.rarity === 'epic' && ownedEpics.has(c.id))
  );

  const byRarity = {
    common: rewardPool.filter((c) => c.rarity === 'common'),
    rare: rewardPool.filter((c) => c.rarity === 'rare'),
    epic: rewardPool.filter((c) => c.rarity === 'epic')
  };

  const cardChoices = [];
  const pickedIds = new Set();

  for (let i = 0; i < 3; i++) {
    const roll = rand() * 100;
    let tier = roll < 65 ? 'common' : roll < 92 ? 'rare' : 'epic';
    let pool = byRarity[tier].filter((c) => !pickedIds.has(c.id));
    if (!pool.length) {
      pool = rewardPool.filter((c) => !pickedIds.has(c.id));
    }
    if (pool.length > 0) {
      const picked = pool[Math.floor(rand() * pool.length)];
      pickedIds.add(picked.id);
      cardChoices.push(picked);
    }
  }

  let relicChoices = [];
  if (isElite) {
    const availableRelics = relicCatalog.filter((r) => !runState.relics.includes(r.id));
    const shuffled = [...availableRelics].sort(() => rand() - 0.5);
    relicChoices = shuffled.slice(0, 3);
  }

  runState.rngState = rState;
  return {
    tickets: baseTickets,
    cardChoices,
    relicChoices
  };
}
