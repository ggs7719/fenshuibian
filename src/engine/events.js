import { nextRandom } from './prng.js';
import { isCardUnlocked } from './run.js';

export function pickRandomEvent(runState, eventsCatalog) {
  let rState = runState.rngState;
  const res = nextRandom(rState);
  runState.rngState = res.nextState;
  const idx = Math.floor(res.value * eventsCatalog.length);
  return eventsCatalog[idx];
}

export function resolveEventOption(runState, eventId, optionId, { cardCatalog, unlockProgress }) {
  let rState = runState.rngState;
  const rand = () => {
    const res = nextRandom(rState);
    rState = res.nextState;
    return res.value;
  };

  let message = '';
  let startBattle = null;
  let heroDied = false;

  if (eventId === 'dry_well') {
    if (optionId === 'repair_well') {
      if (runState.tickets < 20) throw new Error('水票不足');
      runState.tickets -= 20;
      if (!runState.relics.includes('purify_pearl')) {
        runState.relics.push('purify_pearl');
        message = '修好枯井，獲得遺物「淨水珠」！';
      } else {
        runState.tickets += 25;
        message = '枯井湧出清泉（已持有淨水珠），轉售獲得 25 水票！';
      }
    } else if (optionId === 'explore_well') {
      if (rand() < 0.5) {
        const rares = cardCatalog.filter(
          (c) => c.rarity === 'rare' && isCardUnlocked(c, unlockProgress)
        );
        const card = rares[Math.floor(rand() * rares.length)];
        runState.deck.push({ id: card.id, upgraded: false });
        message = `井底尋獲稀有卡「${card.name}」！`;
      } else {
        runState.heroHp = Math.max(0, runState.heroHp - 4);
        heroDied = runState.heroHp <= 0;
        message = '井壁坍塌！損失 4 點生命。';
      }
    } else if (optionId === 'leave_well') {
      message = '你繞過枯井繼續前進。';
    }
  } else if (eventId === 'merchant_cart') {
    if (optionId === 'buy_water') {
      if (runState.tickets < 30) throw new Error('水票不足');
      runState.tickets -= 30;
      runState.nextBattleBonusWater = (runState.nextBattleBonusWater || 0) + 2;
      message = '購得商會清水，下一場戰鬥起始水量 +2！';
    } else if (optionId === 'rob_water') {
      startBattle = { encounterId: 'merchant_convoy', doubleTickets: true };
      message = '商會護衛隊迎戰！';
    }
  } else if (eventId === 'drifting_crate') {
    if (optionId === 'open_crate') {
      if (rand() < 0.5) {
        const pool = cardCatalog.filter(
          (c) => c.rarity !== 'starter' && isCardUnlocked(c, unlockProgress)
        );
        const card = pool[Math.floor(rand() * pool.length)];
        runState.deck.push({ id: card.id, upgraded: false });
        message = `打開木箱，獲得卡牌「${card.name}」！`;
      } else {
        runState.tickets += 25;
        message = '打開木箱，獲得 25 水票！';
      }
    } else if (optionId === 'release_crate') {
      const healed = Math.min(4, runState.heroMaxHp - runState.heroHp);
      runState.heroHp += healed;
      message = `放走木箱，心境平靜，回復 ${healed} 點生命。`;
    }
  } else if (eventId === 'old_keeper') {
    if (optionId === 'listen_story') {
      const upgradableIndices = runState.deck
        .map((c, i) => (!c.upgraded ? i : -1))
        .filter((i) => i >= 0);
      if (upgradableIndices.length === 0) {
        message = '你的牌組已全部升級完成。';
      } else {
        const idx = upgradableIndices[Math.floor(rand() * upgradableIndices.length)];
        runState.deck[idx].upgraded = true;
        const def = cardCatalog.find((c) => c.id === runState.deck[idx].id);
        message = `聽老守渠人講古，升級了「${def?.name || runState.deck[idx].id}＋」！`;
      }
    } else if (optionId === 'invite_companion') {
      runState.deck.push({ id: 'old_master_shen_yuan', upgraded: false });
      runState.heroMaxHp = Math.max(1, runState.heroMaxHp - 3);
      runState.heroHp = Math.min(runState.heroHp, runState.heroMaxHp);
      message = '老渠主同行！牌組加入「老渠主・沈淵」，生命上限 -3。';
    }
  } else {
    throw new Error(`Unknown event: ${eventId}`);
  }

  runState.rngState = rState;
  return { message, startBattle, heroDied };
}
