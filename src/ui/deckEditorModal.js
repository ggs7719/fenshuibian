import { MIN_ACTIVE_DECK_SIZE, moveCardToDeck, moveCardToReserve } from '../engine/index.js';

export function showDeckEditorModal(parentEl, runState, cardCatalog, onClose) {
  if (!Array.isArray(runState.reserve)) runState.reserve = [];
  const cardMap = new Map(cardCatalog.map((c) => [c.id, c]));
  let msg = `點擊出戰牌組的卡牌可移至備用牌庫（出戰至少需 ${MIN_ACTIVE_DECK_SIZE} 張）；點擊備用牌庫的卡牌可加入出戰。`;

  const overlay = document.createElement('div');
  overlay.className = 'overlay';

  function render() {
    const canRemoveFromActive = runState.deck.length > MIN_ACTIVE_DECK_SIZE;
    overlay.innerHTML = `
      <div class="modal modal-wide deck-editor-modal">
        <div class="de-header">
          <h3>編輯牌組</h3>
          <span class="de-msg">${msg}</span>
        </div>

        <div class="de-section">
          <h4>出戰牌組（${runState.deck.length} 張，至少 ${MIN_ACTIVE_DECK_SIZE} 張）</h4>
          <div class="de-grid">
            ${runState.deck
              .map((entry, idx) => {
                const def = cardMap.get(entry.id);
                return `
                  <button
                    class="btn de-card-btn"
                    data-to-reserve="${idx}"
                    data-card-id="${entry.id}"
                    data-card-upgraded="${entry.upgraded ? '1' : '0'}"
                    ${canRemoveFromActive ? '' : 'disabled'}
                    title="右鍵查看詳細說明"
                  >
                    <span class="de-cost">${def?.cost ?? '?'}水</span>
                    <span class="de-name">${def?.name || entry.id}${entry.upgraded ? '＋' : ''}</span>
                    <span class="de-action">${canRemoveFromActive ? '→ 備用' : '已達下限'}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="de-section">
          <h4>備用牌庫（${runState.reserve.length} 張）</h4>
          <div class="de-grid">
            ${
              runState.reserve.length === 0
                ? '<div class="muted">目前沒有備用卡牌</div>'
                : runState.reserve
                    .map((entry, idx) => {
                      const def = cardMap.get(entry.id);
                      return `
                        <button
                          class="btn de-card-btn reserve-item"
                          data-to-deck="${idx}"
                          data-card-id="${entry.id}"
                          data-card-upgraded="${entry.upgraded ? '1' : '0'}"
                          title="右鍵查看詳細說明"
                        >
                          <span class="de-cost">${def?.cost ?? '?'}水</span>
                          <span class="de-name">${def?.name || entry.id}${entry.upgraded ? '＋' : ''}</span>
                          <span class="de-action">→ 出戰</span>
                        </button>
                      `;
                    })
                    .join('')
            }
          </div>
        </div>

        <button class="btn primary" id="btn-de-done">完成編輯</button>
      </div>
    `;

    overlay.querySelectorAll('[data-to-reserve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        try {
          moveCardToReserve(runState, Number(btn.dataset.toReserve));
          msg = '已移至備用牌庫。';
        } catch (err) {
          msg = err.message;
        }
        render();
      });
    });

    overlay.querySelectorAll('[data-to-deck]').forEach((btn) => {
      btn.addEventListener('click', () => {
        try {
          moveCardToDeck(runState, Number(btn.dataset.toDeck));
          msg = '已加入出戰牌組。';
        } catch (err) {
          msg = err.message;
        }
        render();
      });
    });

    overlay.querySelector('#btn-de-done').addEventListener('click', () => {
      overlay.remove();
      if (onClose) onClose();
    });
  }

  render();
  parentEl.appendChild(overlay);
}
