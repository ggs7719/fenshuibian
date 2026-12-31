import { describe, expect, it } from 'vitest';
import cardsData from '../src/data/cards.json';
import enemiesData from '../src/data/enemies.json';
import relicsData from '../src/data/relics.json';
import {
  canUnitAttack,
  createBattle,
  createRun,
  dispatch,
  generateBattleRewards,
  generateMap,
  getHeroSkillCost,
  getUnitEffectiveAtk,
  moveUnit,
  unlockBatch
} from '../src/engine/index.js';

describe('分水汴 Engine - Milestone 2 Card Pool, Relics, Map & Unlocks', () => {
  it('has exact 30 reward cards (18 purifier + 12 neutral), 12 relics, and 8 common enemies', () => {
    const rewardCards = cardsData.cards.filter((c) => c.rarity !== 'starter');
    expect(rewardCards).toHaveLength(48);
    expect(rewardCards.filter((c) => c.faction === 'purifier')).toHaveLength(18);
    expect(rewardCards.filter((c) => c.faction === 'pirate')).toHaveLength(18);
    expect(rewardCards.filter((c) => c.faction === 'neutral')).toHaveLength(12);
    expect(rewardCards.filter((c) => c.unlock_batch === null)).toHaveLength(29);
    expect(rewardCards.filter((c) => c.unlock_batch === 'U1')).toHaveLength(6);
    expect(rewardCards.filter((c) => c.unlock_batch === 'U2')).toHaveLength(7);
    expect(rewardCards.filter((c) => c.unlock_batch === 'U3')).toHaveLength(6);
    expect(relicsData.relics).toHaveLength(12);
    const commonEnemies = enemiesData.enemies.filter(
      (e) => !['abacus_liu', 'wave_turner', 'luo_sandao'].includes(e.id)
    );
    expect(commonEnemies).toHaveLength(8);
  });

  it('supports M2 keywords: prevent_decay, 蓄水, 逆流, 順流劍客 haste, 建築卡, 沖刷', () => {
    const { state: init } = createBattle({
      seed: 100,
      deckCardIds: [
        'levee_mason',
        'reservoir_turtle',
        'counterflow_boat',
        'flowing_swordsman',
        'waterwheel',
        'canal_apprentice',
        'canal_apprentice',
        'canal_apprentice',
        'canal_apprentice',
        'canal_apprentice'
      ],
      encounter: enemiesData.encounters[0],
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies
    });

    // Put 水車 (building) in mid upstream, 築堤匠 in mid downstream
    let state = init;
    state.water = 10;
    const wheelIdx = state.hand.findIndex((c) => c.id === 'waterwheel');
    if (wheelIdx >= 0) {
      state = dispatch(state, {
        type: 'PLAY_CARD',
        handIndex: wheelIdx,
        target: { lane: 'mid', slot: 'upstream' }
      }).state;
      // Building cannot attack
      expect(canUnitAttack(state.lanes.mid.playerSlots.upstream, state.lanes.mid)).toBe(false);
    }

    // 逆流孤舟 gets +2 ATK at waterLevel 0
    state.lanes.north.playerSlots.upstream = {
      instanceId: 'boat_1',
      cardId: 'counterflow_boat',
      type: 'unit',
      name: '逆流孤舟',
      atk: 4,
      hp: 3,
      maxHp: 3,
      keywords: ['逆流'],
      effects: [{ trigger: 'dry', type: 'buff_atk', value: 2 }],
      summonedThisTurn: false,
      hasAttacked: false
    };
    expect(getUnitEffectiveAtk(state.lanes.north.playerSlots.upstream, state.lanes.north)).toBe(6);

    // 順流劍客 summoned on turn can attack if waterLevel >= 2
    state.lanes.south.waterLevel = 2;
    state.lanes.south.playerSlots.upstream = {
      instanceId: 'sword_1',
      cardId: 'flowing_swordsman',
      type: 'unit',
      name: '順流劍客',
      atk: 3,
      hp: 3,
      maxHp: 3,
      keywords: ['順流'],
      effects: [{ trigger: 'flowing', type: 'grant_haste' }],
      summonedThisTurn: true,
      hasAttacked: false
    };
    expect(canUnitAttack(state.lanes.south.playerSlots.upstream, state.lanes.south)).toBe(true);

    // 沖刷 moveUnit triggers on_move effect
    state.lanes.mid.playerSlots.downstream = {
      instanceId: 'scour_1',
      cardId: 'test_scour',
      type: 'unit',
      name: '測試沖刷',
      atk: 1,
      hp: 2,
      maxHp: 2,
      keywords: ['沖刷'],
      effects: [{ trigger: 'on_move', type: 'water_level', target: 'self_lane', value: 1 }],
      summonedThisTurn: false,
      hasAttacked: false
    };
    const events = [];
    moveUnit(state, 'player', 'mid', 'downstream', 'north', 'downstream', events);
    expect(state.lanes.north.waterLevel).toBe(1);
    expect(events.some((e) => e.type === 'UNIT_MOVED')).toBe(true);
  });

  it('applies relic effects: 分水羅盤, 蓮花盞, 避水符, 水位尺, 蓄水池', () => {
    const { state: init } = createBattle({
      seed: 7,
      deckCardIds: cardsData.starterDeck,
      encounter: enemiesData.encounters[0],
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies,
      relics: ['divert_compass', 'lotus_lamp', 'water_charm', 'water_gauge', 'reservoir']
    });

    expect(getHeroSkillCost(init)).toBe(1);

    // First divert is free
    let state = dispatch(init, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    expect(state.water).toBe(3);

    // Divert mid to 3 -> flood deals 2+1=3 to core (12 -> 9) and unspent water carries 1 over
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    state = dispatch(state, { type: 'DIVERT_WATER', lane: 'mid' }).state;
    // water is now 1; end turn triggers flood on empty lane (core 12 - (2+1) = 9), enemy attacks hero (north/south dry => 3 dmg each: max(0, 3-3)=0 + 3 = 3 dmg => 20 -> 17), and reservoir carries 1 water to turn 2 (4+1=5)
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.enemyCore.hp).toBe(9);
    expect(state.hero.hp).toBe(17);
    expect(state.water).toBe(5);
  });

  it('generates deterministic 10-layer connected maps with single Boss on L10, shops, and elites', () => {
    const mapA = generateMap(20261217);
    const mapB = generateMap(20261217);
    expect(mapA).toEqual(mapB);
    expect(mapA).toHaveLength(10);

    for (let i = 0; i < 9; i++) {
      expect(mapA[i]).toHaveLength(3);
    }
    expect(mapA[0].every((n) => n.type === 'battle')).toBe(true);
    expect(mapA[8].every((n) => n.type === 'rest')).toBe(true);
    expect(mapA[9]).toHaveLength(1);
    expect(mapA[9][0].type).toBe('boss');
    expect(mapA[8].every((n) => n.next.includes('L10_N1'))).toBe(true);

    const flat = mapA.flat();
    expect(flat.filter((n) => n.type === 'shop').length).toBeGreaterThanOrEqual(2);
    expect(flat.filter((n) => n.type === 'elite').length).toBeGreaterThanOrEqual(2);
  });

  it('enforces unlock batches and excludes owned epics from reward choices', () => {
    const mockStore = new Map();
    const storage = {
      getItem: (k) => mockStore.get(k) ?? null,
      setItem: (k, v) => mockStore.set(k, v)
    };

    const u1 = unlockBatch('U1', cardsData.cards, storage);
    expect(u1.unlockedNow).toHaveLength(6);
    const u2 = unlockBatch('U2', cardsData.cards, storage);
    expect(u2.unlockedNow).toHaveLength(7);
    const u3 = unlockBatch('U3', cardsData.cards, storage);
    expect(u3.unlockedNow).toHaveLength(6);

    // Repeat unlock returns empty
    expect(unlockBatch('U1', cardsData.cards, storage).unlockedNow).toHaveLength(0);

    // Epic limit: if all 5 epics are in deck, rewards should never contain an epic
    const run = createRun({ seed: 99, starterDeck: cardsData.starterDeck });
    const allEpics = cardsData.cards.filter((c) => c.rarity === 'epic').map((c) => c.id);
    for (const id of allEpics) run.deck.push({ id, upgraded: false });

    const rewards = generateBattleRewards(
      run,
      true,
      cardsData.cards,
      relicsData.relics,
      u3.progress
    );
    expect(rewards.cardChoices.every((c) => c.rarity !== 'epic')).toBe(true);
    expect(rewards.relicChoices).toHaveLength(3);
    expect(rewards.tickets).toBe(30);
  });
});
