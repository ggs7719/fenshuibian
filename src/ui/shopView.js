import { buyShopCard, buyShopRelic, removeShopCard } from '../engine/index.js';
import { renderCardArtHtml, renderRarityGemHtml } from './cardArt.js';
import { getRelicIcon } from './relicIcons.js';

export function mountShopView(stageEl, runState, inventory, cardCatalog, onLeave) {
  let removingCard = false;
  let msg = runState.relics.includes('merchant_iou')
    ? '持有「商會欠條」，全場價格八折！'
    : '歡迎光臨臨汴水市，每間店庫存固定，售完不補。';

  function render() {
    stageEl.innerHTML = `
      <div class="screen-root shop-root">
        <header class="screen-header">
          <div>
            <h2>臨汴商店</h2>
            <span class="shop-msg">${msg}</span>
          </div>
          <div class="run-stats">
            <span>水票：<strong>${runState.tickets}</strong></span>
            <span>牌組：<strong>${runState.deck.length}</strong> 張</span>
            <button class="btn" id="btn-shop-leave">離開商店</button>
          </div>
        </header>

        <div class="shop-shelves">
          <section class="shop-section">
            <h3>卡牌</h3>
            <div class="shop-cards-row">
              ${inventory.cards
                .map((item, idx) => {
                  const c = item.card;
                  const canAfford = !item.sold && runState.tickets >= item.price;
                  return `
                    <div class="shop-item">
                      <div class="card rarity-${c.rarity} type-${c.type} ${item.sold ? 'sold-card' : ''}" data-card-id="${c.id}" title="右鍵查看詳細說明">
                        ${renderRarityGemHtml(c.rarity)}
                        <div class="card-top">
                          <span class="card-cost">${c.cost}水</span>
                          <span class="card-type-badge badge-${c.type}">${c.type === 'unit' ? '單位' : c.type === 'building' ? '建築' : '法術'}</span>
                        </div>
                        ${renderCardArtHtml(c)}
                        <div class="card-name">${c.name}</div>
                        <div class="card-text">${c.text}</div>
                        <div class="card-stats stats-${c.type}">
                          ${c.type === 'unit' ? `攻 ${c.atk} ／ 血 ${c.hp}` : c.type === 'building' ? `⛩ 耐久 ${c.hp}` : '✦ 即時法術'}
                        </div>
                      </div>
                      <button class="btn ${canAfford ? 'primary' : ''}" data-buy-card="${idx}" ${!canAfford ? 'disabled' : ''}>
                        ${item.sold ? '已售完' : `購買 (${item.price} 水票)`}
                      </button>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </section>

          <section class="shop-section">
            <h3>遺物與服務</h3>
            <div class="shop-services-row">
              ${
                inventory.relicItem
                  ? `
                <div class="shop-service-box">
                  <h4>${getRelicIcon(inventory.relicItem.relic.id)} ${inventory.relicItem.relic.name}</h4>
                  <p>${inventory.relicItem.relic.text}</p>
                  <button
                    class="btn ${!inventory.relicItem.sold && runState.tickets >= inventory.relicItem.price ? 'primary' : ''}"
                    id="btn-buy-relic"
                    ${inventory.relicItem.sold || runState.tickets < inventory.relicItem.price ? 'disabled' : ''}
                  >
                    ${inventory.relicItem.sold ? '已售完' : `購買 (${inventory.relicItem.price} 水票)`}
                  </button>
                </div>
              `
                  : '<div class="shop-service-box"><p>已無可售遺物</p></div>'
              }

              <div class="shop-service-box">
                <h4>移除卡牌</h4>
                <p>從牌組永久移除 1 張牌（每店限一次）</p>
                <button
                  class="btn ${!inventory.removeUsed && runState.deck.length > 1 && runState.tickets >= inventory.removePrice ? 'primary' : ''}"
                  id="btn-open-remove"
                  ${inventory.removeUsed || runState.deck.length <= 1 || runState.tickets < inventory.removePrice ? 'disabled' : ''}
                >
                  ${inventory.removeUsed ? '已使用' : `刪卡 (${inventory.removePrice} 水票)`}
                </button>
              </div>
            </div>
          </section>
        </div>

        ${
          removingCard
            ? `
          <div class="overlay">
            <div class="modal modal-wide">
              <h3>選擇要移除的卡牌</h3>
              <div class="deck-pick-grid">
                ${runState.deck
                  .map((entry, di) => {
                    const def = cardCatalog.find((c) => c.id === entry.id);
                    return `
                      <button class="btn deck-pick-btn" data-remove-idx="${di}">
                        ${def?.name || entry.id}${entry.upgraded ? '＋' : ''} (${def?.cost ?? '?'}水)
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              <button class="btn" id="btn-cancel-remove">取消</button>
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;

    stageEl.querySelector('#btn-shop-leave').addEventListener('click', onLeave);

    stageEl.querySelectorAll('[data-buy-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        try {
          const idx = Number(btn.dataset.buyCard);
          const name = inventory.cards[idx].card.name;
          buyShopCard(runState, inventory, idx);
          msg = `購得「${name}」！`;
        } catch (err) {
          msg = err.message;
        }
        render();
      });
    });

    stageEl.querySelector('#btn-buy-relic')?.addEventListener('click', () => {
      try {
        const name = inventory.relicItem.relic.name;
        buyShopRelic(runState, inventory);
        msg = `購得遺物「${name}」！`;
      } catch (err) {
        msg = err.message;
      }
      render();
    });

    stageEl.querySelector('#btn-open-remove')?.addEventListener('click', () => {
      removingCard = true;
      render();
    });

    stageEl.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        try {
          removeShopCard(runState, inventory, Number(btn.dataset.removeIdx));
          removingCard = false;
          msg = '已從牌組移除該卡牌。';
        } catch (err) {
          msg = err.message;
        }
        render();
      });
    });

    stageEl.querySelector('#btn-cancel-remove')?.addEventListener('click', () => {
      removingCard = false;
      render();
    });
  }

  render();
}
