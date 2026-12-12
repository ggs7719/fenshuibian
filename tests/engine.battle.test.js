import { describe, expect, it } from 'vitest';
import cardsData from '../src/data/cards.json';
import enemiesData from '../src/data/enemies.json';
import {
  canUnitAttack,
  createBattle,
  dispatch,
  getLegalAttackTargets,
  getUnitEffectiveAtk,
  getWaterIncome
} from '../src/engine/index.js';

function setupTutorialBattle(seed = 42) {
  return createBattle({
    seed,
    deckCardIds: cardsData.starterDeck,
    encounter: enemiesData.encounters[0],
    cardCatalog: cardsData.cards,
    enemyCatalog: enemiesData.enemies
  }).state;
}

describe('分水汴 Engine - Milestone 1 Core Rules', () => {
  it('follows the approved water income curve (3,3,4,4,5,5,6)', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8].map(getWaterIncome)).toEqual([3, 3, 4, 4, 5, 5, 6, 6]);

    let state = setupTutorialBattle();
    expect(state.water).toBe(3);

    for (let t = 2; t <= 7; t++) {
      state = dispatch(state, { type: 'END_TURN' }).state;
      expect(state.turn).toBe(t);
      expect(state.water).toBe(getWaterIncome(t));
    }
  });

  it('diverts water up to cap 3, spends 1 water, and decays by 1 at end of turn', () => {
    let state = setupTutorialBattle();
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;

    expect(state.water).toBe(0);
    expect(state.lanes.mid.waterLevel).toBe(3);

    // Cannot divert without water
    expect(() => dispatch(state, { type: 'DIVERT_WATER', lane: 'north' })).toThrow();

    // Next turn, give water and verify cap at 3
    state.water = 2;
    expect(() => dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' })).toThrow();

    // End turn decays mid from 3 -> 1 (and triggers flood on empty mid lane -> core 12 -> 10)
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.lanes.mid.waterLevel).toBe(1);
    expect(state.enemyCore.hp).toBe(10);
  });

  it('resolves trickle heal (Lv1), flowing ATK bonus (Lv2), and flood damage (Lv3)', () => {
    let state = setupTutorialBattle();
    // Place an apprentice on mid downstream with 1 HP missing
    const apprenticeIdx = state.hand.findIndex((c) => c.id === 'canal_apprentice');
    expect(apprenticeIdx).toBeGreaterThanOrEqual(0);
    state = dispatch(state, {
      type: 'PLAY_CARD',
      handIndex: apprenticeIdx,
      target: { lane: 'mid', slot: 'downstream' }
    }).state;
    state.lanes.mid.playerSlots.downstream.hp = 1;

    // Lv1 Trickle heals 1 HP at end of turn
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.lanes.mid.playerSlots.downstream.hp).toBe(2);

    // Lv2 Flowing gives +1 (暢流) +1 (順流) = 4 ATK
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    expect(getUnitEffectiveAtk(state.lanes.mid.playerSlots.downstream, state.lanes.mid)).toBe(4);

    // Lv3 Flood on north lane hits enemy downstream unit (5 HP -> 2 HP)
    state.water = 3;
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'north' }).state;
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'north' }).state;
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'north' }).state;
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.lanes.north.enemySlots.downstream.hp).toBe(2);
  });

  it('negates water effects and damages friendly units when polluted, and cleanses via hero skill', () => {
    let state = setupTutorialBattle();
    const apprenticeIdx = state.hand.findIndex((c) => c.id === 'canal_apprentice');
    state = dispatch(state, {
      type: 'PLAY_CARD',
      handIndex: apprenticeIdx,
      target: { lane: 'mid', slot: 'downstream' }
    }).state;
    state.lanes.mid.waterLevel = 2;
    state.lanes.mid.polluted = true;

    // Pollution negates 暢流 + 順流 (+0 instead of +2)
    expect(getUnitEffectiveAtk(state.lanes.mid.playerSlots.downstream, state.lanes.mid)).toBe(2);

    // End turn deals 1 pollution damage to friendly unit (2 -> 1 HP)
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.lanes.mid.playerSlots.downstream.hp).toBe(1);

    // Hero skill 淨渠 (2 water, once per turn) cleanses and heals 1 HP (1 -> 2 HP)
    state = dispatch(state, { type: 'USE_HERO_SKILL', lane: 'mid' }).state;
    expect(state.lanes.mid.polluted).toBe(false);
    expect(state.lanes.mid.playerSlots.downstream.hp).toBe(2);
    expect(state.hero.skillUsedThisTurn).toBe(true);
    expect(() => dispatch(state, { type: 'USE_HERO_SKILL', lane: 'mid' })).toThrow();
  });

  it('enforces summon slot occupancy, summoning sickness, attack priority, and ranged keyword', () => {
    let state = setupTutorialBattle();
    const acolyteIdx = state.hand.findIndex((c) => c.id === 'purifier_acolyte');
    const unitIdx = acolyteIdx >= 0 ? acolyteIdx : state.hand.findIndex((c) => c.id === 'canal_apprentice');
    state = dispatch(state, {
      type: 'PLAY_CARD',
      handIndex: unitIdx,
      target: { lane: 'north', slot: 'downstream' }
    }).state;
    // Ensure unit survives enemy 2 ATK hit so we can test next-turn attacking
    state.lanes.north.playerSlots.downstream.hp = 4;
    state.lanes.north.playerSlots.downstream.maxHp = 4;

    // Occupied slot cannot be used
    const nextUnit = state.hand.findIndex((c) => c.type === 'unit');
    if (nextUnit >= 0) {
      expect(() =>
        dispatch(state, {
          type: 'PLAY_CARD',
          handIndex: nextUnit,
          target: { lane: 'north', slot: 'downstream' }
        })
      ).toThrow();
    }

    // Cannot attack on summon turn
    expect(canUnitAttack(state.lanes.north.playerSlots.downstream)).toBe(false);

    // Next turn, can attack only same-lane frontmost enemy unit (not core while enemy present)
    state = dispatch(state, { type: 'END_TURN' }).state;
    const targets = getLegalAttackTargets(state, 'north', 'downstream');
    expect(targets).toHaveLength(1);
    expect(targets[0]).toMatchObject({ type: 'enemy_unit', lane: 'north', slot: 'downstream' });

    // Ranged unit in mid lane can hit north enemy, south enemy, and core (since mid is empty)
    state.lanes.mid.playerSlots.upstream = {
      instanceId: 'test_ranged',
      cardId: 'test_ranged',
      name: '守夜人',
      atk: 2,
      hp: 4,
      maxHp: 4,
      keywords: ['遠程'],
      effects: [],
      summonedThisTurn: false,
      hasAttacked: false
    };
    const rangedTargets = getLegalAttackTargets(state, 'mid', 'upstream');
    expect(rangedTargets.some((t) => t.type === 'enemy_core')).toBe(true);
    expect(rangedTargets.some((t) => t.lane === 'north')).toBe(true);
    expect(rangedTargets.some((t) => t.lane === 'south')).toBe(true);
  });

  it('triggers immediate victory on core 0 HP and defeat on hero 0 HP', () => {
    let state = setupTutorialBattle();
    state.lanes.mid.playerSlots.downstream = {
      instanceId: 'test_finisher',
      cardId: 'canal_apprentice',
      name: '守渠學徒',
      atk: 12,
      hp: 5,
      maxHp: 5,
      keywords: [],
      effects: [],
      summonedThisTurn: false,
      hasAttacked: false
    };
    const winRes = dispatch(state, {
      type: 'ATTACK',
      lane: 'mid',
      slot: 'downstream',
      target: { type: 'enemy_core' }
    });
    expect(winRes.state.result).toBe('victory');
    expect(winRes.events.some((e) => e.type === 'BATTLE_ENDED' && e.result === 'victory')).toBe(true);

    // Defeat test (2 thieves in dry lanes deal 2+1 = 3 dmg each = 6 dmg)
    let loseState = setupTutorialBattle();
    loseState.hero.hp = 6;
    const loseRes = dispatch(loseState, { type: 'END_TURN' });
    expect(loseRes.state.result).toBe('defeat');
    expect(loseRes.events.some((e) => e.type === 'BATTLE_ENDED' && e.result === 'defeat')).toBe(true);
  });

  it('resolves trickle (Lv1) healing AFTER enemy attacks', () => {
    let state = setupTutorialBattle();
    // Place 4 HP friendly unit in north where 偷水賊 attacks for 2
    state.lanes.north.playerSlots.downstream = {
      instanceId: 'test_trickle',
      cardId: 'purifier_acolyte',
      type: 'unit',
      name: '淨水侍從',
      atk: 2,
      hp: 4,
      maxHp: 4,
      keywords: [],
      effects: [],
      summonedThisTurn: false,
      hasAttacked: false
    };
    state.lanes.north.waterLevel = 1; // 涓流

    // Enemy attacks 4 -> 2, then trickle heals 2 -> 3
    const res = dispatch(state, { type: 'END_TURN' });
    expect(res.state.lanes.north.playerSlots.downstream.hp).toBe(3);
  });
});
