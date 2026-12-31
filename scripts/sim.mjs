import { readFileSync } from 'node:fs';
import {
  LANES,
  MAX_WATER_LEVEL,
  applyPostBattleRecovery,
  canUnitAttack,
  createBattle,
  createRun,
  dispatch,
  generateBattleRewards,
  getCardEffectiveCost,
  getHeroSkillCost,
  getLegalAttackTargets,
  pickEncounterForFloor,
  restHeal
} from '../src/engine/index.js';

const cardsData = JSON.parse(readFileSync(new URL('../src/data/cards.json', import.meta.url), 'utf8'));
const enemiesData = JSON.parse(readFileSync(new URL('../src/data/enemies.json', import.meta.url), 'utf8'));
const relicsData = JSON.parse(readFileSync(new URL('../src/data/relics.json', import.meta.url), 'utf8'));

const SEEDS = Array.from({ length: 100 }, (_, i) => 1000 + i * 37);
const UNLOCK_PROGRESS = { version: 1, batches: [] };

function scoreCardReward(c) {
  if (c.type === 'unit') return (c.atk || 0) + (c.hp || 0);
  if (c.type === 'building') return c.hp || 0;
  return 2; // spells
}

function findUnitSlot(state, preferWet = true) {
  const candidates = [];
  for (const lane of LANES) {
    const laneObj = state.lanes[lane];
    const hasEnemy = Boolean(laneObj.enemySlots.downstream || laneObj.enemySlots.upstream);
    const hasFriendly = Boolean(laneObj.playerSlots.downstream || laneObj.playerSlots.upstream);
    for (const slot of ['downstream', 'upstream']) {
      if (!laneObj.playerSlots[slot]) {
        const blocksEnemy = hasEnemy && !hasFriendly && slot === 'downstream';
        const score =
          (blocksEnemy ? 200 : 0) +
          (preferWet && laneObj.waterLevel >= 2 ? 80 : 0) +
          (laneObj.waterLevel === 1 ? 20 : 0) +
          (!hasEnemy ? 5 : 0);
        candidates.push({ lane, slot, score });
      }
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0] || null;
}

function playBattleWithStrategy(battleState, strategy) {
  let state = battleState;
  let guard = 0;

  while (!state.result && guard < 40) {
    guard++;

    // 1. Hero skill
    if (!state.hero.skillUsedThisTurn && state.water >= getHeroSkillCost(state)) {
      if (state.hero.faction === 'pirate') {
        const dryCandidate =
          LANES.find((l) => state.lanes[l].waterLevel === 1) ||
          LANES.find((l) => state.lanes[l].waterLevel > 0);
        if (dryCandidate) {
          state = dispatch(state, { type: 'USE_HERO_SKILL', lane: dryCandidate }).state;
        }
      } else {
        const pollutedWithUnit = LANES.find(
          (l) =>
            state.lanes[l].polluted &&
            (state.lanes[l].playerSlots.downstream || state.lanes[l].playerSlots.upstream)
        );
        if (pollutedWithUnit) {
          state = dispatch(state, { type: 'USE_HERO_SKILL', lane: pollutedWithUnit }).state;
        }
      }
    }

    // 2. Strategy: prioritize_divert -> block unblocked enemies if needed, then divert friendly lanes to Lv2, then play remaining cards
    if (strategy === 'prioritize_divert') {
      // If there is an unblocked enemy lane and we have a unit, play 1 unit to block first
      const unblockedEnemyLane = LANES.find(
        (l) =>
          (state.lanes[l].enemySlots.downstream || state.lanes[l].enemySlots.upstream) &&
          !state.lanes[l].playerSlots.downstream &&
          !state.lanes[l].playerSlots.upstream
      );
      if (unblockedEnemyLane) {
        const cheapUnitIdx = state.hand.findIndex(
          (c) => c.type === 'unit' && getCardEffectiveCost(state, c, unblockedEnemyLane) <= state.water
        );
        if (cheapUnitIdx >= 0) {
          state = dispatch(state, {
            type: 'PLAY_CARD',
            handIndex: cheapUnitIdx,
            target: { lane: unblockedEnemyLane, slot: 'downstream' }
          }).state;
        }
      }

      let diverted = true;
      while (diverted && (state.water >= 1 || state.freeDivertsLeft > 0) && !state.result) {
        diverted = false;
        const targetLane = LANES.find(
          (l) =>
            !state.lanes[l].polluted &&
            state.lanes[l].waterLevel < 2 &&
            (state.lanes[l].playerSlots.downstream || state.lanes[l].playerSlots.upstream)
        );
        if (targetLane && state.lanes[targetLane].waterLevel < MAX_WATER_LEVEL) {
          state = dispatch(state, { type: 'DIVERT_WATER', lane: targetLane }).state;
          diverted = true;
        }
      }
    }

    // 3. Greedy play cards
    let played = true;
    while (played && !state.result) {
      played = false;
      if (state.pendingDiscard > 0 && state.hand.length > 0) {
        state = dispatch(state, { type: 'DISCARD_CARD', handIndex: 0 }).state;
        played = true;
        continue;
      }

      for (let i = 0; i < state.hand.length; i++) {
        const card = state.hand[i];
        if (card.type === 'unit' || card.type === 'building') {
          const pos = findUnitSlot(state, true);
          if (!pos) continue;
          const cost = getCardEffectiveCost(state, card, pos.lane);
          if (state.water >= cost) {
            state = dispatch(state, {
              type: 'PLAY_CARD',
              handIndex: i,
              target: { lane: pos.lane, slot: pos.slot }
            }).state;
            played = true;
            break;
          }
        } else if (card.type === 'spell') {
          const cost = getCardEffectiveCost(state, card);
          if (state.water < cost) continue;
          const eff = card.effects[0];
          let target = {};
          if (eff?.target === 'selected_lane' || eff?.target === 'selected_lane_friendly_units') {
            const lane =
              LANES.find((l) => state.lanes[l].playerSlots.downstream || state.lanes[l].playerSlots.upstream) ||
              'mid';
            target = { lane };
          } else if (eff?.target === 'hero_or_friendly_unit') {
            if (state.hero.hp >= state.hero.maxHp) continue;
            target = { type: 'hero' };
          } else if (eff?.target === 'enemy_unit') {
            if (eff.type === 'move_enemy_adjacent') {
              let foundTarget = null;
              for (let li = 0; li < LANES.length && !foundTarget; li++) {
                const eLane = LANES[li];
                for (const eSlot of ['downstream', 'upstream']) {
                  if (!state.lanes[eLane].enemySlots[eSlot]) continue;
                  const adj = [LANES[li - 1], LANES[li + 1]].filter(Boolean);
                  if (adj.some((al) => !state.lanes[al].enemySlots[eSlot])) {
                    foundTarget = { type: 'enemy_unit', lane: eLane, slot: eSlot };
                    break;
                  }
                }
              }
              if (!foundTarget) continue;
              target = foundTarget;
            } else {
              const eLane = LANES.find(
                (l) => state.lanes[l].enemySlots.downstream || state.lanes[l].enemySlots.upstream
              );
              if (!eLane) continue;
              const eSlot = state.lanes[eLane].enemySlots.downstream ? 'downstream' : 'upstream';
              target = { type: 'enemy_unit', lane: eLane, slot: eSlot };
            }
          } else if (eff?.type === 'water_level_two_lanes') {
            target = { lanes: ['north', 'mid'] };
          }
          state = dispatch(state, { type: 'PLAY_CARD', handIndex: i, target }).state;
          played = true;
          break;
        }
      }
    }

    // 4. Attack with all ready units (prefer core if open, else frontmost enemy)
    for (const lane of LANES) {
      for (const slot of ['downstream', 'upstream']) {
        if (state.result) break;
        const unit = state.lanes[lane].playerSlots[slot];
        if (!canUnitAttack(unit, state.lanes[lane])) continue;
        const targets = getLegalAttackTargets(state, lane, slot);
        if (targets.length === 0) continue;
        const coreTarget = targets.find((t) => t.type === 'enemy_core');
        const chosen = coreTarget || targets[0];
        state = dispatch(state, { type: 'ATTACK', lane, slot, target: chosen }).state;
      }
    }

    if (state.result) break;
    state = dispatch(state, { type: 'END_TURN' }).state;
  }

  return {
    result: state.result || 'timeout',
    turns: state.turn,
    heroHp: state.hero.hp
  };
}

function simulateRun(seed, strategy, faction = 'purifier') {
  const starterDeck =
    faction === 'pirate' ? cardsData.pirateStarterDeck : cardsData.starterDeck;
  const run = createRun({
    seed,
    starterDeck,
    faction,
    cardCatalog: cardsData.cards
  });
  const turnCounts = [];
  let outcome = 'defeat';
  let won = false;

  for (let layerIdx = 0; layerIdx < 10; layerIdx++) {
    const layerNodes = run.map[layerIdx];
    let node;
    if (layerIdx === 0) {
      node = layerNodes[1];
    } else {
      const prevNode = run.map[layerIdx - 1].find((n) => n.id === run.currentNodeId);
      const reachable = layerNodes.filter((n) => prevNode.next.includes(n.id));
      // Prefer non-elite path if possible (battle/rest/event/shop), matching standard cautious routing
      node =
        reachable.find((n) => n.type === 'rest') ||
        reachable.find((n) => n.type === 'battle') ||
        reachable.find((n) => n.type === 'event') ||
        reachable.find((n) => n.type === 'shop') ||
        reachable[0];
    }

    run.currentLayer = node.layer;
    run.currentNodeId = node.id;

    if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
      const isBoss = node.type === 'boss';
      const isElite = node.type === 'elite';
      const encounter = isBoss
        ? enemiesData.encounters.find((e) => e.id === 'boss_luo_sandao')
        : pickEncounterForFloor(node.layer, isElite, run, enemiesData);

      const { state } = createBattle({
        seed: (run.seed + node.layer * 100 + node.col) | 0,
        deckCardIds: run.deck,
        encounter,
        cardCatalog: cardsData.cards,
        enemyCatalog: enemiesData.enemies,
        faction,
        heroHp: run.heroHp,
        heroMaxHp: run.heroMaxHp,
        relics: run.relics,
        isEliteOrBoss: isElite || isBoss
      });

      const battleRes = playBattleWithStrategy(state, strategy);
      turnCounts.push(`L${node.layer}:${battleRes.turns}回(${battleRes.result === 'victory' ? '勝' : '敗'})`);
      if (battleRes.result !== 'victory') {
        outcome = `敗於 L${node.layer}`;
        break;
      }
      run.heroHp = battleRes.heroHp;
      if (isBoss) {
        outcome = '通關勝利';
        won = true;
        break;
      }
      applyPostBattleRecovery(run, 2);
      const rewards = generateBattleRewards(run, isElite, cardsData.cards, relicsData.relics, UNLOCK_PROGRESS);
      run.tickets += rewards.tickets;
      if (rewards.cardChoices.length > 0) {
        const best = [...rewards.cardChoices].sort((a, b) => scoreCardReward(b) - scoreCardReward(a))[0];
        run.deck.push({ id: best.id, upgraded: false });
      }
      if (isElite && rewards.relicChoices.length > 0) {
        run.relics.push(rewards.relicChoices[0].id);
      }
    } else if (node.type === 'rest') {
      restHeal(run);
    } else if (node.type === 'event' || node.type === 'shop') {
      // Skip event/shop per simulation spec
    }
  }

  return {
    seed,
    strategy,
    faction,
    layer: run.currentLayer,
    won,
    outcome,
    turns: turnCounts
  };
}

function runCohort(label, faction, strategy) {
  let wins = 0;
  let reachL8 = 0;
  let maxTurns = 0;
  let totalTurns = 0;
  let battleCount = 0;
  const deathLayers = {};

  for (const seed of SEEDS) {
    const r = simulateRun(seed, strategy, faction);
    if (r.won) wins++;
    else deathLayers[`L${r.layer}`] = (deathLayers[`L${r.layer}`] || 0) + 1;
    if (r.layer >= 8) reachL8++;
    for (const t of r.turns) {
      const m = t.match(/:(\d+)回/);
      if (m) {
        const n = Number(m[1]);
        maxTurns = Math.max(maxTurns, n);
        totalTurns += n;
        battleCount++;
      }
    }
  }
  const winRate = (wins / SEEDS.length) * 100;
  const avgTurns = totalTurns / Math.max(1, battleCount);
  console.log(`\n=== ${label} (${SEEDS.length} runs) ===`);
  console.log(
    `通關率: ${winRate.toFixed(1)}% (${wins}/${SEEDS.length}) | 到達 L8+: ${reachL8}/${SEEDS.length} | 平均回合: ${avgTurns.toFixed(2)} | 最大回合: ${maxTurns}`
  );
  console.log('死亡節點分布:', deathLayers);
  return { winRate, avgTurns, deathLayers };
}

const purifierRes = runCohort('淨水師 (prioritize_divert)', 'purifier', 'prioritize_divert');
const pirateRes = runCohort('海盜 (pirate_aggro)', 'pirate', 'pirate_aggro');
const gap = Math.abs(pirateRes.winRate - purifierRes.winRate);
console.log(`\n職業通關率差距: ${gap.toFixed(1)} 個百分點${gap > 15 ? ' [⚠ 超過 15 個百分點！]' : ' [OK ≤ 15pp]'}`);
