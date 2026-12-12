import { describe, expect, it } from 'vitest';
import cardsData from '../src/data/cards.json';
import enemiesData from '../src/data/enemies.json';
import {
  applyPostBattleRecovery,
  clearRunSnapshot,
  createBattle,
  createRun,
  dispatch,
  loadRunSnapshot,
  loadSettings,
  moveCardToDeck,
  moveCardToReserve,
  saveRunSnapshot,
  saveSettings
} from '../src/engine/index.js';

describe('分水汴 Engine - Milestone 4 Boss & Storage', () => {
  it('runs Boss 羅三刀 4-move cycle and breach_charge = dryLanes * 2', () => {
    const bossEncounter = enemiesData.encounters.find((e) => e.id === 'boss_luo_sandao');
    expect(bossEncounter.coreHp).toBe(36);

    let { state } = createBattle({
      seed: 88,
      deckCardIds: cardsData.starterDeck,
      encounter: bossEncounter,
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies,
      isEliteOrBoss: true
    });

    const boss = state.lanes.mid.enemySlots.upstream;
    expect(boss.enemyId).toBe('luo_sandao');

    // Move 1: three_blade_split (empty lanes deal 1 each -> 3 dmg to hero)
    expect(boss.intent.type).toBe('three_blade_split');
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.hero.hp).toBe(17);

    // Move 2: sever_river (zeros highest water lane, heals boss)
    state.lanes.north.waterLevel = 2;
    state.lanes.mid.enemySlots.upstream.hp = 30;
    expect(state.lanes.mid.enemySlots.upstream.intent.type).toBe('sever_river');
    // Note: sever_river targetLane was decided at Turn 2 start; set all lanes to 2 to ensure stolen > 0
    state.lanes.mid.waterLevel = 2;
    state.lanes.south.waterLevel = 2;
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.lanes.mid.enemySlots.upstream.hp).toBe(31); // 2 decayed to 1 at player EOT, then sever_river stole 1 -> 30+1=31

    // Move 3: summon_lackeys (summons 2 water_thief)
    expect(state.lanes.mid.enemySlots.upstream.intent.type).toBe('summon_lackeys');
    state = dispatch(state, { type: 'END_TURN' }).state;
    const allEnemyCount = ['north', 'mid', 'south'].reduce(
      (acc, l) =>
        acc +
        (state.lanes[l].enemySlots.downstream ? 1 : 0) +
        (state.lanes[l].enemySlots.upstream ? 1 : 0),
      0
    );
    expect(allEnemyCount).toBe(3); // Boss + 2 thieves

    // Move 4: breach_charge (all 3 lanes dry -> 3 * 2 = 6 dmg to hero)
    expect(state.lanes.mid.enemySlots.upstream.intent.type).toBe('breach_charge');
    // Clear thieves so only boss hits hero
    for (const l of ['north', 'mid', 'south']) {
      state.lanes[l].enemySlots.downstream = null;
      if (l !== 'mid') state.lanes[l].enemySlots.upstream = null;
      state.lanes[l].waterLevel = 0;
    }
    const hpBeforeBreach = state.hero.hp;
    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.hero.hp).toBe(hpBeforeBreach - 6);
  });

  it('triggers Boss enrage at core HP <= 12 (alternating split/breach with +1 damage)', () => {
    const bossEncounter = enemiesData.encounters.find((e) => e.id === 'boss_luo_sandao');
    let { state } = createBattle({
      seed: 99,
      deckCardIds: cardsData.starterDeck,
      encounter: bossEncounter,
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies,
      isEliteOrBoss: true
    });

    state.enemyCore.hp = 12;
    // Advance turn so generateEnemyIntents runs while enraged
    state = dispatch(state, { type: 'END_TURN' }).state;
    const boss = state.lanes.mid.enemySlots.upstream;
    expect(boss.intent.type).toBe('breach_charge');
    expect(boss.intent.bonus).toBe(1);

    state = dispatch(state, { type: 'END_TURN' }).state;
    expect(state.lanes.mid.enemySlots.upstream.intent.type).toBe('three_blade_split');
    expect(state.lanes.mid.enemySlots.upstream.intent.unitDmg).toBe(3);
    expect(state.lanes.mid.enemySlots.upstream.intent.heroDmg).toBe(2);
  });

  it('persists and restores run/battle snapshot and settings with versioned storage', () => {
    const mockMap = new Map();
    const storage = {
      getItem: (k) => mockMap.get(k) ?? null,
      setItem: (k, v) => mockMap.set(k, v),
      removeItem: (k) => mockMap.delete(k)
    };

    const runState = createRun({ seed: 123, starterDeck: cardsData.starterDeck });
    const { state: battleState } = createBattle({
      seed: 123,
      deckCardIds: runState.deck,
      encounter: enemiesData.encounters[0],
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies
    });

    saveRunSnapshot(
      {
        screen: 'battle',
        runState,
        battleContext: { state: battleState, layer: 1, col: 0, isElite: false, isBoss: false }
      },
      storage
    );

    const loaded = loadRunSnapshot(storage);
    expect(loaded).not.toBeNull();
    expect(loaded.screen).toBe('battle');
    expect(loaded.battleContext.state.hero.hp).toBe(20);
    expect(loaded.battleContext.state.hand).toHaveLength(5);

    clearRunSnapshot(storage);
    expect(loadRunSnapshot(storage)).toBeNull();

    saveSettings({ muted: true, fastEnemyTurn: true, tutorialCompleted: true }, storage);
    expect(loadSettings(storage)).toMatchObject({
      version: 1,
      muted: true,
      fastEnemyTurn: true,
      tutorialCompleted: true
    });
  });

  it('allows moving cards between active deck and reserve with minimum 10 active cards', () => {
    const run = createRun({ seed: 321, starterDeck: cardsData.starterDeck });
    expect(run.deck).toHaveLength(10);
    expect(() => moveCardToReserve(run, 0)).toThrow();

    run.deck.push({ id: 'canal_child', upgraded: false });
    expect(run.deck).toHaveLength(11);
    moveCardToReserve(run, 0);
    expect(run.deck).toHaveLength(10);
    expect(run.reserve).toHaveLength(1);

    moveCardToDeck(run, 0);
    expect(run.deck).toHaveLength(11);
    expect(run.reserve).toHaveLength(0);
  });

  it('recovers 5 HP after battle and converts overflow HP into water tickets', () => {
    const run = createRun({ seed: 444, starterDeck: cardsData.starterDeck });
    run.heroHp = 12;
    run.tickets = 10;
    expect(applyPostBattleRecovery(run, 5)).toEqual({ healed: 5, overflowTickets: 0 });
    expect(run.heroHp).toBe(17);
    expect(run.tickets).toBe(10);

    run.heroHp = 18;
    expect(applyPostBattleRecovery(run, 5)).toEqual({ healed: 2, overflowTickets: 3 });
    expect(run.heroHp).toBe(20);
    expect(run.tickets).toBe(13);
  });
});
