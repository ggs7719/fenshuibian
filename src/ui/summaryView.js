import { getRelicIcon } from './relicIcons.js';

export function mountSummaryView(stageEl, { result, runState, cardCatalog, relicCatalog, onBackHome }) {
  const elapsedSec = Math.max(1, Math.floor((Date.now() - (runState.startedAt || Date.now())) / 1000));
  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const secs = String(elapsedSec % 60).padStart(2, '0');
  const cardMap = new Map(cardCatalog.map((c) => [c.id, c]));
  const relicMap = new Map(relicCatalog.map((r) => [r.id, r]));

  const isEndless = runState.mode === 'endless';
  const reachedLayer = isEndless ? runState.totalLayer || runState.currentLayer : runState.currentLayer;

  stageEl.innerHTML = `
    <div class="screen-root summary-root">
      <div class="summary-panel">
        <div class="summary-badge ${result}">${
          isEndless
            ? `無盡模式・止步第 ${reachedLayer} 層`
            : result === 'victory'
              ? '通關勝利！'
              : '本輪戰敗'
        }</div>
        <div class="summary-meta">
          <span>到達層數：<strong>${isEndless ? `第 ${reachedLayer} 層（第 ${runState.endlessCycle || 1} 輪）` : `${runState.currentLayer} / 10`}</strong></span>
          <span>本輪用時：<strong>${mins}:${secs}</strong></span>
          <span>剩餘水票：<strong>${runState.tickets}</strong></span>
          <span>種子碼：<strong>${runState.seed}</strong></span>
        </div>

        <div class="summary-section">
          <h3>持有遺物（${runState.relics.length} 件）</h3>
          <div class="summary-relics">
            ${
              runState.relics.length === 0
                ? '<span class="muted">無</span>'
                : runState.relics
                    .map((id) => {
                      const r = relicMap.get(id);
                      return `<span class="relic-pill" title="${r?.text || ''}">${getRelicIcon(id)} ${r?.name || id}</span>`;
                    })
                    .join('')
            }
          </div>
        </div>

        <div class="summary-section">
          <h3>最終牌組（${runState.deck.length} 張）</h3>
          <div class="summary-deck-grid">
            ${runState.deck
              .map((entry) => {
                const c = cardMap.get(entry.id);
                return `<div class="summary-card-chip">${c?.name || entry.id}${entry.upgraded ? '＋' : ''} (${c?.cost ?? '?'}水)</div>`;
              })
              .join('')}
          </div>
        </div>

        <button class="btn primary" id="btn-summary-home">返回主畫面</button>
      </div>
    </div>
  `;

  stageEl.querySelector('#btn-summary-home').addEventListener('click', onBackHome);
}
