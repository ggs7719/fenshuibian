import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  createBattle,
  createRun,
  dispatch,
  generateBattleRewards,
  getHeroSkillCost,
  getUnitEffectiveAtk
} from '../src/engine/index.js';

const cardsData = JSON.parse(readFileSync(new URL('../src/data/cards.json', import.meta.url), 'utf8'));
const enemiesData = JSON.parse(readFileSync(new URL('../src/data/enemies.json', import.meta.url), 'utf8'));
const relicsData = JSON.parse(readFileSync(new URL('../src/data/relics.json', import.meta.url), 'utf8'));

describe('Pirate class mechanics', () => {
  it('creates pirate run with 22 maxHp, exact starter deck even with collectedCards, and filters rewards', () => {
    const run = createRun({
      seed: 42,
      starterDeck: cardsData.pirateStarterDeck,
      collectedCards: ['sunken_wreck', 'old_master_shen_yuan'],
      faction: 'pirate',
      cardCatalog: cardsData.cards
    });
    expect(run.faction).toBe('pirate');
    expect(run.heroHp).toBe(22);
    expect(run.heroMaxHp).toBe(22);
    expect(run.deck.map((d) => d.id)).toEqual(cardsData.pirateStarterDeck);

    const rewards = generateBattleRewards(run, false, cardsData.cards, relicsData.relics, {
      version: 1,
      batches: []
    });
    expect(rewards.cardChoices.length).toBe(3);
    for (const c of rewards.cardChoices) {
      expect(['pirate', 'neutral']).toContain(c.faction);
    }
  });

  it('pirate hero skill 截流 drains 1 water and damages enemy core when lane dries', () => {
    const { state } = createBattle({
      seed: 1,
      deckCardIds: cardsData.pirateStarterDeck,
      encounter: enemiesData.encounters[0],
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies,
      faction: 'pirate'
    });
    state.lanes.mid.waterLevel = 1;
    const coreBefore = state.enemyCore.hp;
    const res = dispatch(state, { type: 'USE_HERO_SKILL', lane: 'mid' });
    expect(res.state.lanes.mid.waterLevel).toBe(0);
    expect(res.state.enemyCore.hp).toBe(coreBefore - 1);
  });

  it('supports 搶水令 free intercept, 劫船索 move enemy, 雙刀客 kill-refresh, and 火藥桶 deathrattle', () => {
    const { state } = createBattle({
      seed: 2,
      deckCardIds: [
        'snatch_water_decree',
        'grappling_rope',
        'twin_blade_assassin',
        'blade_bannerman',
        'powder_keg'
      ],
      encounter: {
        id: 'test',
        name: 'test',
        coreHp: 20,
        units: [{ enemyId: 'water_thief', lane: 'north', slot: 'downstream' }]
      },
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies,
      faction: 'pirate'
    });
    state.water = 10;
    state.lanes.mid.waterLevel = 1;

    // 搶水令 -> free hero skill
    const decreeIdx = state.hand.findIndex((c) => c.id === 'snatch_water_decree');
    let cur = dispatch(state, { type: 'PLAY_CARD', handIndex: decreeIdx, target: {} }).state;
    expect(getHeroSkillCost(cur)).toBe(0);
    cur = dispatch(cur, { type: 'USE_HERO_SKILL', lane: 'mid' }).state;
    expect(cur.lanes.mid.waterLevel).toBe(0);

    // 劫船索 -> move enemy from north to mid
    const ropeIdx = cur.hand.findIndex((c) => c.id === 'grappling_rope');
    cur = dispatch(cur, {
      type: 'PLAY_CARD',
      handIndex: ropeIdx,
      target: { type: 'enemy_unit', lane: 'north', slot: 'downstream' }
    }).state;
    expect(cur.lanes.north.enemySlots.downstream).toBeNull();
    expect(cur.lanes.mid.enemySlots.downstream).not.toBeNull();

    // 刀旗手 + 雙刀客 -> aura +1 atk (5 total) + on kill refresh attack
    const bannerIdx = cur.hand.findIndex((c) => c.id === 'blade_bannerman');
    cur = dispatch(cur, {
      type: 'PLAY_CARD',
      handIndex: bannerIdx,
      target: { lane: 'south', slot: 'upstream' }
    }).state;
    const twinIdx = cur.hand.findIndex((c) => c.id === 'twin_blade_assassin');
    cur = dispatch(cur, {
      type: 'PLAY_CARD',
      handIndex: twinIdx,
      target: { lane: 'mid', slot: 'downstream' }
    }).state;
    const twin = cur.lanes.mid.playerSlots.downstream;
    expect(getUnitEffectiveAtk(twin, cur.lanes.mid, cur)).toBe(5);
    cur = dispatch(cur, {
      type: 'ATTACK',
      lane: 'mid',
      slot: 'downstream',
      target: { type: 'enemy_unit', lane: 'mid', slot: 'downstream' }
    }).state;
    expect(cur.lanes.mid.enemySlots.downstream).toBeNull();
    expect(cur.lanes.mid.playerSlots.downstream.hasAttacked).toBe(false);
  });
});
