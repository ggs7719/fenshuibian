const TUTORIAL_STEPS = [
  {
    title: '教學 1/4：看敵人意圖與乾涸懲罰',
    text: '敵人頭上的紅色標籤會提前顯示下回合行動（例如攻擊哪條水道或截水）。注意：敵人所在水道若水位為 0（乾涸），其攻擊力會 +1！'
  },
  {
    title: '教學 2/4：分水系統與水位效果',
    text: '點「分水 (-1水)」可讓水位 +1（上限 3）：1 涓流（敵攻後我方回 1 血，不衰減）、2 暢流（我方攻 +1 且進場單位卡費 -1，不衰減）、3 洪流（打敵前排 3 傷／空渠打水閘 2 傷，結算後降回 1）。'
  },
  {
    title: '教學 3/4：出牌、暢流減費與放大檢視',
    text: '水量共用於出牌與分水：先將水道升至 2（暢流），再打進該水道的單位卡可減 1 費！點手牌後再點亮起的目標即可施放（無須選目標的法術會直接發動）；手機／平板長按卡片（或點卡片上的 ⓘ、電腦按右鍵）可全螢幕放大查看完整說明！'
  },
  {
    title: '教學 4/4：單位攻擊與漲潮破局',
    text: '單位召喚當回合會「整備中」（速攻除外），下回合亮綠框後點選即可攻擊同水道敵人或水閘。拖至第 9 回合會觸發「漲潮」，每回合全水道 +1 水並對敵方水閘造成遞增傷害！'
  }
];

export function showTutorialOverlay(parentEl, onComplete = () => {}) {
  const existing = parentEl.querySelector('.tutorial-fullscreen-overlay');
  if (existing) existing.remove();

  let stepIdx = 0;
  const overlay = document.createElement('div');
  overlay.className = 'overlay tutorial-fullscreen-overlay';

  function close() {
    overlay.remove();
    onComplete();
  }

  function render() {
    const step = TUTORIAL_STEPS[stepIdx];
    const isFirst = stepIdx === 0;
    const isLast = stepIdx === TUTORIAL_STEPS.length - 1;
    overlay.innerHTML = `
      <div class="modal tutorial-fullscreen-modal">
        <div class="tut-fs-header">
          <div class="tut-fs-tabs">
            ${TUTORIAL_STEPS.map(
              (_, i) =>
                `<button type="button" class="btn btn-sm ${i === stepIdx ? 'primary' : ''}" data-tut-tab="${i}">第 ${i + 1} 課</button>`
            ).join('')}
          </div>
          <button type="button" class="btn btn-sm" id="btn-tut-close" aria-label="關閉教學">✕ 關閉</button>
        </div>

        <div class="tut-fs-body">
          <div class="tut-fs-badge">新手指引（${stepIdx + 1} / ${TUTORIAL_STEPS.length}）</div>
          <h2 class="tut-fs-title">${step.title}</h2>
          <p class="tut-fs-text">${step.text}</p>
        </div>

        <div class="tut-fs-actions">
          <button type="button" class="btn" id="btn-tut-skip">略過全部</button>
          <div class="tut-fs-nav">
            <button type="button" class="btn" id="btn-tut-prev" ${isFirst ? 'disabled' : ''}>上一步</button>
            <button type="button" class="btn primary" id="btn-tut-next">${isLast ? '完成並返回戰鬥' : '下一步'}</button>
          </div>
        </div>
      </div>
    `;

    overlay.querySelector('#btn-tut-close').addEventListener('click', close);
    overlay.querySelector('#btn-tut-skip').addEventListener('click', close);
    overlay.querySelectorAll('[data-tut-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        stepIdx = Number(tab.dataset.tutTab);
        render();
      });
    });
    overlay.querySelector('#btn-tut-prev').addEventListener('click', () => {
      if (stepIdx > 0) {
        stepIdx -= 1;
        render();
      }
    });
    overlay.querySelector('#btn-tut-next').addEventListener('click', () => {
      if (isLast) {
        close();
      } else {
        stepIdx += 1;
        render();
      }
    });
  }

  render();
  parentEl.appendChild(overlay);
}
