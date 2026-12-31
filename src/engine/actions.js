import { discardSelectedCard, performAttack, playCard, useHeroSkill } from './combat.js';
import { drawCards, executeEffects } from './effects.js';
import { executeEnemyTurn, generateEnemyIntents } from './enemyAi.js';
import {
  DRAW_PER_TURN,
  LANES,
  adjustWaterLevel,
  damageEnemyCore,
  divertWater,
  getWaterIncome,
  hasRelic,
  resolveEndOfTurnWater,
  resolvePollutionDamage,
  resolveTrickleHealing
} from './water.js';

function cloneState(state) {
  return structuredClone(state);
}

function endPlayerTurn(state, events) {
  if (state.result) throw new Error('Battle has already ended');
  if (state.pendingDiscard > 0) throw new Error('Must discard a card before ending turn');

  events.push({ type: 'TURN_ENDED', turn: state.turn });

  const kept = [];
  for (const card of state.hand) {
    if ((card.keywords || []).includes('保留')) {
      kept.push(card);
    } else {
      state.discardPile.push(card);
      events.push({ type: 'CARD_DISCARDED', cardId: card.id, instanceId: card.instanceId });
    }
  }
  state.hand = kept;

  const carriedWater = hasRelic(state, 'reservoir') && state.water > 0 ? 1 : 0;

  const trickleLanes = resolveEndOfTurnWater(state, events);
  if (state.result) return;

  state.phase = 'enemy';
  executeEnemyTurn(state, events, state.enemyCatalog || []);
  if (state.result) return;

  // Trickle (涓流) healing & pollution damage resolve after enemy attacks
  if (trickleLanes.length > 0) {
    resolveTrickleHealing(state, trickleLanes, events);
  }
  resolvePollutionDamage(state, events);
  if (state.result) return;

  state.turn += 1;
  state.phase = 'player';
  state.hero.skillUsedThisTurn = false;
  state.freeDivertsLeft = 0;
  state.freeInterceptLeft = 0;
  state.cardCostModifier = state.nextTurnCostModifier || 0;
  state.nextTurnCostModifier = 0;

  for (const lane of LANES) {
    for (const slot of ['downstream', 'upstream']) {
      const unit = state.lanes[lane].playerSlots[slot];
      if (!unit) continue;
      unit.summonedThisTurn = false;
      unit.hasAttacked = false;
      unit.extraAttackUsed = false;
      unit.tempAtkBonus = 0;
      unit.tempHaste = false;
    }
  }

  const income = getWaterIncome(state.turn);
  state.water = income + carriedWater;
  state.maxWater = income;
  events.push({ type: 'TURN_STARTED', turn: state.turn, water: state.water });

  // v2.1 漲潮機制：第 8 回合預警，第 9 回合起每回合全水道 +1 且敵核心受遞增傷害
  if (state.turn === 8) {
    events.push({ type: 'HIGH_TIDE_WARNING', turn: 8 });
  } else if (state.turn >= 9) {
    for (const l of LANES) {
      adjustWaterLevel(state, l, 1, events);
    }
    const tideDmg = state.turn - 8;
    events.push({ type: 'HIGH_TIDE_TRIGGERED', turn: state.turn, coreDamage: tideDmg });
    damageEnemyCore(state, tideDmg, events, 'high_tide');
    if (state.result) return;
  }

  // Trigger turn_start & turn_start_flowing effects
  for (const lane of LANES) {
    const laneObj = state.lanes[lane];
    for (const slot of ['downstream', 'upstream']) {
      const unit = laneObj.playerSlots[slot];
      if (!unit) continue;
      const startEffects = (unit.effects || []).filter((e) => e.trigger === 'turn_start');
      if (startEffects.length > 0) {
        executeEffects(state, startEffects, { lane, slot, unit }, events);
      }
      if (!laneObj.polluted && laneObj.waterLevel >= 2) {
        const flowStartEffects = (unit.effects || []).filter(
          (e) => e.trigger === 'turn_start_flowing'
        );
        if (flowStartEffects.length > 0) {
          executeEffects(state, flowStartEffects, { lane, slot, unit }, events);
        }
      }
    }
  }

  drawCards(state, DRAW_PER_TURN, events);
  generateEnemyIntents(state);
}

export function dispatch(prevState, action) {
  const state = cloneState(prevState);
  const events = [];

  switch (action.type) {
    case 'DIVERT_WATER':
      divertWater(state, action.lane, events);
      break;
    case 'PLAY_CARD':
      playCard(state, action.handIndex, action.target, events);
      break;
    case 'DISCARD_CARD':
      discardSelectedCard(state, action.handIndex, events);
      break;
    case 'ATTACK':
      performAttack(state, action.lane, action.slot, action.target, events);
      break;
    case 'USE_HERO_SKILL':
      useHeroSkill(state, action.lane, events);
      break;
    case 'END_TURN':
      endPlayerTurn(state, events);
      break;
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }

  return { state, events };
}
