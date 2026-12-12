const TUTORIAL_STEPS = [
  {
    title: '教學 1/4：看敵人意圖',
    text: '敵人頭上的紅色標籤會提前顯示下回合行動（例如攻擊哪條水道或截水）。先看清意圖，再決定如何分水與站位！'
  },
  {
    title: '教學 2/4：分水系統',
    text: '點選水道左側「分水 (-1水)」可使該水道水位 +1（上限 3）：1 涓流回合結束回血、2 暢流攻擊 +1、3 洪流回合結束自動打敵方前排 2 點（空渠打水閘 1 點）。回合結束所有水位會衰減 1。'
  },
  {
    title: '教學 3/4：出牌與取捨',
    text: '水量同時是「出牌」與「分水」的共用資源。點選下方手牌，再點選亮起的高亮格子或水道即可召喚單位或施放法術。'
  },
  {
    title: '教學 4/4：單位攻擊',
    text: '單位召喚當回合會進入「整備中」（具速攻者除外）。下回合亮綠框後，點選單位再點同水道敵方前排（或空渠打敵方水閘）即可攻擊！'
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
