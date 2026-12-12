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
    title: '教學 3/4：出牌與暢流減費',
    text: '水量共用於出牌與分水：先將水道升至 2（暢流），再打進該水道的單位卡可減 1 費！點手牌後再點亮起的目標即可施放（無須選目標的法術會直接發動）；對任何卡牌或敵人點右鍵可看詳解。'
  },
  {
    title: '教學 4/4：單位攻擊與漲潮破局',
    text: '單位召喚當回合會「整備中」（速攻除外），下回合亮綠框後點選即可攻擊同水道敵人或水閘。拖至第 9 回合會觸發「漲潮」，每回合全水道 +1 水並對敵方水閘造成遞增傷害！'
  }
];

export function showTutorialOverlay(parentEl, onComplete) {
  let stepIdx = 0;
  const box = document.createElement('div');
  box.className = 'tutorial-bubble';

  function render() {
    const step = TUTORIAL_STEPS[stepIdx];
    const isLast = stepIdx === TUTORIAL_STEPS.length - 1;
    box.innerHTML = `
      <div class="tut-title">${step.title}</div>
      <div class="tut-text">${step.text}</div>
      <div class="tut-actions">
        <button class="btn" id="btn-tut-skip">略過教學</button>
        <button class="btn primary" id="btn-tut-next">${isLast ? '開始戰鬥' : '下一步'}</button>
      </div>
    `;

    box.querySelector('#btn-tut-skip').addEventListener('click', () => {
      box.remove();
      onComplete();
    });

    box.querySelector('#btn-tut-next').addEventListener('click', () => {
      if (isLast) {
        box.remove();
        onComplete();
      } else {
        stepIdx += 1;
        render();
      }
    });
  }

  render();
  parentEl.appendChild(box);
}
