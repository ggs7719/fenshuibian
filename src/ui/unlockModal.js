import { soundManager } from './audio.js';
import { renderCardArtHtml, renderRarityGemHtml } from './cardArt.js';

export function showUnlockModal(parentEl, unlockedCards, reasonLabel, onConfirm) {
  if (!unlockedCards || unlockedCards.length === 0) {
    onConfirm();
    return;
  }

  soundManager.playUnlock();

  const overlay = document.createElement('div');
  overlay.className = 'unlock-overlay';
  overlay.innerHTML = `
    <div class="unlock-scroll">
      <div class="unlock-header">
        <div class="unlock-badge">新卡解鎖</div>
        <div class="unlock-reason">達成條件：${reasonLabel}</div>
      </div>
      <div class="unlock-cards-row">
        ${unlockedCards
          .map(
            (c, i) => `
          <div class="unlock-card-slot" style="animation-delay: ${i * 0.22}s">
            <div class="unlock-card-inner">
              <div class="unlock-card-back">分水汴</div>
              <div class="unlock-card-front rarity-${c.rarity} type-${c.type}">
                ${renderRarityGemHtml(c.rarity)}
                <div class="uc-cost">${c.cost}水</div>
                ${renderCardArtHtml(c)}
                <div class="uc-name">${c.name}</div>
                <div class="uc-type">${c.type === 'unit' ? `單位 ${c.atk}/${c.hp}` : c.type === 'building' ? `建築 0/${c.hp}` : '法術'}</div>
                <div class="uc-text">${c.text}</div>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
      <button class="btn primary unlock-confirm-btn">確認</button>
    </div>
  `;

  overlay.querySelector('.unlock-confirm-btn').addEventListener('click', () => {
    overlay.remove();
    onConfirm();
  });

  parentEl.appendChild(overlay);
}
