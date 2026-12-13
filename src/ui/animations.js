import { soundManager } from './audio.js';

const LANE_NAMES = { north: '北渠', mid: '中渠', south: '南渠' };
const ATTACK_INTENTS = new Set([
  'attack',
  'switch_lane_attack',
  'attack_and_heal_core',
  'three_blade_split',
  'breach_charge'
]);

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
      const slotSel =
        ev.side === 'player'
          ? `[data-player-slot="${ev.lane}:${ev.slot}"]`
          : `[data-enemy-slot="${ev.lane}:${ev.slot}"]`;
      const slotEl = stageEl.querySelector(slotSel);
      if (slotEl) {
        slotEl.classList.add('anim-unit-died');
        spawnFloatingNumber(slotEl, `💀 ${ev.name || '單位'} 陣亡`, 'death');
        setTimeout(() => slotEl.classList.remove('anim-unit-died'), fastMode ? 450 : 850);
      }
      spawnDeathToast(
        stageEl,
        `💀 ${LANE_NAMES[ev.lane] || ''} ${ev.side === 'player' ? '我方' : '敵方'}「${ev.name || '單位'}」陣亡！`,
        ev.side === 'player' ? 'player' : 'enemy'
      );
    } else if (ev.type === 'ENEMY_INTENT_EXECUTED') {
      if (ATTACK_INTENTS.has(ev.intent?.type)) {
        soundManager.playAttack();
        const enemyEl = stageEl.querySelector(`[data-enemy-unit="${ev.lane}:${ev.slot}"]`);
        if (enemyEl) {
          enemyEl.classList.add('anim-lunge-left');
          setTimeout(() => enemyEl.classList.remove('anim-lunge-left'), fastMode ? 240 : 440);
        }
        const targetLane = ev.intent?.targetLane || ev.lane;
        const laneEl = stageEl.querySelector(`.lane-row[data-lane="${targetLane}"]`);
        if (laneEl) {
          laneEl.classList.add('anim-enemy-strike');
          setTimeout(() => laneEl.classList.remove('anim-enemy-strike'), fastMode ? 240 : 440);
        }
      }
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
    } else if (ev.type === 'UNIT_BUFFED') {
      const targetEl = stageEl.querySelector(
        `[data-player-unit="${ev.lane}:${ev.slot}"]`
      );
      if (targetEl) {
        spawnFloatingNumber(targetEl, `+${ev.hpDelta} 血`, 'heal');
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
  setTimeout(() => badge.remove(), kind === 'death' ? 1100 : 580);
}

function spawnDeathToast(stageEl, message, side) {
  const host = stageEl.querySelector('.battle-root') || stageEl;
  const existing = host.querySelector('.death-toast-banner');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `death-toast-banner death-${side}`;
  toast.textContent = message;
  host.appendChild(toast);
  setTimeout(() => toast.remove(), 1800);
}
