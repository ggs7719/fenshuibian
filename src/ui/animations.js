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
        setTimeout(() => laneEl.classList.remove('anim-water-surge'), fastMode ? 280 : 540);
      }
    } else if (ev.type === 'WATER_LEVEL_CHANGED') {
      const delta = (ev.to ?? 0) - (ev.from ?? 0);
      const laneEl = stageEl.querySelector(`.lane-row[data-lane="${ev.lane}"]`);
      if (laneEl && delta !== 0) {
        const cls = delta > 0 ? 'anim-water-surge' : 'anim-water-drain';
        if (delta > 0) soundManager.playWater();
        laneEl.classList.add(cls);
        setTimeout(() => laneEl.classList.remove(cls), fastMode ? 280 : 540);
        const ctrlEl = laneEl.querySelector('.lane-controls');
        if (ctrlEl) {
          spawnFloatingNumber(
            ctrlEl,
            delta > 0 ? `💧 水位 +${delta} (${ev.to}/3)` : `💨 水位 ${delta} (${ev.to}/3)`,
            delta > 0 ? 'water-up' : 'water-down'
          );
        }
      }
    } else if (ev.type === 'CARD_PLAYED') {
      soundManager.playPaper();
      if (ev.target?.lane) {
        const laneEl = stageEl.querySelector(`.lane-row[data-lane="${ev.target.lane}"]`);
        if (laneEl) {
          laneEl.classList.add('anim-spell-cast');
          setTimeout(() => laneEl.classList.remove('anim-spell-cast'), fastMode ? 240 : 420);
        }
      }
    } else if (ev.type === 'UNIT_SUMMONED') {
      soundManager.playSummon();
      const sel =
        ev.side === 'enemy'
          ? `[data-enemy-unit="${ev.lane}:${ev.slot}"]`
          : `[data-player-unit="${ev.lane}:${ev.slot}"]`;
      const unitEl = stageEl.querySelector(sel);
      if (unitEl) {
        unitEl.classList.add('anim-card-deploy');
        setTimeout(() => unitEl.classList.remove('anim-card-deploy'), fastMode ? 280 : 480);
      }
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
    } else if (ev.type === 'LANE_POLLUTED') {
      soundManager.playDamage();
      const laneEl = stageEl.querySelector(`.lane-row[data-lane="${ev.lane}"]`);
      if (laneEl) {
        laneEl.classList.add('anim-lane-polluted');
        setTimeout(() => laneEl.classList.remove('anim-lane-polluted'), fastMode ? 320 : 600);
        const ctrlEl = laneEl.querySelector('.lane-controls');
        if (ctrlEl) {
          spawnFloatingNumber(ctrlEl, '☠️ 水道受污染！', 'pollute');
        }
      }
    } else if (ev.type === 'POLLUTION_BLOCKED') {
      const ctrlEl = stageEl.querySelector(`.lane-row[data-lane="${ev.lane}"] .lane-controls`);
      if (ctrlEl) {
        spawnFloatingNumber(ctrlEl, '🛡 免疫污染', 'heal');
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
        if (ev.source === 'pollution') {
          targetEl.classList.add('anim-pollution-tick');
          spawnPollutionBurst(targetEl);
          spawnFloatingNumber(targetEl, `☠️ -${ev.amount}`, 'pollute-dmg');
          setTimeout(() => targetEl.classList.remove('anim-pollution-tick'), fastMode ? 300 : 540);
        } else {
          targetEl.classList.add('anim-hit-shake');
          spawnImpactSlash(targetEl);
          spawnFloatingNumber(targetEl, `-${ev.amount}`, 'dmg');
          setTimeout(() => targetEl.classList.remove('anim-hit-shake'), fastMode ? 240 : 420);
        }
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
      const corePanel = stageEl.querySelector('[data-core-target]');
      const coreVisual =
        corePanel?.querySelector('.portrait-frame, .core-art-wrap') || corePanel;
      if (corePanel) {
        corePanel.classList.add('anim-hit-shake');
        setTimeout(() => corePanel.classList.remove('anim-hit-shake'), fastMode ? 240 : 420);
      }
      if (coreVisual) {
        spawnImpactSlash(coreVisual);
        spawnFloatingNumber(coreVisual, `-${ev.amount}`, 'dmg');
      }
    } else if (ev.type === 'HERO_DAMAGED') {
      soundManager.playDamage();
      const heroPanel = stageEl.querySelector('[data-hero-target]');
      const heroVisual = heroPanel?.querySelector('.portrait-frame') || heroPanel;
      if (heroPanel) {
        heroPanel.classList.add('anim-hit-shake');
        setTimeout(() => heroPanel.classList.remove('anim-hit-shake'), fastMode ? 240 : 420);
      }
      if (heroVisual) {
        spawnImpactSlash(heroVisual);
        spawnFloatingNumber(heroVisual, `-${ev.amount}`, 'dmg');
      }
    }
  }
}

function spawnImpactSlash(anchorEl) {
  const slash = document.createElement('div');
  slash.className = 'impact-slash';
  anchorEl.appendChild(slash);
  setTimeout(() => slash.remove(), 420);
}

function spawnPollutionBurst(anchorEl) {
  const burst = document.createElement('div');
  burst.className = 'pollution-burst';
  anchorEl.appendChild(burst);
  setTimeout(() => burst.remove(), 540);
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

function describeStep(stepEvents) {
  const flood = stepEvents.find((e) => e.type === 'FLOOD_TRIGGERED');
  if (flood) {
    return `🌊 ${LANE_NAMES[flood.lane] || ''}洪流結算 → 對${flood.targetType === 'core' ? '敵方水閘' : '敵方前排'}造成 ${flood.amount} 傷`;
  }
  const tide = stepEvents.find((e) => e.type === 'HIGH_TIDE_TRIGGERED');
  if (tide) {
    return `🌊 漲潮結算：全水道 +1 水，敵方水閘 -${tide.coreDamage} 血`;
  }
  const enemyAct = stepEvents.find((e) => e.type === 'ENEMY_INTENT_EXECUTED');
  if (enemyAct) {
    const laneLabel = LANE_NAMES[enemyAct.intent?.targetLane || enemyAct.lane] || '';
    const dmgEv = stepEvents.find((e) => e.type === 'UNIT_DAMAGED' || e.type === 'HERO_DAMAGED');
    const dmgStr = dmgEv ? `（造成 ${dmgEv.amount} 傷）` : '';
    return `⚔ ${laneLabel}敵方行動：${enemyAct.intent?.label || '行動'}${dmgStr}`;
  }
  const pollApply = stepEvents.find((e) => e.type === 'LANE_POLLUTED');
  if (pollApply) {
    return `☠️ ${LANE_NAMES[pollApply.lane] || ''}遭到污染！`;
  }
  const pollDmg = stepEvents.find((e) => e.type === 'UNIT_DAMAGED' && e.source === 'pollution');
  if (pollDmg) {
    return `☠️ ${LANE_NAMES[pollDmg.lane] || ''}污染結算：我方單位受 ${pollDmg.amount} 傷`;
  }
  const heroHeal = stepEvents.find((e) => e.type === 'HERO_HEALED');
  if (heroHeal) {
    return `💧 涓流滋養：沈清回復 +${heroHeal.amount} 血`;
  }
  return '';
}

function groupSequentialSteps(events) {
  const steps = [];
  let current = [];
  const flush = () => {
    if (current.length > 0) {
      steps.push(current);
      current = [];
    }
  };
  for (const ev of events) {
    if (
      ev.type === 'ENEMY_INTENT_EXECUTED' ||
      ev.type === 'FLOOD_TRIGGERED' ||
      ev.type === 'HIGH_TIDE_TRIGGERED' ||
      ev.type === 'LANE_POLLUTED' ||
      (ev.type === 'UNIT_DAMAGED' && ev.source === 'pollution') ||
      ev.type === 'HERO_HEALED'
    ) {
      flush();
      current.push(ev);
    } else if (ev.type === 'TURN_STARTED' || ev.type === 'BATTLE_ENDED') {
      flush();
      steps.push([ev]);
    } else {
      current.push(ev);
    }
  }
  flush();
  return steps;
}

/**
 * Plays end-of-turn effects and enemy unit attacks one by one so the player
 * can clearly follow each step of the turn resolution.
 */
export function playBattleEventsSequentially(stageEl, events, fastMode = false, onStepLabel, onDone) {
  const steps = groupSequentialSteps(events || []);
  if (steps.length <= 1) {
    playBattleEvents(stageEl, events, fastMode);
    if (onDone) onDone();
    return;
  }

  const stepMs = fastMode ? 220 : 520;
  let idx = 0;

  function runNext() {
    if (idx >= steps.length) {
      if (onDone) onDone();
      return;
    }
    const step = steps[idx++];
    const label = describeStep(step);
    if (onStepLabel) onStepLabel(step, label);
    playBattleEvents(stageEl, step, fastMode);
    const delay = label ? stepMs : Math.round(stepMs * 0.45);
    setTimeout(runNext, delay);
  }

  runNext();
}
