import { restHeal, upgradeDeckCard } from '../engine/index.js';
import { getStageAmbientHtml } from './ambientLayer.js';
import { soundManager } from './audio.js';
import { renderInkSvgArt } from './inkSvgArt.js';

export function mountRestView(stageEl, runState, cardCatalog, onDone) {
  let mode = 'choose'; // 'choose' | 'upgrade' | 'done'
  let resultMsg = '';

  const baseHeal = Math.round(runState.heroMaxHp * 0.3);
  const hasLeveeMap = runState.relics.includes('levee_map');
  const totalHeal = baseHeal + (hasLeveeMap ? 3 : 0);

  function render() {
    stageEl.innerHTML = `
      <div class="screen-root placeholder-root">
        ${getStageAmbientHtml()}
        <div class="reward-scroll rest-scroll">
          <div class="rest-header-badge">渠畔營地</div>
          <h2>修渠整頓</h2>
          <div class="scene-banner">${renderInkSvgArt('rest_canal', '修渠')}</div>
          <p>${runState.faction === 'pirate' ? '江小魚' : '沈清'}目前生命：<strong>${runState.heroHp} / ${runState.heroMaxHp}</strong></p>

          ${
            mode === 'choose'
              ? `
            <div class="event-options">
              <button class="btn event-opt-btn" id="btn-rest-heal">
                💧 修渠回復：回復 ${totalHeal} 點生命${hasLeveeMap ? '（含堤防圖 +3）' : ''}
              </button>
              <button class="btn event-opt-btn" id="btn-rest-upgrade">
                🔨 整修器械：升級牌組中 1 張卡牌
              </button>
            </div>
          `
              : mode === 'upgrade'
                ? `
            <h3>選擇要升級的卡牌（已升級顯示「＋」，不可重複升級）</h3>
            <div class="deck-pick-grid">
              ${runState.deck
                .map((entry, idx) => {
                  const def = cardCatalog.find((c) => c.id === entry.id);
                  return `
                    <button
                      class="btn deck-pick-btn ${entry.upgraded ? 'upgraded-done' : ''}"
                      data-upgrade-idx="${idx}"
                      ${entry.upgraded ? 'disabled' : ''}
                    >
                      ${def?.name || entry.id}${entry.upgraded ? '＋ (已升級)' : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>
            <button class="btn" id="btn-upgrade-back">返回選項</button>
          `
                : `
            <div class="event-result">${resultMsg}</div>
            <button class="btn primary" id="btn-rest-done">返回地圖</button>
          `
          }
        </div>
      </div>
    `;

    stageEl.querySelector('#btn-rest-heal')?.addEventListener('click', () => {
      soundManager.playCleanse();
      const actual = restHeal(runState);
      resultMsg = `修渠完成，回復了 ${actual} 點生命。`;
      mode = 'done';
      render();
    });

    stageEl.querySelector('#btn-rest-upgrade')?.addEventListener('click', () => {
      soundManager.playPaper();
      mode = 'upgrade';
      render();
    });

    stageEl.querySelectorAll('[data-upgrade-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playWater();
        const idx = Number(btn.dataset.upgradeIdx);
        upgradeDeckCard(runState, idx);
        const def = cardCatalog.find((c) => c.id === runState.deck[idx].id);
        resultMsg = `已升級「${def?.name || runState.deck[idx].id}＋」！`;
        mode = 'done';
        render();
      });
    });

    stageEl.querySelector('#btn-upgrade-back')?.addEventListener('click', () => {
      mode = 'choose';
      render();
    });

    stageEl.querySelector('#btn-rest-done')?.addEventListener('click', onDone);
  }

  render();
}
