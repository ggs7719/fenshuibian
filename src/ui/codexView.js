import { UNLOCK_BATCH_LABELS, isCardUnlocked } from '../engine/index.js';
import { renderCardArtHtml, renderRarityGemHtml } from './cardArt.js';

const RARITY_LABELS = {
  common: '普通',
  rare: '稀有',
  epic: '史詩'
};

export function mountCodexView(stageEl, cardCatalog, unlockProgress, onBack) {
  const rewardCards = cardCatalog.filter((c) => c.rarity !== 'starter');
  const unlockedCount = rewardCards.filter((c) => isCardUnlocked(c, unlockProgress)).length;
  const collectedSet = new Set(unlockProgress?.collectedCards || []);
  const collectedCount = rewardCards.filter((c) => collectedSet.has(c.id)).length;

  stageEl.innerHTML = `
    <div class="screen-root codex-root">
      <header class="screen-header">
        <div>
          <h2>卡牌圖鑑（已解鎖 ${unlockedCount} / ${rewardCards.length} ｜ 已收錄進起始抽池 ${collectedCount} / ${rewardCards.length}）</h2>
        </div>
        <button class="btn" id="btn-codex-back">返回主畫面</button>
      </header>

      <div class="codex-grid">
        ${rewardCards
          .map((card) => {
            const unlocked = isCardUnlocked(card, unlockProgress);
            if (!unlocked) {
              return `
                <div class="codex-card locked-card">
                  <div class="codex-silhouette">？</div>
                  <div class="codex-lock-cond">未解鎖<br/>條件：${UNLOCK_BATCH_LABELS[card.unlock_batch] || ''}</div>
                </div>
              `;
            }
            return `
              <div class="codex-card rarity-${card.rarity} type-${card.type}" data-card-id="${card.id}" title="右鍵查看詳細說明">
                ${renderRarityGemHtml(card.rarity)}
                <div class="card-top">
                  <span class="card-cost">${card.cost}水</span>
                  <span class="card-type-badge badge-${card.type}">${card.type === 'unit' ? '單位' : card.type === 'building' ? '建築' : '法術'}</span>
                  <span class="card-rarity rarity-tag-${card.rarity}">${RARITY_LABELS[card.rarity]}</span>
                </div>
                ${renderCardArtHtml(card)}
                <div class="card-name">${card.name}${collectedSet.has(card.id) ? ' ★' : ''}</div>
                <div class="card-text">${card.text}</div>
                <div class="card-stats stats-${card.type}">
                  ${card.type === 'unit' ? `攻 ${card.atk} ／ 血 ${card.hp}` : card.type === 'building' ? `⛩ 耐久 ${card.hp}` : '✦ 即時法術'}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;

  stageEl.querySelector('#btn-codex-back').addEventListener('click', onBack);
}
