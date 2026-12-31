import { pickRandom, shuffleWithState } from './prng.js';
import { drawCards } from './effects.js';
import { generateEnemyIntents } from './enemyAi.js';
import {
  DRAW_PER_TURN,
  LANES,
  adjustWaterLevel,
  getWaterIncome,
  hasRelic
} from './water.js';

function createEmptyLane() {
  return {
    waterLevel: 0,
    polluted: false,
    playerSlots: { upstream: null, downstream: null },
    enemySlots: { downstream: null, upstream: null }
  };
}

export function createBattle({
  seed = 12345,
  deckCardIds,
  encounter,
  cardCatalog,
  enemyCatalog,
  faction = 'purifier',
  heroHp,
  heroMaxHp,
  relics = [],
  isEliteOrBoss = false,
  bonusStartWater = 0
}) {
  const defaultMaxHp = faction === 'pirate' ? 22 : 20;
  const resolvedMaxHp = heroMaxHp ?? defaultMaxHp;
  const resolvedHp = heroHp ?? resolvedMaxHp;
  const cardMap = new Map(cardCatalog.map((c) => [c.id, c]));
  const enemyMap = new Map(enemyCatalog.map((e) => [e.id, e]));

  let nextInstanceId = 1;
  const deckInstances = deckCardIds.map((entry) => {
    const cardId = typeof entry === 'string' ? entry : entry.id;
    const upgraded = typeof entry === 'object' && entry.upgraded;
    const def = cardMap.get(cardId);
    if (!def) throw new Error(`Unknown card id: ${cardId}`);
    const card = {
      ...def,
      keywords: [...(def.keywords || [])],
      effects: structuredClone(def.effects || []),
      upgraded: Boolean(upgraded),
      instanceId: `card_${nextInstanceId++}`
    };
    if (upgraded && def.upgrade) {
      if (def.upgrade.atk !== undefined) card.atk = def.upgrade.atk;
      if (def.upgrade.hp !== undefined) card.hp = def.upgrade.hp;
      if (def.upgrade.cost !== undefined) card.cost = def.upgrade.cost;
      if (def.upgrade.value !== undefined && card.effects[0]) {
        card.effects[0].value = def.upgrade.value;
      }
      if (def.upgrade.base !== undefined && card.effects[0]) {
        card.effects[0].base = def.upgrade.base;
      }
    }
    return card;
  });

  const lanes = {
    north: createEmptyLane(),
    mid: createEmptyLane(),
    south: createEmptyLane()
  };

  for (const placement of encounter.units) {
    const enemyDef = enemyMap.get(placement.enemyId);
    if (!enemyDef) throw new Error(`Unknown enemy id: ${placement.enemyId}`);
    lanes[placement.lane].enemySlots[placement.slot] = {
      instanceId: `e_unit_${nextInstanceId++}`,
      enemyId: enemyDef.id,
      name: enemyDef.name,
      faction: enemyDef.faction,
      hp: enemyDef.hp,
      maxHp: enemyDef.hp,
      atk: enemyDef.atk,
      keywords: [...(enemyDef.keywords || [])],
      intentCycle: [...enemyDef.intentCycle],
      intentIndex: 0,
      intent: null
    };
  }

  const initialWater = getWaterIncome(1) + bonusStartWater;
  const state = {
    rngState: seed | 0,
    nextInstanceId,
    turn: 1,
    phase: 'player',
    result: null,
    pendingDiscard: 0,
    freeDivertsLeft: 0,
    freeInterceptLeft: 0,
    cardCostModifier: 0,
    nextTurnCostModifier: 0,
    usedCompassThisBattle: false,
    usedWaterCharmThisBattle: false,
    relics: [...relics],
    enemyCatalog,
    hero: {
      faction,
      name: faction === 'pirate' ? '水上漂・江小魚' : '沈清',
      skillName: faction === 'pirate' ? '截流' : '淨渠',
      hp: resolvedHp,
      maxHp: resolvedMaxHp,
      skillUsedThisTurn: false
    },
    enemyCore: {
      name: '敵方水閘',
      hp: encounter.coreHp,
      maxHp: encounter.coreHp
    },
    water: initialWater,
    maxWater: initialWater,
    lanes,
    drawPile: [],
    hand: [],
    discardPile: []
  };

  state.drawPile = shuffleWithState(state, deckInstances);
  const events = [{ type: 'BATTLE_STARTED', turn: 1, water: initialWater }];

  // Relic: 淨水珠 (battle start random lane +1)
  if (hasRelic(state, 'purify_pearl')) {
    const chosen = pickRandom(state, LANES);
    adjustWaterLevel(state, chosen, 1, events);
    events.push({ type: 'RELIC_TRIGGERED', relicId: 'purify_pearl', lane: chosen });
  }

  // Relic: 鐵閘鑰匙 (elite/boss start mid water 2)
  if (isEliteOrBoss && hasRelic(state, 'iron_gate_key')) {
    if (state.lanes.mid.waterLevel < 2) {
      adjustWaterLevel(state, 'mid', 2 - state.lanes.mid.waterLevel, events);
    }
    events.push({ type: 'RELIC_TRIGGERED', relicId: 'iron_gate_key' });
  }

  const extraDraw = hasRelic(state, 'ration_bag') ? 1 : 0;
  drawCards(state, DRAW_PER_TURN + extraDraw, events);
  generateEnemyIntents(state);

  return { state, events };
}
