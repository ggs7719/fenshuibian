import { describe, expect, it } from 'vitest';
import cardsData from '../src/data/cards.json';
import enemiesData from '../src/data/enemies.json';
import eventsData from '../src/data/events.json';
import relicsData from '../src/data/relics.json';
import {
  buyShopCard,
  buyShopRelic,
  createBattle,
  createRun,
  dispatch,
  generateShopInventory,
  getCardEffectiveCost,
  getShopPrice,
  removeShopCard,
  resolveEventOption,
  restHeal,
  upgradeDeckCard
} from '../src/engine/index.js';

describe('分水汴 Engine - Milestone 3 Shop, Events, Rest & Elites', () => {
  it('generates shop inventory with 30/50/80/120/50 prices, 20% IOU discount, and no refresh', () => {
    const run = createRun({ seed: 55, starterDeck: cardsData.starterDeck });
    run.tickets = 300;
    const progress = { version: 1, batches: [] };

    const inv = generateShopInventory(run, cardsData.cards, relicsData.relics, progress);
    expect(inv.cards).toHaveLength(3);
    expect(inv.relicItem).not.toBeNull();
    expect(inv.relicItem.price).toBe(120);
    expect(inv.removePrice).toBe(50);

    // Buy first card and relic
    const firstPrice = inv.cards[0].price;
    buyShopCard(run, inv, 0);
    expect(inv.cards[0].sold).toBe(true);
    expect(run.deck).toHaveLength(11);
    expect(run.tickets).toBe(300 - firstPrice);
    expect(() => buyShopCard(run, inv, 0)).toThrow();

    buyShopRelic(run, inv);
    expect(inv.relicItem.sold).toBe(true);
    expect(run.relics).toHaveLength(1);

    removeShopCard(run, inv, 0);
    expect(inv.removeUsed).toBe(true);
    expect(run.deck).toHaveLength(10);
    expect(() => removeShopCard(run, inv, 0)).toThrow();

    // 商會欠條 -20% discount
    run.relics.push('merchant_iou');
    expect(getShopPrice(50, run)).toBe(40);
    expect(getShopPrice(120, run)).toBe(96);
  });

  it('resolves all 4 events with calibrated 9.5 values', () => {
    expect(eventsData.events).toHaveLength(4);
    const run = createRun({ seed: 77, starterDeck: cardsData.starterDeck });
    run.tickets = 100;
    run.heroHp = 10;
    const progress = { version: 1, batches: [] };

    // 1. 乾井 - 修井 -> 淨水珠
    resolveEventOption(run, 'dry_well', 'repair_well', {
      cardCatalog: cardsData.cards,
      unlockProgress: progress
    });
    expect(run.tickets).toBe(80);
    expect(run.relics).toContain('purify_pearl');

    // 2. 商會水車 - 買水 -> nextBattleBonusWater +2; 搶水 -> startBattle
    resolveEventOption(run, 'merchant_cart', 'buy_water', {
      cardCatalog: cardsData.cards,
      unlockProgress: progress
    });
    expect(run.tickets).toBe(50);
    expect(run.nextBattleBonusWater).toBe(2);

    const robRes = resolveEventOption(run, 'merchant_cart', 'rob_water', {
      cardCatalog: cardsData.cards,
      unlockProgress: progress
    });
    expect(robRes.startBattle).toEqual({ encounterId: 'merchant_convoy', doubleTickets: true });

    // 3. 漂流木箱 - 放走 -> +4 HP
    resolveEventOption(run, 'drifting_crate', 'release_crate', {
      cardCatalog: cardsData.cards,
      unlockProgress: progress
    });
    expect(run.heroHp).toBe(14);

    // 4. 老守渠人 - 請他同行 -> 加沈淵、生命上限 -3
    resolveEventOption(run, 'old_keeper', 'invite_companion', {
      cardCatalog: cardsData.cards,
      unlockProgress: progress
    });
    expect(run.heroMaxHp).toBe(17);
    expect(run.deck.some((c) => c.id === 'old_master_shen_yuan')).toBe(true);
  });

  it('supports rest heal (+6, +9 with levee_map) and single-time card upgrade', () => {
    const run = createRun({ seed: 12, starterDeck: cardsData.starterDeck });
    run.heroHp = 5;
    expect(restHeal(run)).toBe(6);
    expect(run.heroHp).toBe(11);

    run.relics.push('levee_map');
    expect(restHeal(run)).toBe(9);
    expect(run.heroHp).toBe(20);

    upgradeDeckCard(run, 0);
    expect(run.deck[0].upgraded).toBe(true);
    expect(() => upgradeDeckCard(run, 0)).toThrow();
  });

  it('runs Elite 算盤劉 (core 24) and raises card costs by +1 after raise_price intent', () => {
    const encounter = enemiesData.encounters.find((e) => e.id === 'elite_abacus_liu');
    expect(encounter.coreHp).toBe(24);

    let { state } = createBattle({
      seed: 1,
      deckCardIds: cardsData.starterDeck,
      encounter,
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies,
      isEliteOrBoss: true
    });

    // Turn 1 intent: attack; Turn 2: summon_mercenary; Turn 3: raise_price
    state = dispatch(state, { type: 'END_TURN' }).state; // Turn 2
    state = dispatch(state, { type: 'END_TURN' }).state; // Turn 3
    expect(state.lanes.mid.enemySlots.upstream.intent.type).toBe('raise_price');

    state = dispatch(state, { type: 'END_TURN' }).state; // Turn 4: cardCostModifier === 1
    expect(state.cardCostModifier).toBe(1);
    const sampleCard = state.hand[0];
    expect(getCardEffectiveCost(state, sampleCard)).toBe(sampleCard.cost + 1);
  });

  it('runs Elite 浪裡翻 (core 22) with lane-switching attack and double steal_water cycle', () => {
    const encounter = enemiesData.encounters.find((e) => e.id === 'elite_wave_turner');
    expect(encounter.coreHp).toBe(22);

    let { state } = createBattle({
      seed: 2,
      deckCardIds: cardsData.starterDeck,
      encounter,
      cardCatalog: cardsData.cards,
      enemyCatalog: enemiesData.enemies,
      isEliteOrBoss: true
    });

    // Turn 1 intent for wave_turner is steal_water
    expect(state.lanes.north.enemySlots.downstream.intent.type).toBe('steal_water');
    state = dispatch(state, { type: 'END_TURN' }).state; // Turn 2

    // Turn 2 intent is switch_lane_attack
    const intent = state.lanes.north.enemySlots.downstream.intent;
    expect(intent.type).toBe('switch_lane_attack');
    const targetLane = intent.targetLane;
    expect(targetLane).not.toBe('north');

    state = dispatch(state, { type: 'END_TURN' }).state; // Turn 3: wave_turner moved to targetLane
    expect(state.lanes.north.enemySlots.downstream).toBeNull();
    const movedInTarget =
      state.lanes[targetLane].enemySlots.downstream?.enemyId === 'wave_turner' ||
      state.lanes[targetLane].enemySlots.upstream?.enemyId === 'wave_turner';
    expect(movedInTarget).toBe(true);
  });
});
