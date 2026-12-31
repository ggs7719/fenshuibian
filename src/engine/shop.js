import { nextRandom } from './prng.js';
import { isCardUnlocked } from './run.js';

export const CARD_PRICES = {
  common: 30,
  rare: 50,
  epic: 80
};
export const RELIC_PRICE = 120;
export const REMOVE_CARD_PRICE = 50;

export function getShopPrice(basePrice, runState) {
  return (runState.relics || []).includes('merchant_iou')
    ? Math.round(basePrice * 0.8)
    : basePrice;
}

export function generateShopInventory(runState, cardCatalog, relicCatalog, unlockProgress) {
  let rState = runState.rngState;
  const rand = () => {
    const res = nextRandom(rState);
    rState = res.nextState;
    return res.value;
  };

  const ownedEpics = new Set(
    runState.deck
      .map((entry) => cardCatalog.find((c) => c.id === entry.id))
      .filter((c) => c && c.rarity === 'epic')
      .map((c) => c.id)
  );

  const runFaction = runState.faction || 'purifier';
  const pool = cardCatalog.filter(
    (c) =>
      c.rarity !== 'starter' &&
      (c.faction === runFaction || c.faction === 'neutral') &&
      isCardUnlocked(c, unlockProgress) &&
      !(c.rarity === 'epic' && ownedEpics.has(c.id))
  );

  const picked = [];
  const usedIds = new Set();
  const pickFromTier = (tiers) => {
    for (const tier of tiers) {
      const candidates = pool.filter((c) => c.rarity === tier && !usedIds.has(c.id));
      if (candidates.length > 0) {
        const chosen = candidates[Math.floor(rand() * candidates.length)];
        usedIds.add(chosen.id);
        return chosen;
      }
    }
    return null;
  };

  for (const tierPref of [
    ['common', 'rare', 'epic'],
    ['rare', 'common', 'epic'],
    ['epic', 'rare', 'common']
  ]) {
    const c = pickFromTier(tierPref);
    if (c) picked.push(c);
  }

  const cards = picked.map((card) => ({
    card,
    price: getShopPrice(CARD_PRICES[card.rarity] || 30, runState),
    sold: false
  }));

  const unownedRelics = relicCatalog.filter((r) => !runState.relics.includes(r.id));
  const relicItem =
    unownedRelics.length > 0
      ? {
          relic: unownedRelics[Math.floor(rand() * unownedRelics.length)],
          price: getShopPrice(RELIC_PRICE, runState),
          sold: false
        }
      : null;

  runState.rngState = rState;

  return {
    cards,
    relicItem,
    removePrice: getShopPrice(REMOVE_CARD_PRICE, runState),
    removeUsed: false
  };
}

export function buyShopCard(runState, inventory, index) {
  const item = inventory.cards[index];
  if (!item || item.sold) throw new Error('Card not available');
  if (runState.tickets < item.price) throw new Error('水票不足');
  runState.tickets -= item.price;
  item.sold = true;
  runState.deck.push({ id: item.card.id, upgraded: false });
}

export function buyShopRelic(runState, inventory) {
  const item = inventory.relicItem;
  if (!item || item.sold) throw new Error('Relic not available');
  if (runState.tickets < item.price) throw new Error('水票不足');
  runState.tickets -= item.price;
  item.sold = true;
  runState.relics.push(item.relic.id);
}

export function removeShopCard(runState, inventory, deckIndex) {
  if (inventory.removeUsed) throw new Error('Remove already used in this shop');
  if (runState.deck.length <= 1) throw new Error('Cannot remove last card');
  if (deckIndex < 0 || deckIndex >= runState.deck.length) throw new Error('Invalid card index');
  if (runState.tickets < inventory.removePrice) throw new Error('水票不足');
  runState.tickets -= inventory.removePrice;
  inventory.removeUsed = true;
  runState.deck.splice(deckIndex, 1);
}
