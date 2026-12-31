import { pickRandom, shuffleWithState } from './prng.js';
import {
  LANES,
  MAX_HAND_SIZE,
  adjustWaterLevel,
  cleanseLane,
  damageEnemyCore,
  damageUnit,
  setWaterLevel
} from './water.js';

export function drawCards(state, count, events) {
  for (let i = 0; i < count; i++) {
    if (state.drawPile.length === 0) {
      if (state.discardPile.length === 0) break;
      state.drawPile = shuffleWithState(state, state.discardPile);
      state.discardPile = [];
      events.push({ type: 'DECK_RESHUFFLED', count: state.drawPile.length });
    }
    const card = state.drawPile.shift();
    if (state.hand.length >= MAX_HAND_SIZE) {
      state.discardPile.push(card);
      events.push({ type: 'CARD_BURNED', cardId: card.id, instanceId: card.instanceId });
    } else {
      state.hand.push(card);
      events.push({ type: 'CARD_DRAWN', cardId: card.id, instanceId: card.instanceId });
    }
  }
}

export function triggerOnCleanseUnits(state, events) {
  for (const lane of LANES) {
    for (const slot of ['downstream', 'upstream']) {
      const unit = state.lanes[lane].playerSlots[slot];
      if (!unit) continue;
      for (const eff of unit.effects || []) {
        if (eff.trigger === 'on_cleanse' && eff.type === 'draw_and_water') {
          drawCards(state, eff.draw, events);
          state.water += eff.water;
          events.push({ type: 'WATER_GAINED', amount: eff.water, source: 'master_purifier' });
        }
      }
    }
  }
}

export function executeEffects(state, effects, context, events) {
  for (const effect of effects) {
    switch (effect.type) {
      case 'water_level': {
        const lane =
          effect.target === 'self_lane'
            ? context.lane
            : context.target?.effectLane || context.target?.lane;
        if (!lane) throw new Error('water_level effect requires a target lane');
        adjustWaterLevel(state, lane, effect.value, events);
        break;
      }
      case 'water_level_two_lanes': {
        const lanes = context.target?.lanes;
        if (!Array.isArray(lanes) || lanes.length !== 2 || lanes[0] === lanes[1]) {
          throw new Error('water_level_two_lanes requires 2 distinct lanes');
        }
        adjustWaterLevel(state, lanes[0], effect.value, events);
        adjustWaterLevel(state, lanes[1], effect.value, events);
        break;
      }
      case 'water_level_all': {
        for (const l of LANES) {
          adjustWaterLevel(state, l, effect.value, events);
        }
        break;
      }
      case 'water_level_random': {
        const chosen = pickRandom(state, LANES);
        adjustWaterLevel(state, chosen, effect.value, events);
        break;
      }
      case 'set_water_level': {
        const lane = context.target?.lane;
        if (!lane) throw new Error('set_water_level requires a target lane');
        setWaterLevel(state, lane, effect.value, events);
        break;
      }
      case 'draw': {
        drawCards(state, effect.value, events);
        break;
      }
      case 'draw_if_dry': {
        const laneObj = state.lanes[context.lane];
        if (laneObj.waterLevel === 0) {
          drawCards(state, effect.value, events);
        }
        break;
      }
      case 'discard_select': {
        if (state.hand.length > 0) {
          state.pendingDiscard = (state.pendingDiscard || 0) + effect.value;
          events.push({ type: 'DISCARD_REQUIRED', count: state.pendingDiscard });
        }
        break;
      }
      case 'cleanse': {
        const lane = effect.target === 'self_lane' ? context.lane : context.target?.lane;
        if (!lane) throw new Error('cleanse effect requires a target lane');
        cleanseLane(state, lane, events, () => triggerOnCleanseUnits(state, events));
        break;
      }
      case 'cleanse_all': {
        for (const l of LANES) {
          cleanseLane(state, l, events, () => triggerOnCleanseUnits(state, events));
        }
        break;
      }
      case 'heal': {
        const target = context.target;
        if (!target) throw new Error('heal effect requires a target');
        if (target.type === 'hero') {
          const healed = Math.min(effect.value, state.hero.maxHp - state.hero.hp);
          state.hero.hp += healed;
          events.push({ type: 'HERO_HEALED', amount: healed, remainingHp: state.hero.hp });
        } else if (target.type === 'friendly_unit') {
          const unit = state.lanes[target.lane]?.playerSlots[target.slot];
          if (!unit) throw new Error('Target friendly unit not found');
          const healed = Math.min(effect.value, unit.maxHp - unit.hp);
          unit.hp += healed;
          events.push({
            type: 'UNIT_HEALED',
            side: 'player',
            lane: target.lane,
            slot: target.slot,
            unitId: unit.instanceId,
            amount: healed,
            remainingHp: unit.hp,
            source: 'spell'
          });
        } else {
          throw new Error(`Invalid heal target type: ${target.type}`);
        }
        break;
      }
      case 'heal_hero': {
        const healed = Math.min(effect.value, state.hero.maxHp - state.hero.hp);
        state.hero.hp += healed;
        events.push({ type: 'HERO_HEALED', amount: healed, remainingHp: state.hero.hp });
        break;
      }
      case 'heal_all_friendly_units': {
        for (const l of LANES) {
          for (const s of ['downstream', 'upstream']) {
            const unit = state.lanes[l].playerSlots[s];
            if (!unit || unit.hp >= unit.maxHp) continue;
            const healed = Math.min(effect.value, unit.maxHp - unit.hp);
            unit.hp += healed;
            events.push({
              type: 'UNIT_HEALED',
              side: 'player',
              lane: l,
              slot: s,
              unitId: unit.instanceId,
              amount: healed,
              remainingHp: unit.hp,
              source: 'spell'
            });
          }
        }
        break;
      }
      case 'buff_hp': {
        const lane = context.target?.lane;
        if (!lane) throw new Error('buff_hp effect requires a target lane');
        const laneObj = state.lanes[lane];
        for (const slot of ['downstream', 'upstream']) {
          const unit = laneObj.playerSlots[slot];
          if (!unit) continue;
          unit.maxHp += effect.value;
          unit.hp += effect.value;
          events.push({
            type: 'UNIT_BUFFED',
            side: 'player',
            lane,
            slot,
            unitId: unit.instanceId,
            hpDelta: effect.value
          });
        }
        break;
      }
      case 'damage_by_water_level': {
        const target = context.target;
        if (target?.type !== 'enemy_unit') {
          throw new Error('damage_by_water_level requires an enemy_unit target');
        }
        const dmg = state.lanes[target.lane].waterLevel + effect.base;
        damageUnit(state, 'enemy', target.lane, target.slot, dmg, events, 'spell');
        break;
      }
      case 'free_divert': {
        state.freeDivertsLeft = (state.freeDivertsLeft || 0) + effect.value;
        events.push({ type: 'FREE_DIVERT_GRANTED', amount: effect.value });
        break;
      }
      case 'temp_atk_all_friendly': {
        for (const l of LANES) {
          for (const s of ['downstream', 'upstream']) {
            const u = state.lanes[l].playerSlots[s];
            if (u) u.tempAtkBonus = (u.tempAtkBonus || 0) + effect.value;
          }
        }
        break;
      }
      case 'all_wet_buff_and_haste': {
        const allWet = LANES.every((l) => state.lanes[l].waterLevel > 0);
        if (allWet && context.unit) {
          context.unit.atk += effect.atk;
          context.unit.tempHaste = true;
        }
        break;
      }
      case 'gain_water': {
        state.water += effect.value;
        events.push({ type: 'WATER_GAINED', amount: effect.value, source: 'card' });
        break;
      }
      case 'drain_and_gain_water': {
        const lane = effect.target === 'self_lane' ? context.lane : context.target?.lane;
        if (!lane) throw new Error('drain_and_gain_water requires a target lane');
        const prev = state.lanes[lane].waterLevel;
        if (prev > 0) {
          adjustWaterLevel(state, lane, effect.value ?? -1, events);
          const gained = effect.gain ?? 1;
          state.water += gained;
          events.push({ type: 'WATER_GAINED', amount: gained, source: 'card' });
        }
        break;
      }
      case 'damage_enemy_unit': {
        const target = context.target;
        if (target?.type !== 'enemy_unit') {
          throw new Error('damage_enemy_unit requires an enemy_unit target');
        }
        damageUnit(state, 'enemy', target.lane, target.slot, effect.value, events, 'spell');
        break;
      }
      case 'temp_atk_lane_friendly': {
        const lane = context.target?.lane || context.lane;
        if (!lane) throw new Error('temp_atk_lane_friendly requires a target lane');
        for (const s of ['downstream', 'upstream']) {
          const u = state.lanes[lane].playerSlots[s];
          if (u) u.tempAtkBonus = (u.tempAtkBonus || 0) + effect.value;
        }
        break;
      }
      case 'damage_lane_enemies': {
        const lane = context.target?.lane || context.lane;
        if (!lane) throw new Error('damage_lane_enemies requires a target lane');
        for (const s of ['downstream', 'upstream']) {
          if (state.lanes[lane].enemySlots[s]) {
            damageUnit(state, 'enemy', lane, s, effect.value, events, 'spell');
          }
        }
        break;
      }
      case 'damage_all_enemies': {
        for (const l of LANES) {
          for (const s of ['downstream', 'upstream']) {
            if (state.lanes[l].enemySlots[s]) {
              damageUnit(state, 'enemy', l, s, effect.value, events, 'spell');
            }
          }
        }
        break;
      }
      case 'damage_core': {
        damageEnemyCore(state, effect.value, events, 'card');
        break;
      }
      case 'move_enemy_adjacent': {
        const target = context.target;
        if (target?.type !== 'enemy_unit') {
          throw new Error('move_enemy_adjacent requires an enemy_unit target');
        }
        const idx = LANES.indexOf(target.lane);
        const adj = [LANES[idx - 1], LANES[idx + 1]].filter(
          (l) => l && !state.lanes[l].enemySlots[target.slot]
        );
        if (adj.length === 0) throw new Error('相鄰水道相同位置皆已被佔據');
        const destLane =
          target.toLane && adj.includes(target.toLane) ? target.toLane : adj[0];
        const unit = state.lanes[target.lane].enemySlots[target.slot];
        state.lanes[target.lane].enemySlots[target.slot] = null;
        state.lanes[destLane].enemySlots[target.slot] = unit;
        if (unit.intent) {
          if (
            unit.intent.type === 'attack' ||
            unit.intent.type === 'attack_and_heal_core' ||
            unit.intent.type === 'guard' ||
            unit.intent.type === 'summon' ||
            unit.intent.type === 'raise_price'
          ) {
            unit.intent.targetLane = destLane;
          }
          if (unit.intent.type === 'attack' || unit.intent.type === 'attack_and_heal_core') {
            const dryBonus = state.lanes[destLane].waterLevel === 0 ? 1 : 0;
            const liveAtk = Math.max(0, (unit.atk || 0) + dryBonus);
            unit.intent.value = liveAtk;
            unit.intent.label =
              unit.intent.type === 'attack'
                ? `攻擊 ${liveAtk}`
                : `攻擊 ${liveAtk}／回核 ${unit.intent.heal || 2}`;
          }
        }
        events.push({
          type: 'UNIT_MOVED',
          side: 'enemy',
          fromLane: target.lane,
          fromSlot: target.slot,
          toLane: destLane,
          toSlot: target.slot,
          unitId: unit.instanceId
        });
        break;
      }
      case 'drain_to_zero_gain_water': {
        const lane = context.target?.lane || context.lane;
        if (!lane) throw new Error('drain_to_zero_gain_water requires a target lane');
        const prev = state.lanes[lane].waterLevel;
        if (prev > 0) {
          setWaterLevel(state, lane, 0, events);
          state.water += prev;
          events.push({ type: 'WATER_GAINED', amount: prev, source: 'card' });
        }
        break;
      }
      case 'drain_to_zero_damage_lane': {
        const lane = context.target?.lane || context.lane;
        if (!lane) throw new Error('drain_to_zero_damage_lane requires a target lane');
        const prev = state.lanes[lane].waterLevel;
        if (prev > 0) {
          setWaterLevel(state, lane, 0, events);
        }
        const dmg = prev + (effect.base || 0);
        for (const s of ['downstream', 'upstream']) {
          if (state.lanes[lane].enemySlots[s]) {
            damageUnit(state, 'enemy', lane, s, dmg, events, 'spell');
          }
        }
        break;
      }
      case 'free_intercept': {
        state.freeInterceptLeft = (state.freeInterceptLeft || 0) + effect.value;
        events.push({ type: 'FREE_INTERCEPT_GRANTED', amount: effect.value });
        break;
      }
      case 'destroy_enemy_building': {
        for (const l of LANES) {
          for (const s of ['downstream', 'upstream']) {
            const enemy = state.lanes[l].enemySlots[s];
            if (enemy && enemy.type === 'building') {
              damageUnit(state, 'enemy', l, s, enemy.hp + 99, events, 'battlecry');
              return;
            }
          }
        }
        break;
      }
      case 'all_lanes_drain_draw_on_dry': {
        let dryCount = 0;
        for (const l of LANES) {
          const prev = state.lanes[l].waterLevel;
          adjustWaterLevel(state, l, -1, events);
          if (prev > 0 && state.lanes[l].waterLevel === 0) {
            dryCount += 1;
          }
        }
        if (dryCount > 0) {
          drawCards(state, dryCount * effect.value, events);
        }
        break;
      }
      default:
        throw new Error(`Unsupported effect type: ${effect.type}`);
    }
  }
}
