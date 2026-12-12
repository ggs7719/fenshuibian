import { resolveEventOption } from '../engine/index.js';
import { getStageAmbientHtml } from './ambientLayer.js';
import { soundManager } from './audio.js';
import { renderInkSvgArt } from './inkSvgArt.js';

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
        ${getStageAmbientHtml()}
        <div class="reward-scroll event-scroll">
          <div class="rest-header-badge">臨汴奇遇</div>
          <h2>${eventDef.title}</h2>
          <div class="scene-banner">${renderInkSvgArt(eventDef.id, eventDef.title)}</div>
          <p class="event-desc">${eventDef.description}</p>
          <div class="event-status">目前生命：<strong>${runState.heroHp}/${runState.heroMaxHp}</strong> ｜ 水票：<strong>${runState.tickets}</strong></div>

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
            <button class="btn primary" id="btn-event-continue">${heroDied ? '前往結算' : '繼續前進'}</button>
          `
          }
        </div>
      </div>
    `;

    stageEl.querySelectorAll('[data-opt-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playPaper();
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
