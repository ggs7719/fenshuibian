import { describe, expect, it } from 'vitest';
import cardsData from '../src/data/cards.json';
import enemiesData from '../src/data/enemies.json';
import {
  createBattle,
  dispatch,
  getCardEffectiveCost,
  getEnemyEffectiveAtk
} from '../src/engine/index.js';

function makeTutorial(seed = 42) {
  return createBattle({
    seed,
    deckCardIds: cardsData.starterDeck,
    encounter: enemiesData.encounters[0],
    cardCatalog: cardsData.cards,
    enemyCatalog: enemiesData.enemies
  }).state;
}

describe('分水汴 Engine - v0.6.0 Balance Patch Rules', () => {
  it('keeps water level 1 and 2 without decay, and decays level 3 back to 1', () => {
    let state = makeTutorial();
    state.lanes.north.waterLevel = 1;
    state.lanes.mid.waterLevel = 2;
    state.lanes.south.waterLevel = 3;

    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.lanes.north.waterLevel).toBe(1);
    expect(state.lanes.mid.waterLevel).toBe(2);
    // south had 偷水賊 (5 HP), flood hit for 3 -> 2 HP, and water decayed 3 -> 1
    expect(state.lanes.south.waterLevel).toBe(1);
    expect(state.lanes.south.enemySlots.downstream.hp).toBe(2);
  });

  it('reduces unit card cost by 1 (min 0) when played into waterLevel >= 2 lane', () => {
    let state = makeTutorial();
    state.lanes.mid.waterLevel = 2;
    state.water = 1;

    // 淨水侍從 costs 2 normally, 1 in mid (waterLevel 2)
    const acolyteIdx = state.hand.findIndex((c) => c.id === 'purifier_acolyte');
    if (acolyteIdx >= 0) {
      expect(getCardEffectiveCost(state, state.hand[acolyteIdx], 'mid')).toBe(1);
      expect(getCardEffectiveCost(state, state.hand[acolyteIdx], 'north')).toBe(2);
      const res = dispatch(state, {
        type: 'PLAY_CARD',
        handIndex: acolyteIdx,
        target: { lane: 'mid', slot: 'downstream' }
      });
      expect(res.state.water).toBe(0);
      expect(res.events.find((e) => e.type === 'CARD_PLAYED').discounted).toBe(true);
    }

    // 守渠學徒 costs 1 normally, 0 in mid (waterLevel 2)
    const appIdx = state.hand.findIndex((c) => c.id === 'canal_apprentice');
    if (appIdx >= 0) {
      expect(getCardEffectiveCost(state, state.hand[appIdx], 'mid')).toBe(0);
    }
  });

  it('gives enemy units +1 ATK when their lane waterLevel is 0', () => {
    const state = makeTutorial();
    const northThief = state.lanes.north.enemySlots.downstream;
    expect(getEnemyEffectiveAtk(northThief, state.lanes.north)).toBe(3); // 2 + 1 dry
    expect(northThief.intent.value).toBe(3);

    state.lanes.north.waterLevel = 1;
    expect(getEnemyEffectiveAtk(northThief, state.lanes.north)).toBe(2); // no dry penalty
  });

  it('triggers high tide warning at Turn 8 and escalating water/core damage from Turn 9+', () => {
    let state = makeTutorial();
    state.enemyCore.hp = 50;
    state.hero.hp = 200;

    // Advance to Turn 8
    let lastEvents = [];
    while (state.turn < 8) {
      const res = dispatch(state, { type: 'END_TURN' });
      state = res.state;
      lastEvents = res.events;
    }
    expect(state.turn).toBe(8);
    expect(lastEvents.some((e) => e.type === 'HIGH_TIDE_WARNING')).toBe(true);

    // Turn 9: +1 water to all lanes and 1 core damage
    state.lanes.mid.waterLevel = 0;
    const t9 = dispatch(state, { type: 'END_TURN' });
    state = t9.state;
    expect(state.turn).toBe(9);
    expect(state.lanes.mid.waterLevel).toBe(1);
    expect(t9.events.some((e) => e.type === 'HIGH_TIDE_TRIGGERED' && e.coreDamage === 1)).toBe(true);

    // Turn 10: 2 core damage
    const coreBeforeT10 = state.enemyCore.hp;
    const t10 = dispatch(state, { type: 'END_TURN' });
    expect(t10.events.some((e) => e.type === 'HIGH_TIDE_TRIGGERED' && e.coreDamage === 2)).toBe(true);
    expect(t10.state.enemyCore.hp).toBeLessThanOrEqual(coreBeforeT10 - 2);
  });
});
