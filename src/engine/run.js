import { generateMap } from './map.js';
import { nextRandom } from './prng.js';
import { getActiveProfileId, scopedKey } from './storage.js';

export const UNLOCK_STORAGE_KEY = 'fenshuibian_unlocks_v1';

export const UNLOCK_BATCH_LABELS = {
  U1: '首次擊敗菁英',
  U2: '首次抵達 Boss（進入第 10 層）',
  U3: '首次通關'
};

export function loadUnlockProgress(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const defaultData = {
    version: 1,
    batches: [],
    collectedCards: [],
    collectedRelics: [],
    stats: { runs: 0, wins: 0, bestLayer: 0, endlessBestLayer: 0 }
  };
  if (!storage) return defaultData;
  try {
    const key = scopedKey(UNLOCK_STORAGE_KEY, getActiveProfileId(storage));
    const raw = storage.getItem(key);
    if (!raw) return defaultData;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.batches)) {
      return {
        ...defaultData,
        ...parsed,
        collectedCards: Array.isArray(parsed.collectedCards) ? parsed.collectedCards : [],
        collectedRelics: Array.isArray(parsed.collectedRelics) ? parsed.collectedRelics : [],
        stats: { ...defaultData.stats, ...(parsed.stats || {}) }
      };
    }
    return defaultData;
  } catch {
    return defaultData;
  }
}

export function saveUnlockProgress(progress, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return;
  const key = scopedKey(UNLOCK_STORAGE_KEY, getActiveProfileId(storage));
  storage.setItem(key, JSON.stringify(progress));
}

export function recordCollectedCards(cardIds, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const progress = loadUnlockProgress(storage);
  const set = new Set(progress.collectedCards || []);
  let changed = false;
  for (const id of cardIds) {
    if (id && !set.has(id)) {
      set.add(id);
      changed = true;
    }
  }
  if (changed) {
    progress.collectedCards = [...set];
    saveUnlockProgress(progress, storage);
  }
  return progress;
}

export function recordCollectedRelics(relicIds, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const progress = loadUnlockProgress(storage);
  const set = new Set(progress.collectedRelics || []);
  let changed = false;
  for (const id of relicIds || []) {
    if (id && !set.has(id)) {
      set.add(id);
      changed = true;
    }
  }
  if (changed) {
    progress.collectedRelics = [...set];
    saveUnlockProgress(progress, storage);
  }
  return progress;
}

export function recordRunStats(layer, won, storage = typeof localStorage !== 'undefined' ? localStorage : null, isEndless = false) {
  const progress = loadUnlockProgress(storage);
  progress.stats.runs = (progress.stats.runs || 0) + 1;
  if (won) progress.stats.wins = (progress.stats.wins || 0) + 1;
  progress.stats.bestLayer = Math.max(progress.stats.bestLayer || 0, layer || 0);
  if (isEndless) {
    progress.stats.endlessBestLayer = Math.max(progress.stats.endlessBestLayer || 0, layer || 0);
  }
  saveUnlockProgress(progress, storage);
  return progress;
}

export function unlockBatch(batchId, cardCatalog, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const progress = loadUnlockProgress(storage);
  if (progress.batches.includes(batchId)) {
    return { unlockedNow: [], progress };
  }
  progress.batches.push(batchId);
  const unlockedNow = cardCatalog.filter((c) => c.unlock_batch === batchId);
  const set = new Set(progress.collectedCards || []);
  for (const c of unlockedNow) set.add(c.id);
  progress.collectedCards = [...set];
  saveUnlockProgress(progress, storage);
  return { unlockedNow, progress };
}

export function isCardUnlocked(card, unlockProgress) {
  if (!card.unlock_batch) return true;
  return (unlockProgress?.batches || []).includes(card.unlock_batch);
}

export function buildStartingDeck(
  seed,
  starterDeck,
  collectedCards = [],
  cardCatalog = null,
  faction = 'purifier'
) {
  let filteredCollected = [...(collectedCards || [])];
  if (Array.isArray(cardCatalog) && cardCatalog.length > 0) {
    const allowed = new Set(
      cardCatalog
        .filter((c) => c.faction === faction || c.faction === 'neutral')
        .map((c) => c.id)
    );
    filteredCollected = filteredCollected.filter((id) => allowed.has(id));
  }
  if (filteredCollected.length === 0) {
    return [...starterDeck];
  }
  let rState = (seed ^ 0x517cc1b7) | 0;
  const rand = () => {
    const res = nextRandom(rState);
    rState = res.nextState;
    return res.value;
  };
  // Keep 7 core starter cards + draw 3 bonus cards from player's collected pool
  const core7 =
    faction === 'pirate'
      ? [
          'pirate_lackey',
          'pirate_lackey',
          'water_interceptor',
          'water_interceptor',
          'snatch_water_chant',
          'cut_cable_blade',
          'murky_wave'
        ]
      : [
          'canal_apprentice',
          'canal_apprentice',
          'purifier_acolyte',
          'divert_chant',
          'divert_chant',
          'clear_spring',
          'water_curtain'
        ];
  const pool = filteredCollected;
  const bonus = [];
  for (let i = 0; i < 3; i++) {
    const available = pool.filter((id) => !bonus.includes(id));
    const pickFrom = available.length > 0 ? available : pool;
    const picked = pickFrom[Math.floor(rand() * pickFrom.length)];
    bonus.push(picked);
  }
  return [...core7, ...bonus];
}

export function createRun({
  seed,
  starterDeck,
  collectedCards = [],
  faction = 'purifier',
  cardCatalog = null
}) {
  const map = generateMap(seed);
  const initialDeck = buildStartingDeck(seed, starterDeck, collectedCards, cardCatalog, faction);
  const maxHp = faction === 'pirate' ? 22 : 20;
  return {
    mode: 'standard',
    endlessCycle: 1,
    totalLayer: 0,
    seed: seed | 0,
    rngState: (seed ^ 0x9e3779b9) | 0,
    faction,
    heroHp: maxHp,
    heroMaxHp: maxHp,
    tickets: 0, // 水票
    deck: initialDeck.map((id) => ({ id, upgraded: false })),
    reserve: [],
    relics: [],
    nextBattleBonusWater: 0,
    startedAt: Date.now(),
    map,
    currentLayer: 0, // 0 = before layer 1
    currentNodeId: null
  };
}

export function createEndlessRun({
  seed,
  starterDeck,
  collectedCards = [],
  startingRelicIds = [],
  faction = 'purifier',
  cardCatalog = null
}) {
  const run = createRun({ seed, starterDeck, collectedCards, faction, cardCatalog });
  run.mode = 'endless';
  run.endlessCycle = 1;
  run.totalLayer = 0;
  run.relics = [...new Set(startingRelicIds || [])];
  return run;
}

export function advanceEndlessCycle(runState) {
  runState.endlessCycle = (runState.endlessCycle || 1) + 1;
  runState.map = generateMap((runState.seed + runState.endlessCycle * 7919) | 0);
  runState.currentLayer = 0;
  runState.currentNodeId = null;
  const recovery = applyPostBattleRecovery(runState, 5);
  return recovery;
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

export function applyPostBattleRecovery(runState, amount = 2) {
  const before = runState.heroHp;
  const newHp = Math.min(runState.heroMaxHp, before + amount);
  runState.heroHp = newHp;
  return {
    healed: newHp - before,
    overflowTickets: 0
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

  const runFaction = runState.faction || 'purifier';
  const rewardPool = cardCatalog.filter(
    (c) =>
      c.rarity !== 'starter' &&
      (c.faction === runFaction || c.faction === 'neutral') &&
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
