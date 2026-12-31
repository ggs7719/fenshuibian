import { executeEffects, triggerOnCleanseUnits } from './effects.js';
import {
  LANES,
  adjustWaterLevel,
  cleanseLane,
  damageEnemyCore,
  damageUnit,
  getHeroSkillCost
} from './water.js';

export function getUnitEffectiveAtk(unit, laneState, state = null) {
  let atk = unit.atk + (unit.tempAtkBonus || 0);
  if (!laneState.polluted && laneState.waterLevel >= 2) {
    atk += 1; // 暢流
    for (const eff of unit.effects || []) {
      if (eff.trigger === 'flowing' && eff.type === 'buff_atk') {
        atk += eff.value;
      }
      if (laneState.waterLevel === 3 && eff.trigger === 'flooding' && eff.type === 'buff_atk') {
        atk += eff.value;
      }
    }
  }
  if (laneState.waterLevel === 0) {
    for (const eff of unit.effects || []) {
      if (eff.trigger === 'dry' && eff.type === 'buff_atk') {
        atk += eff.value;
      }
    }
  }
  // 刀旗手: 其他速攻單位攻擊 +1
  if (state && (unit.keywords || []).includes('速攻')) {
    for (const l of LANES) {
      for (const s of ['downstream', 'upstream']) {
        const ally = state.lanes[l]?.playerSlots[s];
        if (!ally || ally.instanceId === unit.instanceId) continue;
        for (const eff of ally.effects || []) {
          if (eff.trigger === 'aura' && eff.type === 'buff_other_haste_atk') {
            atk += eff.value;
          }
        }
      }
    }
  }
  return atk;
}

export function hasUnitHaste(unit, laneState) {
  if (!unit) return false;
  if (unit.tempHaste || (unit.keywords || []).includes('速攻')) return true;
  if (laneState && !laneState.polluted && laneState.waterLevel >= 2) {
    if ((unit.effects || []).some((e) => e.trigger === 'flowing' && e.type === 'grant_haste')) {
      return true;
    }
    if (
      laneState.waterLevel === 3 &&
      (unit.effects || []).some((e) => e.trigger === 'flooding' && e.type === 'grant_haste')
    ) {
      return true;
    }
  }
  if (laneState && laneState.waterLevel === 0) {
    if ((unit.effects || []).some((e) => e.trigger === 'dry' && e.type === 'grant_haste')) {
      return true;
    }
  }
  return false;
}

export function canUnitAttack(unit, laneState) {
  if (!unit || unit.type === 'building' || unit.hasAttacked) return false;
  if (laneState && getUnitEffectiveAtk(unit, laneState) <= 0) return false;
  if (unit.summonedThisTurn && !hasUnitHaste(unit, laneState)) {
    return false;
  }
  return true;
}

export function getLegalAttackTargets(state, attackerLane, attackerSlot) {
  const laneObj = state.lanes[attackerLane];
  const unit = laneObj?.playerSlots[attackerSlot];
  if (!canUnitAttack(unit, laneObj)) return [];

  const isRanged = (unit.keywords || []).includes('遠程');
  const lanesToCheck = isRanged ? LANES : [attackerLane];
  const targets = [];
  let canHitCore = false;

  for (const lane of lanesToCheck) {
    const enemySlots = state.lanes[lane].enemySlots;
    if (enemySlots.downstream) {
      targets.push({
        type: 'enemy_unit',
        lane,
        slot: 'downstream',
        unitId: enemySlots.downstream.instanceId
      });
    } else if (enemySlots.upstream) {
      targets.push({
        type: 'enemy_unit',
        lane,
        slot: 'upstream',
        unitId: enemySlots.upstream.instanceId
      });
    } else {
      canHitCore = true;
    }
  }

  if (canHitCore) {
    targets.push({ type: 'enemy_core' });
  }
  return targets;
}

export function moveUnit(state, side, fromLane, fromSlot, toLane, toSlot, events) {
  const fromSlots =
    side === 'player' ? state.lanes[fromLane].playerSlots : state.lanes[fromLane].enemySlots;
  const toSlots =
    side === 'player' ? state.lanes[toLane].playerSlots : state.lanes[toLane].enemySlots;
  const unit = fromSlots[fromSlot];
  if (!unit) throw new Error('No unit to move');
  if (toSlots[toSlot]) throw new Error('Destination slot is occupied');

  fromSlots[fromSlot] = null;
  toSlots[toSlot] = unit;
  events.push({
    type: 'UNIT_MOVED',
    side,
    fromLane,
    fromSlot,
    toLane,
    toSlot,
    unitId: unit.instanceId
  });

  if (fromLane !== toLane && (unit.keywords || []).includes('沖刷')) {
    const onMoveEffects = (unit.effects || []).filter((e) => e.trigger === 'on_move');
    if (onMoveEffects.length > 0) {
      executeEffects(state, onMoveEffects, { lane: toLane, slot: toSlot, unit }, events);
    }
  }
}

export function performAttack(state, attackerLane, attackerSlot, target, events) {
  if (state.result) throw new Error('Battle has already ended');
  const laneObj = state.lanes[attackerLane];
  if (!laneObj) throw new Error(`Invalid lane: ${attackerLane}`);
  const attacker = laneObj.playerSlots[attackerSlot];
  if (!attacker) throw new Error('No unit in specified slot');
  if (!canUnitAttack(attacker, laneObj)) throw new Error('Unit cannot attack this turn');

  const legalTargets = getLegalAttackTargets(state, attackerLane, attackerSlot);
  const isLegal = legalTargets.some((t) => {
    if (t.type !== target?.type) return false;
    if (t.type === 'enemy_core') return true;
    return t.lane === target.lane && t.slot === target.slot;
  });
  if (!isLegal) {
    if (
      target?.type === 'enemy_core' &&
      (laneObj.enemySlots.downstream || laneObj.enemySlots.upstream)
    ) {
      throw new Error('所在水道尚有敵方單位阻擋，須先擊破同水道敵人（或由空渠攻擊水閘）。');
    }
    throw new Error('只能攻擊同水道的敵方前排單位（空渠且無單位阻擋時才可攻擊水閘）。');
  }

  const atk = getUnitEffectiveAtk(attacker, laneObj, state);
  attacker.hasAttacked = true;

  events.push({
    type: 'UNIT_ATTACKED',
    lane: attackerLane,
    slot: attackerSlot,
    unitId: attacker.instanceId,
    target,
    damage: atk
  });

  if (target.type === 'enemy_core') {
    damageEnemyCore(state, atk, events, 'unit_attack');
  } else {
    const killed = damageUnit(state, 'enemy', target.lane, target.slot, atk, events, 'unit_attack');
    if (
      killed &&
      !state.result &&
      !attacker.extraAttackUsed &&
      (attacker.effects || []).some((e) => e.trigger === 'on_kill' && e.type === 'refresh_attack')
    ) {
      attacker.hasAttacked = false;
      attacker.extraAttackUsed = true;
      events.push({
        type: 'EXTRA_ATTACK_GRANTED',
        lane: attackerLane,
        slot: attackerSlot,
        unitId: attacker.instanceId
      });
    }
  }
}

export function getCardEffectiveCost(state, card, targetLane = null) {
  let cost = Math.max(0, card.cost + (state.cardCostModifier || 0));
  if (card.type === 'unit' && targetLane && state.lanes[targetLane]) {
    const laneObj = state.lanes[targetLane];
    if (!laneObj.polluted && laneObj.waterLevel >= 2) {
      cost = Math.max(0, cost - 1);
    }
  }
  return cost;
}

export function playCard(state, handIndex, target, events) {
  if (state.result) throw new Error('Battle has already ended');
  if (state.pendingDiscard > 0) throw new Error('Must discard a card first');
  if (handIndex < 0 || handIndex >= state.hand.length) {
    throw new Error('Invalid hand index');
  }
  const card = state.hand[handIndex];
  const targetLane = card.type === 'unit' ? target?.lane : null;
  const baseCost = getCardEffectiveCost(state, card, null);
  const effectiveCost = getCardEffectiveCost(state, card, targetLane);
  if (state.water < effectiveCost) {
    throw new Error('Not enough water to play card');
  }

  if (card.type === 'unit' || card.type === 'building') {
    const lane = target?.lane;
    const slot = target?.slot;
    if (!LANES.includes(lane) || (slot !== 'upstream' && slot !== 'downstream')) {
      throw new Error('Unit/building must target a valid lane and slot');
    }
    if (state.lanes[lane].playerSlots[slot]) {
      throw new Error('Target slot is already occupied');
    }

    state.water -= effectiveCost;
    state.hand.splice(handIndex, 1);

    const unit = {
      instanceId: `p_unit_${state.nextInstanceId++}`,
      cardId: card.id,
      faction: card.faction || 'neutral',
      type: card.type,
      name: card.name,
      atk: card.atk || 0,
      hp: card.hp,
      maxHp: card.hp,
      keywords: [...(card.keywords || [])],
      effects: [...(card.effects || [])],
      summonedThisTurn: true,
      hasAttacked: false,
      tempAtkBonus: 0,
      tempHaste: false
    };

    state.lanes[lane].playerSlots[slot] = unit;
    events.push({
      type: 'CARD_PLAYED',
      cardId: card.id,
      cardName: card.name,
      instanceId: card.instanceId,
      cost: effectiveCost,
      discounted: effectiveCost < baseCost,
      target
    });
    events.push({
      type: 'UNIT_SUMMONED',
      side: 'player',
      lane,
      slot,
      unitId: unit.instanceId,
      name: unit.name
    });

    const battlecryEffects = (card.effects || []).filter((e) => e.trigger === 'battlecry');
    if (battlecryEffects.length > 0) {
      executeEffects(state, battlecryEffects, { lane, slot, unit, target }, events);
    }
  } else if (card.type === 'spell') {
    const castEffects = (card.effects || []).filter((e) => !e.trigger || e.trigger === 'cast');
    validateSpellTarget(state, castEffects, target);

    state.water -= effectiveCost;
    state.hand.splice(handIndex, 1);

    events.push({
      type: 'CARD_PLAYED',
      cardId: card.id,
      cardName: card.name,
      instanceId: card.instanceId,
      cost: effectiveCost,
      discounted: effectiveCost < baseCost,
      target
    });

    executeEffects(state, castEffects, { target }, events);
    state.discardPile.push(card);
  } else {
    throw new Error(`Unsupported card type: ${card.type}`);
  }
}

export function discardSelectedCard(state, handIndex, events) {
  if (!state.pendingDiscard || state.pendingDiscard <= 0) {
    throw new Error('No discard pending');
  }
  if (handIndex < 0 || handIndex >= state.hand.length) {
    throw new Error('Invalid hand index to discard');
  }
  const [card] = state.hand.splice(handIndex, 1);
  state.discardPile.push(card);
  state.pendingDiscard -= 1;
  events.push({ type: 'CARD_DISCARDED', cardId: card.id, instanceId: card.instanceId });
}

function validateSpellTarget(state, effects, target) {
  for (const eff of effects) {
    if (
      eff.target === 'selected_lane' ||
      eff.target === 'selected_lane_friendly_units'
    ) {
      if (!LANES.includes(target?.lane)) {
        throw new Error('Spell requires a valid lane target');
      }
    } else if (eff.type === 'water_level_two_lanes') {
      if (
        !Array.isArray(target?.lanes) ||
        target.lanes.length !== 2 ||
        target.lanes[0] === target.lanes[1] ||
        !target.lanes.every((l) => LANES.includes(l))
      ) {
        throw new Error('Spell requires 2 distinct valid lanes');
      }
    } else if (eff.target === 'enemy_unit') {
      if (
        target?.type !== 'enemy_unit' ||
        !LANES.includes(target.lane) ||
        !state.lanes[target.lane].enemySlots[target.slot]
      ) {
        throw new Error('Spell requires an existing enemy unit target');
      }
      if (eff.type === 'move_enemy_adjacent') {
        const idx = LANES.indexOf(target.lane);
        const adj = [LANES[idx - 1], LANES[idx + 1]].filter(Boolean);
        const hasEmpty = adj.some((l) => !state.lanes[l].enemySlots[target.slot]);
        if (!hasEmpty) {
          throw new Error('相鄰水道相同位置皆已被佔據');
        }
      }
    } else if (eff.target === 'hero_or_friendly_unit') {
      if (target?.type === 'hero') continue;
      if (
        target?.type === 'friendly_unit' &&
        LANES.includes(target.lane) &&
        state.lanes[target.lane].playerSlots[target.slot]
      ) {
        continue;
      }
      throw new Error('Spell requires hero or an existing friendly unit as target');
    }
  }
}

export function useHeroSkill(state, lane, events) {
  if (state.result) throw new Error('Battle has already ended');
  if (state.hero.skillUsedThisTurn) throw new Error('Hero skill already used this turn');
  const cost = getHeroSkillCost(state);
  if (state.water < cost) throw new Error('Not enough water for hero skill');
  if (!LANES.includes(lane)) throw new Error(`Invalid lane: ${lane}`);

  if (state.hero?.faction === 'pirate') {
    if ((state.freeInterceptLeft || 0) > 0 && cost === 0) {
      state.freeInterceptLeft -= 1;
    } else {
      state.water -= cost;
    }
    state.hero.skillUsedThisTurn = true;
    events.push({ type: 'HERO_SKILL_USED', lane, cost });
    const prevLevel = state.lanes[lane].waterLevel;
    adjustWaterLevel(state, lane, -1, events);
    if (prevLevel > 0 && state.lanes[lane].waterLevel === 0) {
      damageEnemyCore(state, 1, events, 'hero_skill');
    }
    return;
  }

  state.water -= cost;
  state.hero.skillUsedThisTurn = true;

  events.push({ type: 'HERO_SKILL_USED', lane, cost });
  cleanseLane(state, lane, events, () => triggerOnCleanseUnits(state, events));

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
      source: 'hero_skill'
    });
  }
}
