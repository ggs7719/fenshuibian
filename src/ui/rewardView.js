import { renderCardArtHtml, renderRarityGemHtml } from './cardArt.js';
import { showDeckEditorModal } from './deckEditorModal.js';
import { getRelicIcon } from './relicIcons.js';

export function mountRewardView(
  stageEl,
  rewards,
  isElite,
  { runState, cardCatalog, recovery, onEditDeckSaved, onComplete }
) {
  let pendingCardId = null; // pre-selected, not yet confirmed
  let pendingSkip = false;
  let cardConfirmed = false;

  let pendingRelicId = null;
  let relicConfirmed = !isElite || rewards.relicChoices.length === 0;
  let bonusTickets = 0;

  function render() {
    const recoveryText = recovery
      ? `戰後休整：${recovery.healed > 0 ? `回復 +${recovery.healed} 生命` : '生命已滿'}`
      : '';
    const pendingCardDef = pendingCardId
      ? rewards.cardChoices.find((c) => c.id === pendingCardId)
      : null;
    const pendingRelicDef = pendingRelicId
      ? rewards.relicChoices.find((r) => r.id === pendingRelicId)
      : null;

    stageEl.innerHTML = `
      <div class="screen-root reward-root">
        <div class="reward-scroll">
          <h2>${isElite ? '菁英戰勝利獎勵' : '戰鬥勝利獎勵'}</h2>
          <div class="reward-tickets">
            獲得水票：<strong>+${rewards.tickets + bonusTickets}</strong>
            ${recoveryText ? `<div class="reward-recovery">${recoveryText}</div>` : ''}
          </div>

          <div class="reward-section">
            <h3>${
              cardConfirmed
                ? pendingSkip
                  ? '已確認：跳過選卡（+5 水票）'
                  : `已加入牌組：「${pendingCardDef?.name || ''}」`
                : '點選一張卡牌預選，再按確認加入牌組'
            }</h3>
            <div class="reward-cards">
              ${rewards.cardChoices
                .map(
                  (c) => `
                <button class="card rarity-${c.rarity} type-${c.type} ${pendingCardId === c.id ? 'selected' : ''}" data-pick-card="${c.id}" data-card-id="${c.id}" title="右鍵查看詳細說明" ${cardConfirmed ? 'disabled' : ''}>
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

            ${
              !cardConfirmed
                ? `
              <div class="reward-confirm-row">
                <button class="btn ${pendingSkip ? 'selected' : ''}" id="btn-skip-card">跳過選卡（+5 水票）</button>
                <button class="btn primary" id="btn-confirm-card" ${pendingCardId || pendingSkip ? '' : 'disabled'}>
                  ${
                    pendingSkip
                      ? '確認跳過選卡'
                      : pendingCardDef
                        ? `確認加入「${pendingCardDef.name}」`
                        : '請先點選卡牌或跳過'
                  }
                </button>
              </div>
            `
                : ''
            }
          </div>

          ${
            isElite && rewards.relicChoices.length > 0
              ? `
            <div class="reward-section">
              <h3>${
                relicConfirmed
                  ? `已獲得遺物：「${pendingRelicDef?.name || ''}」`
                  : '點選一件遺物預選，再按確認領取'
              }</h3>
              <div class="reward-relics">
                ${rewards.relicChoices
                  .map(
                    (r) => `
                  <button class="relic-choice ${pendingRelicId === r.id ? 'selected' : ''}" data-pick-relic="${r.id}" ${relicConfirmed ? 'disabled' : ''}>
                    <div class="relic-choice-icon">${getRelicIcon(r.id)}</div>
                    <strong>${r.name}</strong>
                    <p>${r.text}</p>
                  </button>
                `
                  )
                  .join('')}
              </div>
              ${
                !relicConfirmed
                  ? `
                <button class="btn primary" id="btn-confirm-relic" ${pendingRelicId ? '' : 'disabled'}>
                  ${pendingRelicDef ? `確認領取「${pendingRelicDef.name}」` : '請先點選遺物'}
                </button>
              `
                  : ''
              }
            </div>
          `
              : ''
          }

          <div class="reward-footer-btns">
            <button class="btn" id="btn-reward-edit-deck">編輯牌組 (${runState.deck.length}張)</button>
            ${
              cardConfirmed && relicConfirmed
                ? '<button class="btn primary" id="btn-reward-done">繼續前進</button>'
                : ''
            }
          </div>
        </div>
      </div>
    `;

    stageEl.querySelectorAll('[data-pick-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (cardConfirmed) return;
        pendingCardId = btn.dataset.pickCard;
        pendingSkip = false;
        render();
      });
    });

    stageEl.querySelector('#btn-skip-card')?.addEventListener('click', () => {
      if (cardConfirmed) return;
      pendingCardId = null;
      pendingSkip = true;
      render();
    });

    stageEl.querySelector('#btn-confirm-card')?.addEventListener('click', () => {
      if (cardConfirmed || (!pendingCardId && !pendingSkip)) return;
      cardConfirmed = true;
      if (pendingSkip) {
        bonusTickets = 5;
      } else if (pendingCardId) {
        runState.deck.push({ id: pendingCardId, upgraded: false });
      }
      if (onEditDeckSaved) onEditDeckSaved();
      if (cardConfirmed && relicConfirmed) {
        onComplete({ ticketsGained: rewards.tickets + bonusTickets });
        return;
      }
      render();
    });

    stageEl.querySelectorAll('[data-pick-relic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (relicConfirmed) return;
        pendingRelicId = btn.dataset.pickRelic;
        render();
      });
    });

    stageEl.querySelector('#btn-confirm-relic')?.addEventListener('click', () => {
      if (relicConfirmed || !pendingRelicId) return;
      relicConfirmed = true;
      runState.relics.push(pendingRelicId);
      if (onEditDeckSaved) onEditDeckSaved();
      if (cardConfirmed && relicConfirmed) {
        onComplete({ ticketsGained: rewards.tickets + bonusTickets });
        return;
      }
      render();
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
