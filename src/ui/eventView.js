import { resolveEventOption } from '../engine/index.js';

export function mountEventView(
  stageEl,
  runState,
  eventDef,
  { cardCatalog, unlockProgress, onDone, onStartBattle, onHeroDied }
) {
  let resultMsg = null;
  let heroDied = false;

  function render() {
    stageEl.innerHTML = `
      <div class="screen-root placeholder-root">
        <div class="reward-scroll event-scroll">
          <div class="event-tag">隨機事件</div>
          <h2>${eventDef.title}</h2>
          <p class="event-desc">${eventDef.description}</p>
          <div class="event-status">目前生命：${runState.heroHp}/${runState.heroMaxHp} ｜ 水票：${runState.tickets}</div>

          ${
            resultMsg === null
              ? `
            <div class="event-options">
              ${eventDef.options
                .map((opt) => {
                  const disabled = opt.costTickets > 0 && runState.tickets < opt.costTickets;
                  return `
                    <button class="btn event-opt-btn" data-opt-id="${opt.id}" ${disabled ? 'disabled' : ''}>
                      ${opt.label}${disabled ? '（水票不足）' : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>
          `
              : `
            <div class="event-result">${resultMsg}</div>
            <button class="btn primary" id="btn-event-continue">${heroDied ? '返回主畫面' : '繼續前進'}</button>
          `
          }
        </div>
      </div>
    `;

    stageEl.querySelectorAll('[data-opt-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = resolveEventOption(runState, eventDef.id, btn.dataset.optId, {
          cardCatalog,
          unlockProgress
        });
        if (res.startBattle) {
          onStartBattle(res.startBattle);
          return;
        }
        resultMsg = res.message;
        heroDied = res.heroDied;
        render();
      });
    });

    stageEl.querySelector('#btn-event-continue')?.addEventListener('click', () => {
      if (heroDied) onHeroDied();
      else onDone();
    });
  }

  render();
}
