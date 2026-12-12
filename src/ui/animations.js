import { soundManager } from './audio.js';

/**
 * Plays <=0.6s DOM animations and sound effects driven purely by Engine events.
 */
export function playBattleEvents(stageEl, events, fastMode = false) {
  if (!events || events.length === 0) return;

  for (const ev of events) {
    if (ev.type === 'WATER_DIVERTED') {
      soundManager.playWater();
      const laneEl = stageEl.querySelector(`.lane-row[data-lane="${ev.lane}"]`);
      if (laneEl) {
        laneEl.classList.add('anim-water-surge');
        setTimeout(() => laneEl.classList.remove('anim-water-surge'), fastMode ? 260 : 500);
      }
    } else if (ev.type === 'CARD_PLAYED') {
      soundManager.playPaper();
    } else if (ev.type === 'UNIT_SUMMONED') {
      soundManager.playSummon();
    } else if (ev.type === 'UNIT_DIED') {
      soundManager.playDeath();
    } else if (ev.type === 'LANE_CLEANSED') {
      soundManager.playCleanse();
      const laneEl = stageEl.querySelector(`.lane-row[data-lane="${ev.lane}"]`);
      if (laneEl) {
        laneEl.classList.add('anim-cleanse-aura');
        setTimeout(() => laneEl.classList.remove('anim-cleanse-aura'), fastMode ? 280 : 520);
      }
    } else if (ev.type === 'FLOOD_TRIGGERED') {
      soundManager.playWater();
      const laneEl = stageEl.querySelector(`.lane-row[data-lane="${ev.lane}"]`);
      if (laneEl) {
        laneEl.classList.add('anim-flood-wave');
        setTimeout(() => laneEl.classList.remove('anim-flood-wave'), fastMode ? 280 : 550);
      }
    } else if (ev.type === 'UNIT_ATTACKED') {
      soundManager.playAttack();
      const attackerEl = stageEl.querySelector(
        `[data-player-unit="${ev.lane}:${ev.slot}"]`
      );
      if (attackerEl) {
        attackerEl.classList.add('anim-lunge-right');
        setTimeout(() => attackerEl.classList.remove('anim-lunge-right'), fastMode ? 220 : 400);
      }
    } else if (ev.type === 'UNIT_DAMAGED') {
      soundManager.playDamage();
      const sel =
        ev.side === 'player'
          ? `[data-player-unit="${ev.lane}:${ev.slot}"]`
          : `[data-enemy-unit="${ev.lane}:${ev.slot}"]`;
      const targetEl = stageEl.querySelector(sel);
      if (targetEl) {
        targetEl.classList.add('anim-hit-shake');
        spawnFloatingNumber(targetEl, `-${ev.amount}`, 'dmg');
        setTimeout(() => targetEl.classList.remove('anim-hit-shake'), fastMode ? 200 : 380);
      }
    } else if (ev.type === 'UNIT_HEALED') {
      const targetEl = stageEl.querySelector(
        `[data-player-unit="${ev.lane}:${ev.slot}"]`
      );
      if (targetEl) {
        spawnFloatingNumber(targetEl, `+${ev.amount}`, 'heal');
      }
    } else if (ev.type === 'CORE_DAMAGED') {
      soundManager.playDamage();
      const coreEl = stageEl.querySelector('[data-core-target]');
      if (coreEl) {
        coreEl.classList.add('anim-hit-shake');
        spawnFloatingNumber(coreEl, `-${ev.amount}`, 'dmg');
        setTimeout(() => coreEl.classList.remove('anim-hit-shake'), fastMode ? 200 : 380);
      }
    } else if (ev.type === 'HERO_DAMAGED') {
      soundManager.playDamage();
      const heroEl = stageEl.querySelector('[data-hero-target]');
      if (heroEl) {
        heroEl.classList.add('anim-hit-shake');
        spawnFloatingNumber(heroEl, `-${ev.amount}`, 'dmg');
        setTimeout(() => heroEl.classList.remove('anim-hit-shake'), fastMode ? 200 : 380);
      }
    }
  }
}

function spawnFloatingNumber(anchorEl, text, kind) {
  const badge = document.createElement('div');
  badge.className = `float-num ${kind}`;
  badge.textContent = text;
  anchorEl.appendChild(badge);
  setTimeout(() => badge.remove(), 580);
}
