export const LANES = ['north', 'mid', 'south'];
export const LANE_LABELS = {
  north: '北渠',
  mid: '中渠',
  south: '南渠'
};
export const MAX_WATER_LEVEL = 3;
export const MAX_HAND_SIZE = 10;
export const DRAW_PER_TURN = 5;
export const HERO_SKILL_COST = 2;

export function hasRelic(state, relicId) {
  return (state.relics || []).includes(relicId);
}

export function getHeroSkillCost(state) {
  if (state.hero?.faction === 'pirate' && (state.freeInterceptLeft || 0) > 0) {
    return 0;
  }
  return hasRelic(state, 'lotus_lamp') ? Math.max(1, HERO_SKILL_COST - 1) : HERO_SKILL_COST;
}

export function getWaterIncome(turn) {
  return Math.min(6, 2 + Math.max(1, turn));
}

export function getWaterLevelName(level) {
  if (level <= 0) return '乾涸';
  if (level === 1) return '涓流';
  if (level === 2) return '暢流';
  return '洪流';
}

export function laneHasPreventDecay(laneObj) {
  for (const slot of ['downstream', 'upstream']) {
    const u = laneObj.playerSlots[slot];
    if (!u) continue;
    if ((u.effects || []).some((e) => e.trigger === 'aura' && e.type === 'prevent_decay')) {
      return true;
    }
  }
  return false;
}

export function laneHasPollutionImmunity(laneObj) {
  if (laneObj.waterLevel < 2) return false;
  for (const slot of ['downstream', 'upstream']) {
    const u = laneObj.playerSlots[slot];
    if (!u) continue;
    if ((u.effects || []).some((e) => e.trigger === 'flowing' && e.type === 'immune_pollution')) {
      return true;
    }
  }
  return false;
}

export function applyDamageToUnit(unit, amount) {
  unit.hp = Math.max(0, unit.hp - amount);
  return unit.hp <= 0;
}

export function damageUnit(state, side, lane, slot, amount, events, source = 'combat') {
  const laneObj = state.lanes[lane];
  const slots = side === 'player' ? laneObj.playerSlots : laneObj.enemySlots;
  const unit = slots[slot];
  if (!unit) return false;

  let finalAmount = amount;
  if (side === 'player') {
    if (!laneObj.polluted && laneObj.waterLevel >= 2) {
      for (const eff of unit.effects || []) {
        if (eff.trigger === 'flowing' && eff.type === 'damage_reduction') {
          finalAmount = Math.max(0, finalAmount - eff.value);
        }
      }
    }
  } else {
    // 鐵閘守衛: 所在水道敵方單位受傷 -1
    for (const s of ['downstream', 'upstream']) {
      const ally = laneObj.enemySlots[s];
      if (ally && ally.enemyId === 'iron_gate_guard') {
        finalAmount = Math.max(0, finalAmount - 1);
        break;
      }
    }
  }

  const died = applyDamageToUnit(unit, finalAmount);
  events.push({
    type: 'UNIT_DAMAGED',
    side,
    lane,
    slot,
    unitId: unit.instanceId,
    amount: finalAmount,
    remainingHp: unit.hp,
    source
  });

  if (died) {
    slots[slot] = null;
    events.push({ type: 'UNIT_DIED', side, lane, slot, unitId: unit.instanceId, name: unit.name });
    if (side === 'player') {
      for (const eff of unit.effects || []) {
        if (eff.trigger === 'deathrattle' && eff.type === 'gain_water') {
          state.water += eff.value;
          events.push({ type: 'WATER_GAINED', amount: eff.value, source: 'reservoir_keyword' });
        } else if (eff.trigger === 'deathrattle' && eff.type === 'damage_front_enemy') {
          const frontSlot = laneObj.enemySlots.downstream
            ? 'downstream'
            : laneObj.enemySlots.upstream
              ? 'upstream'
              : null;
          if (frontSlot) {
            damageUnit(state, 'enemy', lane, frontSlot, eff.value, events, 'deathrattle');
          }
        }
      }
    }
  }
  return died;
}

export function damageEnemyCore(state, amount, events, source = 'combat') {
  state.enemyCore.hp = Math.max(0, state.enemyCore.hp - amount);
  events.push({
    type: 'CORE_DAMAGED',
    amount,
    remainingHp: state.enemyCore.hp,
    source
  });
  if (state.enemyCore.hp <= 0) {
    state.result = 'victory';
    events.push({ type: 'BATTLE_ENDED', result: 'victory' });
  } else if (state.enemyCore.hp <= 12) {
    for (const l of LANES) {
      for (const s of ['downstream', 'upstream']) {
        const u = state.lanes[l].enemySlots[s];
        if (u && u.enemyId === 'luo_sandao' && u.intent) {
          if (u.intent.type === 'three_blade_split' && u.intent.unitDmg < 3) {
            u.intent.unitDmg = 3;
            u.intent.heroDmg = 2;
            u.intent.label = '三刀分流 3/2 (狂暴)';
          } else if (u.intent.type === 'breach_charge' && !u.intent.bonus) {
            u.intent.bonus = 1;
          }
        }
      }
    }
  }
}

export function damageHero(state, amount, events, source = 'combat') {
  let finalAmount = amount;
  if (hasRelic(state, 'water_charm') && !state.usedWaterCharmThisBattle && finalAmount > 0) {
    finalAmount = Math.max(0, finalAmount - 3);
    state.usedWaterCharmThisBattle = true;
    events.push({ type: 'RELIC_TRIGGERED', relicId: 'water_charm' });
  }
  state.hero.hp = Math.max(0, state.hero.hp - finalAmount);
  events.push({
    type: 'HERO_DAMAGED',
    amount: finalAmount,
    remainingHp: state.hero.hp,
    source
  });
  if (state.hero.hp <= 0) {
    state.result = 'defeat';
    events.push({ type: 'BATTLE_ENDED', result: 'defeat' });
  }
}

export function adjustWaterLevel(state, lane, delta, events) {
  const laneObj = state.lanes[lane];
  const prev = laneObj.waterLevel;
  const next = Math.max(0, Math.min(MAX_WATER_LEVEL, prev + delta));
  laneObj.waterLevel = next;
  if (next !== prev) {
    events.push({
      type: 'WATER_LEVEL_CHANGED',
      lane,
      from: prev,
      to: next
    });
    // Trigger 洪流祭司 when water level reaches 3
    if (prev < 3 && next === 3) {
      for (const slot of ['downstream', 'upstream']) {
        const u = laneObj.playerSlots[slot];
        if (!u) continue;
        for (const eff of u.effects || []) {
          if (eff.trigger === 'on_flood_reached' && eff.type === 'damage_lane_front') {
            const frontSlot = laneObj.enemySlots.downstream
              ? 'downstream'
              : laneObj.enemySlots.upstream
                ? 'upstream'
                : null;
            if (frontSlot) {
              damageUnit(state, 'enemy', lane, frontSlot, eff.value, events, 'flood_priest');
            }
          }
        }
      }
    }
  }
  return next - prev;
}

export function setWaterLevel(state, lane, targetLevel, events) {
  const prev = state.lanes[lane].waterLevel;
  return adjustWaterLevel(state, lane, targetLevel - prev, events);
}

export function divertWater(state, lane, events) {
  if (state.result) throw new Error('Battle has already ended');
  if (!LANES.includes(lane)) throw new Error(`Invalid lane: ${lane}`);
  const laneObj = state.lanes[lane];
  if (laneObj.waterLevel >= MAX_WATER_LEVEL) {
    throw new Error('Lane water level is already at maximum');
  }

  let isFree = false;
  if (state.freeDivertsLeft > 0) {
    state.freeDivertsLeft -= 1;
    isFree = true;
  } else if (hasRelic(state, 'divert_compass') && !state.usedCompassThisBattle) {
    state.usedCompassThisBattle = true;
    isFree = true;
    events.push({ type: 'RELIC_TRIGGERED', relicId: 'divert_compass' });
  }

  if (!isFree) {
    if (state.water < 1) throw new Error('Not enough water to divert');
    state.water -= 1;
    events.push({ type: 'WATER_SPENT', amount: 1, reason: 'divert' });
  }

  adjustWaterLevel(state, lane, 1, events);
  events.push({ type: 'WATER_DIVERTED', lane, newLevel: laneObj.waterLevel, free: isFree });
}

export function polluteLane(state, lane, events) {
  const laneObj = state.lanes[lane];
  if (laneHasPollutionImmunity(laneObj)) {
    events.push({ type: 'POLLUTION_BLOCKED', lane });
    return;
  }
  if (!laneObj.polluted) {
    laneObj.polluted = true;
    events.push({ type: 'LANE_POLLUTED', lane });
  }
}

export function cleanseLane(state, lane, events, onCleanseCallback) {
  const laneObj = state.lanes[lane];
  if (laneObj.polluted) {
    laneObj.polluted = false;
    events.push({ type: 'LANE_CLEANSED', lane });
    if (onCleanseCallback) onCleanseCallback();
  }
}

export function resolveTrickleHealing(state, trickleLanes, events) {
  for (const lane of trickleLanes) {
    if (state.result) return;
    const laneObj = state.lanes[lane];
    for (const slot of ['downstream', 'upstream']) {
      const unit = laneObj.playerSlots[slot];
      if (!unit || unit.hp >= unit.maxHp) continue;
      const healed = Math.min(1, unit.maxHp - unit.hp);
      unit.hp += healed;
      events.push({
        type: 'UNIT_HEALED',
        side: 'player',
        lane,
        slot,
        unitId: unit.instanceId,
        amount: healed,
        remainingHp: unit.hp,
        source: 'trickle'
      });
    }
  }
}

export function resolvePollutionDamage(state, events) {
  for (const lane of LANES) {
    if (state.result) return;
    const laneObj = state.lanes[lane];
    if (laneObj.polluted && !laneHasPollutionImmunity(laneObj)) {
      for (const slot of ['downstream', 'upstream']) {
        if (laneObj.playerSlots[slot]) {
          damageUnit(state, 'player', lane, slot, 1, events, 'pollution');
        }
      }
    }
  }
}

export function resolveEndOfTurnWater(state, events) {
  const floodBonus = hasRelic(state, 'water_gauge') ? 1 : 0;
  const trickleLanes = [];

  for (const lane of LANES) {
    if (state.result) return trickleLanes;
    const laneObj = state.lanes[lane];

    if (laneObj.polluted && !laneHasPollutionImmunity(laneObj)) {
      continue;
    }

    if (laneObj.waterLevel === 1) {
      trickleLanes.push(lane);
    } else if (laneObj.waterLevel === 3) {
      const frontSlot = laneObj.enemySlots.downstream
        ? 'downstream'
        : laneObj.enemySlots.upstream
          ? 'upstream'
          : null;
      const floodDmg = 3 + floodBonus;
      if (frontSlot) {
        events.push({
          type: 'FLOOD_TRIGGERED',
          lane,
          targetType: 'unit',
          slot: frontSlot,
          amount: floodDmg
        });
        damageUnit(state, 'enemy', lane, frontSlot, floodDmg, events, 'flood');
      } else {
        const coreFloodDmg = 2 + floodBonus;
        events.push({
          type: 'FLOOD_TRIGGERED',
          lane,
          targetType: 'core',
          amount: coreFloodDmg
        });
        damageEnemyCore(state, coreFloodDmg, events, 'flood');
      }
    }
  }

  if (state.result) return trickleLanes;

  // v2.1: 涓流(1)與暢流(2)不衰減；洪流(3)結算後降回 1
  for (const lane of LANES) {
    const laneObj = state.lanes[lane];
    if (laneObj.waterLevel === 3 && !laneHasPreventDecay(laneObj)) {
      adjustWaterLevel(state, lane, -2, events);
    }
  }

  return trickleLanes;
}
