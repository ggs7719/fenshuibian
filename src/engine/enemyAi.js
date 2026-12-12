import { pickRandom, shuffleWithState } from './prng.js';
import { drawCards } from './effects.js';
import {
  LANES,
  adjustWaterLevel,
  damageHero,
  damageUnit,
  hasRelic,
  polluteLane,
  setWaterLevel
} from './water.js';

function pickHighestWaterLane(state) {
  let maxLevel = -1;
  let candidates = [];
  for (const l of LANES) {
    const lv = state.lanes[l].waterLevel;
    if (lv > maxLevel) {
      maxLevel = lv;
      candidates = [l];
    } else if (lv === maxLevel) {
      candidates.push(l);
    }
  }
  return candidates.length > 1 ? pickRandom(state, candidates) : candidates[0];
}

export function getEnemyEffectiveAtk(unit, laneState) {
  const dryPenalty = laneState.waterLevel === 0 ? 1 : 0;
  const droughtWalkerBonus =
    unit.enemyId === 'drought_walker' && laneState.waterLevel === 0 ? 2 : 0;
  return unit.atk + dryPenalty + droughtWalkerBonus;
}

function countEnemiesById(state, enemyId) {
  let count = 0;
  for (const l of LANES) {
    for (const s of ['downstream', 'upstream']) {
      if (state.lanes[l].enemySlots[s]?.enemyId === enemyId) count++;
    }
  }
  return count;
}

export function generateEnemyIntents(state) {
  for (const lane of LANES) {
    for (const slot of ['downstream', 'upstream']) {
      const unit = state.lanes[lane].enemySlots[slot];
      if (!unit) continue;

      const isEnragedBoss = unit.enemyId === 'luo_sandao' && state.enemyCore.hp <= 12;
      const cycle = isEnragedBoss
        ? ['three_blade_split', 'breach_charge']
        : unit.intentCycle;
      const intentKey = cycle[unit.intentIndex % cycle.length];
      const bossBonus = isEnragedBoss ? 1 : 0;

      if (intentKey === 'attack') {
        const dmg = getEnemyEffectiveAtk(unit, state.lanes[lane]);
        unit.intent = {
          type: 'attack',
          targetLane: lane,
          value: dmg,
          label: `攻擊 ${dmg}`
        };
      } else if (intentKey === 'switch_lane_attack') {
        const otherLanes = LANES.filter((l) => l !== lane);
        const targetLane = pickRandom(state, otherLanes);
        const dmg = getEnemyEffectiveAtk(unit, state.lanes[targetLane]);
        unit.intent = {
          type: 'switch_lane_attack',
          targetLane,
          value: dmg,
          label: `換渠突襲 ${dmg}`
        };
      } else if (intentKey === 'steal_water') {
        const targetLane = pickHighestWaterLane(state);
        unit.intent = {
          type: 'steal_water',
          targetLane,
          value: 1,
          label: '截水 -1'
        };
      } else if (intentKey === 'pollute') {
        const unpolluted = LANES.filter((l) => !state.lanes[l].polluted);
        const targetLane =
          unpolluted.length > 0 ? pickRandom(state, unpolluted) : pickRandom(state, LANES);
        unit.intent = {
          type: 'pollute',
          targetLane,
          value: 1,
          label: '污染'
        };
      } else if (intentKey === 'summon_mercenary') {
        unit.intent = {
          type: 'summon',
          enemyId: 'merchant_mercenary',
          targetLane: lane,
          label: '召喚傭兵'
        };
      } else if (intentKey === 'summon_rusher') {
        unit.intent = {
          type: 'summon',
          enemyId: 'canal_rusher',
          targetLane: lane,
          label: '召喚快手'
        };
      } else if (intentKey === 'raise_price') {
        unit.intent = {
          type: 'raise_price',
          targetLane: lane,
          value: 1,
          label: '漲價 (卡費+1)'
        };
      } else if (intentKey === 'attack_and_heal_core') {
        const dmg = getEnemyEffectiveAtk(unit, state.lanes[lane]);
        unit.intent = {
          type: 'attack_and_heal_core',
          targetLane: lane,
          value: dmg,
          heal: 1,
          label: `攻擊 ${dmg} / 回核 1`
        };
      } else if (intentKey === 'guard') {
        unit.intent = {
          type: 'guard',
          targetLane: lane,
          label: '守衛 (減傷)'
        };
      } else if (intentKey === 'three_blade_split') {
        const unitDmg = 2 + bossBonus;
        const heroDmg = 1 + bossBonus;
        unit.intent = {
          type: 'three_blade_split',
          targetLane: lane,
          unitDmg,
          heroDmg,
          label: `三刀分流 ${unitDmg}/${heroDmg}`
        };
      } else if (intentKey === 'sever_river') {
        const targetLane = pickHighestWaterLane(state);
        unit.intent = {
          type: 'sever_river',
          targetLane,
          label: '截江 (歸零回血)'
        };
      } else if (intentKey === 'summon_lackeys') {
        const shuffled = shuffleWithState(state, LANES);
        const targetLanes = shuffled.slice(0, 2);
        unit.intent = {
          type: 'summon_lackeys',
          targetLane: targetLanes[0],
          targetLanes,
          label: '召嘍囉 (×2)'
        };
      } else if (intentKey === 'breach_charge') {
        unit.intent = {
          type: 'breach_charge',
          targetLane: lane,
          bonus: bossBonus,
          label: `決堤衝鋒 (乾渠×2${bossBonus ? '+1' : ''})`
        };
      } else {
        throw new Error(`Unsupported enemy intent: ${intentKey}`);
      }
    }
  }
}

function findEmptyEnemySlot(state, preferredLane) {
  const lanesOrder = [preferredLane, ...LANES.filter((l) => l !== preferredLane)];
  for (const l of lanesOrder) {
    for (const s of ['downstream', 'upstream']) {
      if (!state.lanes[l].enemySlots[s]) {
        return { lane: l, slot: s };
      }
    }
  }
  return null;
}

function summonEnemyInSlot(state, enemyDef, lane, slot, events) {
  state.lanes[lane].enemySlots[slot] = {
    instanceId: `e_unit_${state.nextInstanceId++}`,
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
  events.push({
    type: 'UNIT_SUMMONED',
    side: 'enemy',
    lane,
    slot,
    name: enemyDef.name
  });
}

export function executeEnemyTurn(state, events, enemyCatalog = []) {
  const enemyMap = new Map(enemyCatalog.map((e) => [e.id, e]));

  const actors = [];
  for (const lane of LANES) {
    for (const slot of ['downstream', 'upstream']) {
      const unit = state.lanes[lane].enemySlots[slot];
      if (unit && unit.intent) {
        actors.push({ unit, lane, slot });
      }
    }
  }

  for (const actor of actors) {
    if (state.result) return;
    const { unit, lane, slot } = actor;
    if (unit.hp <= 0) continue;

    const intent = unit.intent;
    events.push({
      type: 'ENEMY_INTENT_EXECUTED',
      lane,
      slot,
      unitId: unit.instanceId,
      intent
    });

    if (intent.type === 'switch_lane_attack') {
      const destSlots = state.lanes[intent.targetLane].enemySlots;
      const destSlot = !destSlots.downstream ? 'downstream' : !destSlots.upstream ? 'upstream' : null;
      if (destSlot) {
        state.lanes[lane].enemySlots[slot] = null;
        destSlots[destSlot] = unit;
        events.push({
          type: 'UNIT_MOVED',
          side: 'enemy',
          fromLane: lane,
          fromSlot: slot,
          toLane: intent.targetLane,
          toSlot: destSlot,
          unitId: unit.instanceId
        });
      }
      const targetLaneObj = state.lanes[intent.targetLane];
      const atkVal = getEnemyEffectiveAtk(unit, targetLaneObj);
      const pSlot = targetLaneObj.playerSlots.downstream
        ? 'downstream'
        : targetLaneObj.playerSlots.upstream
          ? 'upstream'
          : null;
      if (pSlot) {
        damageUnit(state, 'player', intent.targetLane, pSlot, atkVal, events, 'enemy_attack');
      } else {
        damageHero(state, atkVal, events, 'enemy_attack');
      }
    } else if (intent.type === 'attack' || intent.type === 'attack_and_heal_core') {
      const targetLaneObj = state.lanes[intent.targetLane];
      const atkVal = getEnemyEffectiveAtk(unit, targetLaneObj);
      const targetSlot = targetLaneObj.playerSlots.downstream
        ? 'downstream'
        : targetLaneObj.playerSlots.upstream
          ? 'upstream'
          : null;
      if (targetSlot) {
        damageUnit(state, 'player', intent.targetLane, targetSlot, atkVal, events, 'enemy_attack');
      } else {
        damageHero(state, atkVal, events, 'enemy_attack');
      }
      if (intent.type === 'attack_and_heal_core' && !state.result) {
        const healed = Math.min(intent.heal, state.enemyCore.maxHp - state.enemyCore.hp);
        state.enemyCore.hp += healed;
        events.push({ type: 'CORE_HEALED', amount: healed, remainingHp: state.enemyCore.hp });
      }
    } else if (intent.type === 'steal_water') {
      const delta = adjustWaterLevel(state, intent.targetLane, -intent.value, events);
      if (delta < 0 && hasRelic(state, 'intercept_hook')) {
        events.push({ type: 'RELIC_TRIGGERED', relicId: 'intercept_hook' });
        drawCards(state, 1, events);
      }
    } else if (intent.type === 'pollute') {
      polluteLane(state, intent.targetLane, events);
    } else if (intent.type === 'raise_price') {
      state.nextTurnCostModifier = (state.nextTurnCostModifier || 0) + intent.value;
      events.push({ type: 'PRICE_RAISED', amount: intent.value });
    } else if (intent.type === 'summon') {
      if (
        intent.enemyId === 'merchant_mercenary' &&
        countEnemiesById(state, 'merchant_mercenary') >= 2
      ) {
        events.push({ type: 'SUMMON_CAPPED', enemyId: intent.enemyId });
      } else {
        const pos = findEmptyEnemySlot(state, intent.targetLane);
        const def = enemyMap.get(intent.enemyId);
        if (pos && def) {
          summonEnemyInSlot(state, def, pos.lane, pos.slot, events);
        }
      }
    } else if (intent.type === 'three_blade_split') {
      for (const l of LANES) {
        if (state.result) break;
        const laneObj = state.lanes[l];
        const pSlot = laneObj.playerSlots.downstream
          ? 'downstream'
          : laneObj.playerSlots.upstream
            ? 'upstream'
            : null;
        if (pSlot) {
          damageUnit(state, 'player', l, pSlot, intent.unitDmg, events, 'boss_split');
        } else {
          damageHero(state, intent.heroDmg, events, 'boss_split');
        }
      }
    } else if (intent.type === 'sever_river') {
      const targetLane = intent.targetLane;
      const prevLevel = state.lanes[targetLane].waterLevel;
      setWaterLevel(state, targetLane, 0, events);
      if (prevLevel > 0) {
        const healed = Math.min(prevLevel, unit.maxHp - unit.hp);
        unit.hp += healed;
        events.push({
          type: 'UNIT_HEALED',
          side: 'enemy',
          lane,
          slot,
          unitId: unit.instanceId,
          amount: healed,
          remainingHp: unit.hp,
          source: 'sever_river'
        });
        if (hasRelic(state, 'intercept_hook')) {
          events.push({ type: 'RELIC_TRIGGERED', relicId: 'intercept_hook' });
          drawCards(state, 1, events);
        }
      }
    } else if (intent.type === 'summon_lackeys') {
      const thiefDef = enemyMap.get('water_thief');
      if (thiefDef) {
        for (const tLane of intent.targetLanes) {
          const pos = findEmptyEnemySlot(state, tLane);
          if (pos) {
            summonEnemyInSlot(state, thiefDef, pos.lane, pos.slot, events);
          }
        }
      }
    } else if (intent.type === 'breach_charge') {
      const dryCount = LANES.filter((l) => state.lanes[l].waterLevel === 0).length;
      const dmg = dryCount === 0 ? 0 : dryCount * 2 + (intent.bonus || 0);
      if (dmg > 0) {
        damageHero(state, dmg, events, 'breach_charge');
      }
    }

    unit.intentIndex += 1;
  }
}
