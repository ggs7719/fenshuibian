import { renderCardArtHtml, renderRarityGemHtml } from './cardArt.js';
import { showDeckEditorModal } from './deckEditorModal.js';

export function mountRewardView(
  stageEl,
  rewards,
  isElite,
  { runState, cardCatalog, recovery, onEditDeckSaved, onComplete }
) {
  let cardPicked = false;
  let relicPicked = !isElite || rewards.relicChoices.length === 0;
  let pickedCardId = null;
  let pickedRelicId = null;
  let bonusTickets = 0;

  function render() {
    const recoveryText = recovery
      ? `戰後休整：${recovery.healed > 0 ? `回復 +${recovery.healed} 生命` : '生命已滿'}${
          recovery.overflowTickets > 0 ? `，溢出轉化 +${recovery.overflowTickets} 水票` : ''
        }`
      : '';

    stageEl.innerHTML = `
      <div class="screen-root reward-root">
        <div class="reward-scroll">
          <h2>${isElite ? '菁英戰勝利獎勵' : '戰鬥勝利獎勵'}</h2>
          <div class="reward-tickets">
            獲得水票：<strong>+${rewards.tickets + bonusTickets}</strong>
            ${recoveryText ? `<div class="reward-recovery">${recoveryText}</div>` : ''}
          </div>

          <div class="reward-section">
            <h3>選擇一張卡牌加入牌組${cardPicked ? '（已選擇）' : ''}</h3>
            <div class="reward-cards">
              ${rewards.cardChoices
                .map(
                  (c) => `
                <button class="card rarity-${c.rarity} type-${c.type} ${pickedCardId === c.id ? 'selected' : ''}" data-pick-card="${c.id}" data-card-id="${c.id}" title="右鍵查看詳細說明" ${cardPicked ? 'disabled' : ''}>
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
                </button>
              `
                )
                .join('')}
            </div>
            <button class="btn" id="btn-skip-card" ${cardPicked ? 'disabled' : ''}>跳過選卡（獲得 5 水票）</button>
          </div>

          ${
            isElite && rewards.relicChoices.length > 0
              ? `
            <div class="reward-section">
              <h3>選擇一件遺物${relicPicked ? '（已選擇）' : ''}</h3>
              <div class="reward-relics">
                ${rewards.relicChoices
                  .map(
                    (r) => `
                  <button class="relic-choice ${pickedRelicId === r.id ? 'selected' : ''}" data-pick-relic="${r.id}" ${relicPicked ? 'disabled' : ''}>
                    <strong>${r.name}</strong>
                    <p>${r.text}</p>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <div class="reward-footer-btns">
            <button class="btn" id="btn-reward-edit-deck">編輯牌組 (${runState.deck.length}張)</button>
            <button class="btn primary" id="btn-reward-done" ${cardPicked && relicPicked ? '' : 'disabled'}>繼續前進</button>
          </div>
        </div>
      </div>
    `;

    stageEl.querySelectorAll('[data-pick-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pickedCardId = btn.dataset.pickCard;
        cardPicked = true;
        runState.deck.push({ id: pickedCardId, upgraded: false });
        if (onEditDeckSaved) onEditDeckSaved();
        render();
      });
    });

    stageEl.querySelector('#btn-skip-card')?.addEventListener('click', () => {
      bonusTickets = 5;
      cardPicked = true;
      render();
    });

    stageEl.querySelectorAll('[data-pick-relic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pickedRelicId = btn.dataset.pickRelic;
        relicPicked = true;
        runState.relics.push(pickedRelicId);
        if (onEditDeckSaved) onEditDeckSaved();
        render();
      });
    });

    stageEl.querySelector('#btn-reward-edit-deck')?.addEventListener('click', () => {
      showDeckEditorModal(stageEl, runState, cardCatalog, () => {
        if (onEditDeckSaved) onEditDeckSaved();
        render();
      });
    });

    stageEl.querySelector('#btn-reward-done')?.addEventListener('click', () => {
      onComplete({
        ticketsGained: rewards.tickets + bonusTickets
      });
    });
  }

  render();
}
