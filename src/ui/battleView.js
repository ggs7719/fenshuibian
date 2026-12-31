import {
  LANES,
  LANE_LABELS,
  MAX_WATER_LEVEL,
  canUnitAttack,
  dispatch,
  getCardEffectiveCost,
  getEnemyEffectiveAtk,
  getHeroSkillCost,
  getLegalAttackTargets,
  getUnitEffectiveAtk,
  getWaterLevelName,
  loadSettings,
  saveSettings
} from '../engine/index.js';
import { playBattleEvents, playBattleEventsSequentially } from './animations.js';
import { getStageAmbientHtml } from './ambientLayer.js';
import { soundManager } from './audio.js';
import { renderCardArtHtml, renderRarityGemHtml } from './cardArt.js';
import { isFullscreen, toggleFullscreen } from './scale.js';
import { showTutorialOverlay } from './tutorialTips.js';

const KEYWORD_TIPS = {
  順流: '所在水道水位 ≥ 2 時發動額外效果。',
  逆流: '所在水道水位 ＝ 0 時發動額外效果。',
  蓄水: '死亡時返還指定水量。',
  淨化: '解除水道污染狀態。',
  遠程: '可攻擊任意水道的敵方前排或核心。',
  保留: '回合結束時不會被棄掉。',
  速攻: '召喚當回合即可進行攻擊。',
  建築卡: '佔據我方站位格，不能攻擊但可被敵人攻擊，適用水位效果。',
  戰吼: '召喚進場時立即觸發效果。'
};

const WATER_METER_TIP =
  '0 乾涸：敵攻 +1（逆流發動）｜1 涓流：敵攻後我方回復 1（不衰減）｜2 暢流：我方攻 +1、單位卡費 -1（不衰減）｜3 洪流：打敵前排 3（空渠核心 2），結算後降回 1';

function getIntentTooltip(intent, targetLaneState, unit = null) {
  if (!intent) return '';
  let dryNote = '';
  if (targetLaneState && targetLaneState.waterLevel === 0) {
    if (unit?.enemyId === 'drought_walker') {
      dryNote = `（基礎 ${unit.atk} + 全域乾涸 +1 + 乾涸行者被動 +2 = ${intent.value}）`;
    } else if (unit) {
      dryNote = `（基礎 ${unit.atk} + 全域乾涸 +1 = ${intent.value}）`;
    } else {
      dryNote = '（含敵方乾涸 +1）';
    }
  }
  switch (intent.type) {
    case 'attack':
      return `攻擊 ${LANE_LABELS[intent.targetLane]} 我方前排（空渠則打英雄）造成 ${intent.value} 點傷害${dryNote}`;
    case 'steal_water':
      return `截水：使 ${LANE_LABELS[intent.targetLane]} 水位 -${intent.value}`;
    case 'pollute':
      return `污染：使 ${LANE_LABELS[intent.targetLane]} 水位效果失效並於回合結束扣我方單位 1 血`;
    case 'summon':
      return `召喚新敵方單位進 ${LANE_LABELS[intent.targetLane]}（滿格則改召其他水道）`;
    case 'raise_price':
      return '漲價：下回合玩家所有手牌費用 +1';
    case 'switch_lane_attack':
      return `換渠突襲：移動至 ${LANE_LABELS[intent.targetLane]} 並造成 ${intent.value} 點傷害${dryNote}`;
    case 'attack_and_heal_core':
      return `攻擊造成 ${intent.value} 點傷害${dryNote}並回復敵方核心 ${intent.heal} 點生命`;
    case 'guard':
      return '守衛：所在水道敵方單位受到傷害 -1';
    case 'three_blade_split':
      return `三刀分流：對三條水道我方前排各造成 ${intent.unitDmg} 點傷害（空渠打英雄 ${intent.heroDmg} 點）`;
    case 'sever_river':
      return `截江：將 ${LANE_LABELS[intent.targetLane]} 水位歸零，羅三刀回復等同被截水位的生命`;
    case 'summon_lackeys':
      return `召嘍囉：於 ${(intent.targetLanes || []).map((l) => LANE_LABELS[l]).join('、')} 各召喚 1 名偷水賊`;
    case 'breach_charge':
      return `決堤衝鋒：對英雄造成「乾涸水道數 × 2${intent.bonus ? ' + 1' : ''}」點傷害（三渠有水則無傷）`;
    default:
      return intent.label || '';
  }
}

const SOURCE_LABELS = {
  combat: '戰鬥攻擊',
  unit_attack: '單位攻擊',
  enemy_attack: '敵方攻擊',
  flood: '洪流結算',
  flood_priest: '洪流祭司',
  high_tide: '漲潮破局',
  pollution: '污染扣血',
  trickle: '涓流回血',
  hero_skill: '英雄技能',
  spell: '法術效果',
  boss_split: '三刀分流',
  breach_charge: '決堤衝鋒',
  sever_river: '截江回血',
  reservoir_keyword: '蓄水返還',
  master_purifier: '清渠大師'
};

function hasAnyPlayerAction(state) {
  if (state.result) return false;
  if (state.pendingDiscard > 0) return true;

  // Can divert water?
  const canDivert =
    (state.water >= 1 || state.freeDivertsLeft > 0) &&
    LANES.some((l) => state.lanes[l].waterLevel < MAX_WATER_LEVEL);
  if (canDivert) return true;

  // Can use hero skill?
  if (!state.hero.skillUsedThisTurn && state.water >= getHeroSkillCost(state)) {
    return true;
  }

  // Can any unit attack?
  for (const lane of LANES) {
    const laneObj = state.lanes[lane];
    for (const slot of ['downstream', 'upstream']) {
      if (canUnitAttack(laneObj.playerSlots[slot], laneObj)) {
        return true;
      }
    }
  }

  // Can play any card in hand?
  const hasEmptySlot = LANES.some(
    (l) => !state.lanes[l].playerSlots.downstream || !state.lanes[l].playerSlots.upstream
  );
  const hasEnemyUnit = LANES.some(
    (l) => state.lanes[l].enemySlots.downstream || state.lanes[l].enemySlots.upstream
  );
  for (const card of state.hand) {
    if (card.type === 'unit') {
      const canPlayInAnyLane = LANES.some(
        (l) =>
          (!state.lanes[l].playerSlots.downstream || !state.lanes[l].playerSlots.upstream) &&
          getCardEffectiveCost(state, card, l) <= state.water
      );
      if (canPlayInAnyLane) return true;
      continue;
    }
    if (getCardEffectiveCost(state, card) > state.water) continue;
    if (card.type === 'building' && !hasEmptySlot) continue;
    if (
      card.type === 'spell' &&
      card.effects.some((e) => e.target === 'enemy_unit') &&
      !hasEnemyUnit
    ) {
      continue;
    }
    return true;
  }

  return false;
}

function formatLogEvents(turn, events, hero = { name: '沈清', skillName: '淨渠' }) {
  const lines = [];
  for (const ev of events) {
    switch (ev.type) {
      case 'CARD_PLAYED':
        lines.push(
          `[第${turn}回] 出牌「${ev.cardName || ''}」（花費 ${ev.cost} 水${ev.discounted ? '，暢流減費 -1' : ''}）`
        );
        break;
      case 'HIGH_TIDE_WARNING':
        lines.push(`[第${ev.turn}回] ⚠ 汛期將至：下回合起每回合全水道 +1 水且敵方水閘受漲潮傷害！`);
        break;
      case 'HIGH_TIDE_TRIGGERED':
        lines.push(
          `[第${ev.turn}回] 🌊 漲潮結算：全水道水位 +1，敵方水閘受到 ${ev.coreDamage} 點漲潮傷害`
        );
        break;
      case 'UNIT_SUMMONED':
        lines.push(
          `[第${turn}回] ${ev.side === 'player' ? '我方' : '敵方'}召喚「${ev.name}」進駐 ${LANE_LABELS[ev.lane]}`
        );
        break;
      case 'WATER_DIVERTED':
        lines.push(
          `[第${turn}回] ${LANE_LABELS[ev.lane]} 分水${ev.free ? '（免費）' : '（-1水）'} → 水位 ${ev.newLevel}`
        );
        break;
      case 'WATER_LEVEL_CHANGED':
        lines.push(`[第${turn}回] ${LANE_LABELS[ev.lane]} 水位變化：${ev.from} → ${ev.to}`);
        break;
      case 'HERO_SKILL_USED':
        lines.push(
          `[第${turn}回] ${hero.name}施放「${hero.skillName || '淨渠'}」於 ${LANE_LABELS[ev.lane]}（花費 ${ev.cost} 水）`
        );
        break;
      case 'UNIT_ATTACKED':
        lines.push(`[第${turn}回] ${LANE_LABELS[ev.lane]} 我方單位攻擊 → 預估傷害 ${ev.damage}`);
        break;
      case 'FLOOD_TRIGGERED':
        lines.push(
          `[第${turn}回] ${LANE_LABELS[ev.lane]} 洪流結算 → 對${ev.targetType === 'core' ? '敵方水閘' : '敵方前排'}造成 ${ev.amount} 傷`
        );
        break;
      case 'UNIT_DAMAGED':
        lines.push(
          `[第${turn}回] ${LANE_LABELS[ev.lane]} ${ev.side === 'player' ? '我方' : '敵方'}單位受傷 -${ev.amount}（${SOURCE_LABELS[ev.source] || ev.source}），剩 ${ev.remainingHp} 血`
        );
        break;
      case 'UNIT_HEALED':
        lines.push(
          `[第${turn}回] ${LANE_LABELS[ev.lane]} ${ev.side === 'player' ? '我方' : '敵方'}單位回復 +${ev.amount}（${SOURCE_LABELS[ev.source] || ev.source}），現 ${ev.remainingHp} 血`
        );
        break;
      case 'UNIT_BUFFED':
        lines.push(
          `[第${turn}回] ${LANE_LABELS[ev.lane]} 我方單位生命上限與當前生命 +${ev.hpDelta}`
        );
        break;
      case 'CORE_DAMAGED':
        lines.push(
          `[第${turn}回] 敵方水閘受傷 -${ev.amount}（${SOURCE_LABELS[ev.source] || ev.source}），剩 ${ev.remainingHp} 血`
        );
        break;
      case 'HERO_DAMAGED':
        lines.push(
          `[第${turn}回] ${hero.name}受傷 -${ev.amount}（${SOURCE_LABELS[ev.source] || ev.source}），剩 ${ev.remainingHp} 血`
        );
        break;
      case 'HERO_HEALED':
        lines.push(`[第${turn}回] ${hero.name}回復 +${ev.amount} 血，現 ${ev.remainingHp} 血`);
        break;
      case 'LANE_POLLUTED':
        lines.push(`[第${turn}回] ${LANE_LABELS[ev.lane]} 遭到污染（水位效果失效，回合末扣我方 1 血）`);
        break;
      case 'LANE_CLEANSED':
        lines.push(`[第${turn}回] ${LANE_LABELS[ev.lane]} 已淨化，恢復正常水流`);
        break;
      case 'WATER_GAINED':
        lines.push(`[第${turn}回] 獲得 +${ev.amount} 點水量（${SOURCE_LABELS[ev.source] || ev.source}）`);
        break;
      case 'UNIT_DIED':
        lines.push(
          `[第${turn}回] 💀 ${LANE_LABELS[ev.lane]} ${ev.side === 'player' ? '我方' : '敵方'}「${ev.name || '單位'}」陣亡`
        );
        break;
      case 'PRICE_RAISED':
        lines.push(`[第${turn}回] 算盤劉漲價：下回合所有手牌費用 +${ev.amount}`);
        break;
      case 'TURN_STARTED':
        lines.push(`--- 第 ${ev.turn} 回合開始（水量 ${ev.water}） ---`);
        break;
      default:
        break;
    }
  }
  return lines;
}

export function mountBattleView(stageEl, initialState, onBattleEnd, onStateChange) {
  let state = initialState;
  let selection = null;
  let viewingPile = null; // 'draw' | 'discard' | 'all' | null
  let logExpanded = false;
  const battleLog = [`--- 第 ${state.turn} 回合開始（水量 ${state.water}） ---`];
  let statusMsg = '請出牌、分水或點擊已就緒的單位進行攻擊。';
  let isAnimating = false;
  let turnStartSnapshot = JSON.parse(JSON.stringify(state));
  let turnStartLogLength = battleLog.length;
  let hasTurnActions = false;
  let prevHandInstanceIds = new Set();

  soundManager.setBgmMode('battle');
  if (onStateChange) onStateChange(state);

  function applyStepToDisplayState(displayState, stepEvents, finalState) {
    for (const ev of stepEvents) {
      if (ev.type === 'WATER_LEVEL_CHANGED' && displayState.lanes[ev.lane]) {
        displayState.lanes[ev.lane].waterLevel = ev.to;
      } else if (ev.type === 'LANE_POLLUTED' && displayState.lanes[ev.lane]) {
        displayState.lanes[ev.lane].polluted = true;
      } else if (ev.type === 'LANE_CLEANSED' && displayState.lanes[ev.lane]) {
        displayState.lanes[ev.lane].polluted = false;
      } else if (ev.type === 'LANE_POLLUTED' && displayState.lanes[ev.lane]) {
        displayState.lanes[ev.lane].polluted = true;
      } else if (ev.type === 'HERO_DAMAGED' || ev.type === 'HERO_HEALED') {
        displayState.hero.hp = ev.remainingHp;
      } else if (ev.type === 'CORE_DAMAGED' || ev.type === 'CORE_HEALED') {
        displayState.enemyCore.hp = ev.remainingHp;
      } else if (ev.type === 'UNIT_DAMAGED' || ev.type === 'UNIT_HEALED') {
        const slots =
          ev.side === 'player'
            ? displayState.lanes[ev.lane]?.playerSlots
            : displayState.lanes[ev.lane]?.enemySlots;
        if (slots?.[ev.slot]) {
          slots[ev.slot].hp = ev.remainingHp;
        }
      } else if (ev.type === 'UNIT_DIED') {
        const slots =
          ev.side === 'player'
            ? displayState.lanes[ev.lane]?.playerSlots
            : displayState.lanes[ev.lane]?.enemySlots;
        if (slots) slots[ev.slot] = null;
      } else if (ev.type === 'UNIT_MOVED') {
        const fromSlots =
          ev.side === 'player'
            ? displayState.lanes[ev.fromLane]?.playerSlots
            : displayState.lanes[ev.fromLane]?.enemySlots;
        const toSlots =
          ev.side === 'player'
            ? displayState.lanes[ev.toLane]?.playerSlots
            : displayState.lanes[ev.toLane]?.enemySlots;
        if (fromSlots && toSlots && fromSlots[ev.fromSlot]) {
          toSlots[ev.toSlot] = fromSlots[ev.fromSlot];
          fromSlots[ev.fromSlot] = null;
        }
      } else if (ev.type === 'UNIT_SUMMONED' && ev.side === 'enemy') {
        const finalUnit = finalState.lanes[ev.lane]?.enemySlots?.[ev.slot];
        if (displayState.lanes[ev.lane]?.enemySlots) {
          displayState.lanes[ev.lane].enemySlots[ev.slot] = finalUnit
            ? JSON.parse(JSON.stringify(finalUnit))
            : { enemyId: ev.enemyId, name: ev.name, hp: 4, maxHp: 4, atk: 2 };
        }
      } else if (ev.type === 'WATER_GAINED') {
        displayState.water += ev.amount;
      } else if (ev.type === 'PRICE_RAISED') {
        displayState.nextTurnCostModifier = (displayState.nextTurnCostModifier || 0) + ev.amount;
      } else if (ev.type === 'TURN_STARTED') {
        displayState.turn = ev.turn;
        displayState.water = ev.water;
      } else if (ev.type === 'BATTLE_ENDED') {
        displayState.result = ev.result;
      }
    }
  }

  function handleAction(action) {
    if (isAnimating) return;
    try {
      const turnBefore = state.turn;
      const prevState = state;
      const res = dispatch(state, action);
      const finalState = res.state;
      selection = null;
      const settings = loadSettings();

      if (action.type === 'END_TURN') {
        isAnimating = true;
        const displayState = JSON.parse(JSON.stringify(prevState));
        state = displayState;
        statusMsg = '回合結束，依序結算效果與敵方行動…';
        render();

        playBattleEventsSequentially(
          stageEl,
          res.events,
          settings.fastEnemyTurn,
          (stepEvents, label) => {
            applyStepToDisplayState(displayState, stepEvents, finalState);
            const stepLines = formatLogEvents(turnBefore, stepEvents, state.hero);
            if (stepLines.length > 0) {
              battleLog.push(...stepLines);
            }
            if (label) statusMsg = label;
            render();
          },
          () => {
            state = finalState;
            turnStartSnapshot = JSON.parse(JSON.stringify(finalState));
            turnStartLogLength = battleLog.length;
            hasTurnActions = false;
            isAnimating = false;
            statusMsg = formatEventsSummary(res.events) || statusMsg;
            if (onStateChange) onStateChange(state);
            render();
          }
        );
        return;
      }

      state = finalState;
      hasTurnActions = true;
      const newLines = formatLogEvents(turnBefore, res.events, state.hero);
      if (newLines.length > 0) {
        battleLog.push(...newLines);
      }
      statusMsg = formatEventsSummary(res.events) || statusMsg;
      if (state.pendingDiscard > 0) {
        statusMsg = `請點選 ${state.pendingDiscard} 張手牌棄掉。`;
      }
      if (onStateChange) onStateChange(state);
      render();
      playBattleEvents(stageEl, res.events, settings.fastEnemyTurn);
    } catch (err) {
      statusMsg = `無法執行：${err.message}`;
      render();
    }
  }

  function formatEventsSummary(events) {
    if (!events.length) return '';
    const ended = events.find((e) => e.type === 'BATTLE_ENDED');
    if (ended) {
      return ended.result === 'victory' ? '擊破敵方水閘，勝利！' : '英雄生命歸零，戰敗！';
    }
    const turnStarted = events.find((e) => e.type === 'TURN_STARTED');
    if (turnStarted) {
      return `第 ${turnStarted.turn} 回合開始，獲得 ${turnStarted.water} 點水量`;
    }
    const diverted = events.find((e) => e.type === 'WATER_DIVERTED');
    if (diverted) {
      return `${LANE_LABELS[diverted.lane]} 分水完成，水位 ${diverted.newLevel}`;
    }
    const skill = events.find((e) => e.type === 'HERO_SKILL_USED');
    if (skill) {
      return `施放「${state.hero.skillName || '淨渠'}」於 ${LANE_LABELS[skill.lane]}`;
    }
    const attacked = events.find((e) => e.type === 'UNIT_ATTACKED');
    if (attacked) {
      return `單位攻擊造成 ${attacked.damage} 點傷害`;
    }
    const summoned = events.find((e) => e.type === 'UNIT_SUMMONED');
    if (summoned) {
      return `召喚「${summoned.name}」至 ${LANE_LABELS[summoned.lane]}`;
    }
    const played = events.find((e) => e.type === 'CARD_PLAYED');
    if (played) {
      return '已施放法術牌。';
    }
    return '';
  }

  function getCardTargetMode(card) {
    if (card.type === 'unit' || card.type === 'building') return 'empty_player_slot';
    const eff = card.effects[0];
    if (!eff) return 'none';
    if (eff.target === 'selected_lane' || eff.target === 'selected_lane_friendly_units') {
      return 'lane';
    }
    if (eff.type === 'water_level_two_lanes') return 'two_lanes';
    if (eff.target === 'enemy_unit') return 'enemy_unit';
    if (eff.target === 'hero_or_friendly_unit') return 'hero_or_friendly_unit';
    return 'none'; // global spell (e.g. 淨化之雨, 分水令, 萬渠歸一)
  }

  function render() {
    const selectedCard = selection?.mode === 'card' ? state.hand[selection.handIndex] : null;
    const cardTargetMode = selectedCard ? getCardTargetMode(selectedCard) : null;
    const legalAttackTargets =
      selection?.mode === 'attack'
        ? getLegalAttackTargets(state, selection.lane, selection.slot)
        : [];

    const isHeroTargetable = cardTargetMode === 'hero_or_friendly_unit';
    const isCoreTargetable = legalAttackTargets.some((t) => t.type === 'enemy_core');
    const heroSkillCost = getHeroSkillCost(state);
    const canDivertFree = state.freeDivertsLeft > 0;
    const settings = loadSettings();
    const shouldHighlightEndTurn = !state.result && !hasAnyPlayerAction(state);
    const canUseHeroSkill =
      !state.hero.skillUsedThisTurn &&
      state.water >= heroSkillCost &&
      !state.result &&
      state.pendingDiscard === 0;

    stageEl.innerHTML = `
      <div class="battle-root">
        ${getStageAmbientHtml()}
        <header class="top-bar">
          <div class="title">《分水汴》</div>
          <div class="turn-info">第 ${state.turn} 回合</div>
          ${
            state.turn === 8
              ? '<div class="tide-warning-tag">⚠ 汛期將至</div>'
              : state.turn >= 9
                ? `<div class="tide-active-tag">🌊 漲潮中 (水閘-${state.turn - 8})</div>`
                : ''
          }
          <div class="status-msg">${statusMsg}</div>
          ${state.cardCostModifier > 0 ? `<div class="price-raise-tag">漲價：本回卡費 +${state.cardCostModifier}</div>` : ''}
          ${canDivertFree ? `<div class="free-divert-tag">免費分水剩 ${state.freeDivertsLeft} 次</div>` : ''}
          <button class="btn" id="btn-reset-turn" title="還原本回合所有出牌、分水與攻擊" ${!hasTurnActions || isAnimating || state.result ? 'disabled' : ''}>重置本回</button>
          <button class="btn ${logExpanded ? 'primary' : ''}" id="btn-toggle-log">戰況紀錄 (${battleLog.length}) ${logExpanded ? '▴' : '▾'}</button>
          <button class="btn" id="btn-open-tutorial" title="開啟教學說明">教學</button>
          <button class="btn" id="btn-battle-fullscreen" title="切換全螢幕">${isFullscreen() ? '退出全螢幕' : '全螢幕'}</button>
          <button class="btn" id="btn-toggle-speed" title="切換敵方回合動畫速度">${settings.fastEnemyTurn ? '敵回：加速' : '敵回：正常'}</button>
          <button class="btn" id="btn-toggle-mute" title="切換音效靜音">${settings.muted ? '靜音中' : '音效開'}</button>
          <button class="btn" data-view-pile="all">牌組 (${state.drawPile.length + state.hand.length + state.discardPile.length})</button>
          <button class="btn danger" id="btn-retreat" title="放棄本輪並前往結算" ${state.result ? 'disabled' : ''}>撤退</button>
        </header>

        ${
          logExpanded
            ? `
          <div class="battle-log-drawer">
            <div class="log-drawer-header">
              <strong>戰況計算過程紀錄</strong>
              <button class="btn" id="btn-close-log">收合</button>
            </div>
            <div class="log-drawer-body">
              ${battleLog
                .slice()
                .reverse()
                .map((line) => `<div class="log-line">${line}</div>`)
                .join('')}
            </div>
          </div>
        `
            : ''
        }

        <div class="arena">
          <aside class="side-panel hero-panel ${state.hero.faction === 'pirate' ? 'hero-pirate' : ''} ${isHeroTargetable ? 'targetable' : ''}" data-hero-target>
            <div class="panel-label">我方水庫（英雄）</div>
            <div class="portrait-frame">
              ${
                state.hero.faction === 'pirate'
                  ? '<div class="pirate-hero-emblem" title="水上漂・江小魚"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M12 40 V8 M12 9 L38 14 L30 21 L38 28 L12 29" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.5" stroke-linejoin="round"/></svg><span>江小魚</span></div>'
                  : `<img class="hero-portrait" src="./assets/hero_shenqing.webp" alt="${state.hero.name}" />`
              }
            </div>
            <div class="entity-name">${state.hero.name}</div>
            <div class="hp-bar">生命：${state.hero.hp} / ${state.hero.maxHp}</div>
            <div class="water-pool">水量：<span>${state.water}</span> / ${Math.max(state.maxWater, state.water)}</div>
            <button
              class="btn hero-skill-btn ${canUseHeroSkill ? 'hero-skill-ready' : ''} ${selection?.mode === 'hero_skill' ? 'selected' : ''}"
              data-hero-skill
              ${!canUseHeroSkill ? 'disabled' : ''}
            >
              ${state.hero.faction === 'pirate' ? '截流' : '淨渠'} (${heroSkillCost}水)${state.hero.skillUsedThisTurn ? ' [已用]' : ''}
            </button>
            <div class="hint-small">${
              state.hero.faction === 'pirate'
                ? '指定水道水位 -1；若因此乾涸對敵水閘造成 1 傷'
                : '淨化一條水道並回復該渠我方單位 1 血'
            }</div>
            <div class="water-legend-mini">
              <div><strong>0 乾涸</strong>：敵攻 +1</div>
              <div><strong>1 涓流</strong>：敵攻後回1</div>
              <div><strong>2 暢流</strong>：攻+1 費-1</div>
              <div><strong>3 洪流</strong>：打3(核2)→1</div>
            </div>
          </aside>

          <main class="lanes-container">
            ${LANES.map((lane) => {
              const laneObj = state.lanes[lane];
              const isLaneTargetable =
                cardTargetMode === 'lane' ||
                cardTargetMode === 'two_lanes' ||
                selection?.mode === 'hero_skill' ||
                (selection?.mode === 'rope_dest' && selection.validLanes.includes(lane));
              const isPickedFirstLane =
                selection?.mode === 'card' && selection.pickedLanes?.includes(lane);
              return `
                <div class="lane-row water-lv-${laneObj.waterLevel} ${laneObj.polluted ? 'polluted' : ''} ${isLaneTargetable ? 'lane-targetable' : ''} ${isPickedFirstLane ? 'selected' : ''}" data-lane="${lane}">
                  <div class="lane-controls">
                    <div class="lane-name">${LANE_LABELS[lane]}</div>
                    <div class="water-meter" title="${WATER_METER_TIP}">
                      ${[1, 2, 3]
                        .map((lv) => `<span class="pip ${laneObj.waterLevel >= lv ? 'filled' : ''}"></span>`)
                        .join('')}
                      <span class="water-num">${laneObj.waterLevel}/3 (${getWaterLevelName(laneObj.waterLevel)})</span>
                    </div>
                    ${laneObj.polluted ? '<div class="polluted-tag">污染</div>' : ''}
                    <button
                      class="btn divert-btn"
                      data-divert="${lane}"
                      ${(state.water < 1 && !canDivertFree) || laneObj.waterLevel >= MAX_WATER_LEVEL || state.result || state.pendingDiscard > 0 ? 'disabled' : ''}
                    >
                      ${canDivertFree ? '分水 (免費)' : '分水 (-1水)'}
                    </button>
                  </div>

                  <div class="slots-group player-slots">
                    ${['upstream', 'downstream']
                      .map((slot) => renderPlayerSlot(lane, slot, laneObj, cardTargetMode, selectedCard))
                      .join('')}
                  </div>

                  <div class="lane-divider">→</div>

                  <div class="slots-group enemy-slots">
                    ${['downstream', 'upstream']
                      .map((slot) => renderEnemySlot(lane, slot, laneObj, legalAttackTargets, cardTargetMode))
                      .join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </main>

          <aside class="side-panel core-panel ${isCoreTargetable ? 'targetable' : ''}" data-core-target>
            <div class="panel-label">敵方目標</div>
            ${
              Object.values(state.lanes).some(
                (l) =>
                  l.enemySlots.downstream?.enemyId === 'luo_sandao' ||
                  l.enemySlots.upstream?.enemyId === 'luo_sandao'
              )
                ? '<div class="portrait-frame"><img class="hero-portrait boss-portrait" src="./assets/boss_luosandao.webp" alt="羅三刀" /></div>'
                : `<div class="core-art-wrap">${renderCardArtHtml({ id: 'enemy_sluice_gate', name: '敵方水閘', faction: 'pirate' })}</div>`
            }
            <div class="entity-name">${state.enemyCore.name}</div>
            <div class="hp-bar enemy-hp">水閘血量：${state.enemyCore.hp} / ${state.enemyCore.maxHp}</div>
            <div class="hint-small">${
              Object.values(state.lanes).some(
                (l) =>
                  l.enemySlots.downstream?.enemyId === 'luo_sandao' ||
                  l.enemySlots.upstream?.enemyId === 'luo_sandao'
              )
                ? '擊破水閘即獲勝；中渠有羅三刀鎮守須先擊破，北／南空渠可直接打閘。'
                : '擊破水閘即獲勝；空渠時可直接攻擊水閘。'
            }</div>
            ${
              Object.values(state.lanes).some(
                (l) =>
                  l.enemySlots.downstream?.enemyId === 'luo_sandao' ||
                  l.enemySlots.upstream?.enemyId === 'luo_sandao'
              )
                ? state.enemyCore.hp <= 12
                  ? '<div class="boss-rage-hint active">🔥 狂暴生效中！三刀／決堤傷害 +1</div>'
                  : '<div class="boss-rage-hint">水閘 ≤12 血時羅三刀狂暴（三刀／決堤傷 +1）</div>'
                : ''
            }
          </aside>
        </div>

        <footer class="bottom-bar">
          <button class="pile-box pile-btn" data-view-pile="draw" title="點擊查看抽牌堆">抽牌堆<br/><strong>${state.drawPile.length}</strong></button>
          <div class="hand-center-wrap">
            <div class="hand-inspect-hint">💡 長按卡片可以放大查看完整說明（電腦可按右鍵或點 ⓘ）</div>
            <div class="hand-row">
            ${(() => {
              let drawStagger = 0;
              return state.hand
                .map((card, idx) => {
                  const isSelected = selection?.mode === 'card' && selection.handIndex === idx;
                  const isDiscardMode = state.pendingDiscard > 0;
                  const isNewlyDrawn = !isAnimating && !prevHandInstanceIds.has(card.instanceId);
                  const drawDelayMs = isNewlyDrawn ? Math.min(drawStagger++, 6) * 55 : 0;
                  const baseCost = getCardEffectiveCost(state, card, null);
                const minCost =
                  card.type === 'unit'
                    ? Math.min(
                        ...LANES.filter(
                          (l) =>
                            !state.lanes[l].playerSlots.downstream ||
                            !state.lanes[l].playerSlots.upstream
                        ).map((l) => getCardEffectiveCost(state, card, l)),
                        baseCost
                      )
                    : baseCost;
                const affordable = isDiscardMode || (state.water >= minCost && !state.result);
                const hasDiscount = card.type === 'unit' && minCost < baseCost;
                const kwTip = (card.keywords || [])
                  .map((kw) => (KEYWORD_TIPS[kw] ? `${kw}：${KEYWORD_TIPS[kw]}` : kw))
                  .join('｜');
                  return `
                  <button
                    class="card rarity-${card.rarity} type-${card.type} ${isSelected ? 'selected' : ''} ${isDiscardMode ? 'targetable' : ''} ${!affordable ? 'unaffordable' : ''} ${isNewlyDrawn ? 'anim-card-drawn' : ''}"
                    data-card-index="${idx}"
                    data-card-id="${card.id}"
                    data-card-upgraded="${card.upgraded ? '1' : '0'}"
                    title="${kwTip ? `${kwTip}｜` : ''}點擊或右鍵查看詳細說明"
                    data-affordable="${affordable ? '1' : '0'}"
                    ${isNewlyDrawn ? `style="animation-delay:${drawDelayMs}ms;"` : ''}
                  >
                    <div class="card-top">
                      <span class="card-cost ${baseCost > card.cost ? 'cost-increased' : hasDiscount ? 'cost-discounted' : ''}">
                        ${hasDiscount ? `${minCost}~${baseCost}水` : `${baseCost}水`}
                      </span>
                      <span class="card-type-badge badge-${card.type}">${card.type === 'unit' ? '單位' : card.type === 'building' ? '建築' : '法術'}</span>
                      <span class="inspect-mini-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
                    </div>
                    ${renderCardArtHtml(card)}
                    <div class="card-name">${card.name}${card.upgraded ? '＋' : ''}</div>
                    <div class="card-text">${card.text}</div>
                    <div class="card-stats stats-${card.type}">
                      ${card.type === 'unit' ? `攻 ${card.atk} ／ 血 ${card.hp}` : card.type === 'building' ? `⛩ 耐久 ${card.hp}` : '✦ 即時法術'}
                    </div>
                  </button>
                `;
                })
                .join('');
            })()}
            </div>
          </div>
          <button class="pile-box pile-btn" data-view-pile="discard" title="點擊查看棄牌堆">棄牌堆<br/><strong>${state.discardPile.length}</strong></button>
          <button class="btn end-turn-btn ${shouldHighlightEndTurn ? 'end-turn-highlight' : ''}" data-end-turn ${state.result || state.pendingDiscard > 0 ? 'disabled' : ''}>
            結束回合${shouldHighlightEndTurn ? '<br/><small>無可執行動作</small>' : ''}
          </button>
        </footer>

        ${renderPileModal()}

        ${
          state.result
            ? `
          <div class="overlay">
            <div class="modal">
              <h2>${state.result === 'victory' ? '戰鬥勝利！' : '戰鬥失敗'}</h2>
              <p>${state.result === 'victory' ? '成功擊破敵方水閘。' : `${state.hero.name}生命歸零。`}</p>
              <button class="btn primary" data-battle-continue>${state.result === 'victory' ? '領取獎勵' : '返回主畫面'}</button>
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;

    if (!isAnimating) {
      prevHandInstanceIds = new Set(state.hand.map((c) => c.instanceId));
    }
    bindEvents();
  }

  function renderPlayerSlot(lane, slot, laneObj, cardTargetMode, selectedCard) {
    const unit = laneObj.playerSlots[slot];
    const slotLabel = slot === 'upstream' ? '上游' : '下游(前)';
    if (!unit) {
      const slotCost = selectedCard ? getCardEffectiveCost(state, selectedCard, lane) : null;
      const canPayForSlot = slotCost === null || state.water >= slotCost;
      const targetable = cardTargetMode === 'empty_player_slot' && canPayForSlot;
      const isDiscounted = selectedCard?.type === 'unit' && !laneObj.polluted && laneObj.waterLevel >= 2;
      return `
        <div class="slot empty ${targetable ? 'targetable' : ''}" data-player-slot="${lane}:${slot}">
          <span class="slot-label">${slotLabel}</span>
          <span class="slot-empty-text">${
            targetable
              ? isDiscounted
                ? `暢流 ${slotCost}水 (-1)`
                : `${slotCost}水 召喚`
              : '空位'
          }</span>
        </div>
      `;
    }
    const ready = canUnitAttack(unit, laneObj) && !state.result && state.pendingDiscard === 0;
    const isSelected =
      selection?.mode === 'attack' && selection.lane === lane && selection.slot === slot;
    const isHealTarget = cardTargetMode === 'hero_or_friendly_unit';
    const effAtk = getUnitEffectiveAtk(unit, laneObj, state);

    return `
      <div
        class="slot unit player-unit ${ready ? 'ready' : ''} ${isSelected ? 'selected' : ''} ${isHealTarget ? 'targetable' : ''}"
        data-player-unit="${lane}:${slot}"
        data-card-id="${unit.cardId}"
        title="右鍵或點 ⓘ 查看單位詳細說明"
      >
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
        ${renderCardArtHtml({ id: unit.cardId, name: unit.name, faction: unit.faction || state.hero?.faction || 'purifier' })}
        <div class="unit-name">${unit.name}</div>
        <div class="unit-stats">${unit.type === 'building' ? '建築' : `攻 ${effAtk}`} / 血 ${unit.hp}/${unit.maxHp}</div>
        <div class="unit-state">${unit.type === 'building' ? '建築物' : ready ? '可攻擊' : unit.hasAttacked ? '已攻擊' : effAtk <= 0 && !unit.summonedThisTurn ? '無攻擊力' : '整備中'}</div>
      </div>
    `;
  }

  function renderEnemySlot(lane, slot, laneObj, legalAttackTargets, cardTargetMode) {
    const unit = laneObj.enemySlots[slot];
    const slotLabel = slot === 'downstream' ? '前排' : '後排';
    if (!unit) {
      return `
        <div class="slot empty enemy-empty" data-enemy-slot="${lane}:${slot}">
          <span class="slot-label">${slotLabel}</span>
          <span class="slot-empty-text">空位</span>
        </div>
      `;
    }
    const isAttackTarget = legalAttackTargets.some(
      (t) => t.type === 'enemy_unit' && t.lane === lane && t.slot === slot
    );
    const isSpellTarget = cardTargetMode === 'enemy_unit';
    const targetLaneObj = unit.intent ? state.lanes[unit.intent.targetLane] : null;
    let displayIntent = unit.intent;
    if (
      unit.intent &&
      (unit.intent.type === 'attack' ||
        unit.intent.type === 'switch_lane_attack' ||
        unit.intent.type === 'attack_and_heal_core')
    ) {
      const liveAtk = getEnemyEffectiveAtk(unit, targetLaneObj);
      displayIntent = {
        ...unit.intent,
        value: liveAtk,
        label:
          unit.intent.type === 'attack'
            ? `攻擊 ${liveAtk}`
            : unit.intent.type === 'switch_lane_attack'
              ? `換渠突襲 ${liveAtk}`
              : `攻擊 ${liveAtk} / 回核 ${unit.intent.heal}`
      };
    }
    const intentText = displayIntent
      ? `${displayIntent.label}${displayIntent.type === 'steal_water' || displayIntent.type === 'pollute' ? ` (${LANE_LABELS[displayIntent.targetLane]})` : ''}`
      : '';

    const enemyArtId = unit.enemyId === 'luo_sandao' ? '../boss_luosandao' : unit.enemyId;
    const tipText = getIntentTooltip(displayIntent, targetLaneObj, unit);
    return `
      <div
        class="slot unit enemy-unit ${isAttackTarget || isSpellTarget ? 'targetable' : ''}"
        data-enemy-unit="${lane}:${slot}"
        data-enemy-id="${unit.enemyId}"
        title="${tipText}｜右鍵或點 ⓘ 查看敵人詳情"
      >
        <div class="intent-badge" title="${tipText}">${intentText}</div>
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看敵人詳情">ⓘ</span>
        ${renderCardArtHtml({ id: enemyArtId, name: unit.name, faction: unit.faction || 'pirate' })}
        <div class="unit-name">${unit.name}</div>
        <div class="unit-stats">攻 ${unit.atk} / 血 ${unit.hp}/${unit.maxHp}</div>
      </div>
    `;
  }

  function renderPileModal() {
    if (!viewingPile) return '';
    const title =
      viewingPile === 'draw' ? '抽牌堆' : viewingPile === 'discard' ? '棄牌堆' : '本場牌組';
    const cards =
      viewingPile === 'draw'
        ? state.drawPile
        : viewingPile === 'discard'
          ? state.discardPile
          : [...state.drawPile, ...state.hand, ...state.discardPile];
    return `
      <div class="overlay">
        <div class="modal modal-wide">
          <h3>${title}（共 ${cards.length} 張）</h3>
          <div class="deck-pick-grid">
            ${
              cards.length === 0
                ? '<p>目前沒有卡牌</p>'
                : cards
                    .map(
                      (c) => `
                  <div class="pile-card-item" data-card-id="${c.id}" data-card-upgraded="${c.upgraded ? '1' : '0'}" title="右鍵查看詳細說明">
                    <strong>${c.name}${c.upgraded ? '＋' : ''}</strong> (${c.cost}水)
                    <div class="pile-card-text">${c.text}</div>
                  </div>
                `
                    )
                    .join('')
            }
          </div>
          <button class="btn primary" id="btn-close-pile">關閉</button>
        </div>
      </div>
    `;
  }

  function bindEvents() {
    stageEl.querySelectorAll('[data-divert]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleAction({ type: 'DIVERT_WATER', lane: btn.dataset.divert });
      });
    });

    stageEl.querySelector('[data-hero-skill]')?.addEventListener('click', () => {
      selection = selection?.mode === 'hero_skill' ? null : { mode: 'hero_skill' };
      statusMsg = selection
        ? `請點選要施放「${state.hero.skillName || '淨渠'}」的水道。`
        : '已取消選擇。';
      render();
    });

    function trySelectLane(lane) {
      if (selection?.mode === 'hero_skill') {
        handleAction({ type: 'USE_HERO_SKILL', lane });
        return true;
      }
      if (selection?.mode === 'rope_dest') {
        if (!selection.validLanes.includes(lane)) return false;
        handleAction({
          type: 'PLAY_CARD',
          handIndex: selection.handIndex,
          target: {
            type: 'enemy_unit',
            lane: selection.enemyLane,
            slot: selection.enemySlot,
            toLane: lane
          }
        });
        return true;
      }
      if (selection?.mode === 'card') {
        const card = state.hand[selection.handIndex];
        const mode = getCardTargetMode(card);
        if (mode === 'lane') {
          handleAction({
            type: 'PLAY_CARD',
            handIndex: selection.handIndex,
            target: { lane }
          });
          return true;
        }
        if (mode === 'two_lanes') {
          const picked = selection.pickedLanes || [];
          if (picked.includes(lane)) return true;
          if (picked.length === 0) {
            selection.pickedLanes = [lane];
            statusMsg = `已選第 1 條水道（${LANE_LABELS[lane]}），請選第 2 條水道。`;
            render();
          } else {
            handleAction({
              type: 'PLAY_CARD',
              handIndex: selection.handIndex,
              target: { lanes: [picked[0], lane] }
            });
          }
          return true;
        }
      }
      return false;
    }

    stageEl.querySelectorAll('[data-lane]').forEach((row) => {
      row.addEventListener('click', () => {
        trySelectLane(row.dataset.lane);
      });
    });

    stageEl.querySelectorAll('[data-card-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.affordable === '0') {
          statusMsg = '水量不足，無法出牌！';
          render();
          return;
        }
        const idx = Number(btn.dataset.cardIndex);
        if (state.pendingDiscard > 0) {
          handleAction({ type: 'DISCARD_CARD', handIndex: idx });
          return;
        }
        const card = state.hand[idx];
        const mode = getCardTargetMode(card);
        if (mode === 'none') {
          handleAction({ type: 'PLAY_CARD', handIndex: idx, target: {} });
          return;
        }
        if (selection?.mode === 'card' && selection.handIndex === idx) {
          selection = null;
          statusMsg = '已取消選牌。';
        } else {
          selection = { mode: 'card', handIndex: idx, pickedLanes: [] };
          statusMsg = `已選擇「${card.name}」，請點選高亮目標。`;
        }
        render();
      });
    });

    stageEl.querySelectorAll('[data-player-slot]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const [lane, slot] = el.dataset.playerSlot.split(':');
        if (trySelectLane(lane)) {
          e.stopPropagation();
          return;
        }
        e.stopPropagation();
        if (selection?.mode !== 'card') return;
        const card = state.hand[selection.handIndex];
        if (getCardTargetMode(card) !== 'empty_player_slot') return;
        handleAction({
          type: 'PLAY_CARD',
          handIndex: selection.handIndex,
          target: { lane, slot }
        });
      });
    });

    stageEl.querySelectorAll('[data-player-unit]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const [lane, slot] = el.dataset.playerUnit.split(':');
        if (trySelectLane(lane)) return;
        if (selection?.mode === 'card') {
          const card = state.hand[selection.handIndex];
          if (getCardTargetMode(card) === 'hero_or_friendly_unit') {
            handleAction({
              type: 'PLAY_CARD',
              handIndex: selection.handIndex,
              target: { type: 'friendly_unit', lane, slot }
            });
            return;
          }
        }
        const unit = state.lanes[lane].playerSlots[slot];
        if (canUnitAttack(unit, state.lanes[lane]) && !state.result && state.pendingDiscard === 0) {
          if (selection?.mode === 'attack' && selection.lane === lane && selection.slot === slot) {
            selection = null;
            statusMsg = '已取消攻擊選擇。';
          } else {
            selection = { mode: 'attack', lane, slot };
            statusMsg = `已選擇「${unit.name}」，請點選高亮敵方目標。`;
          }
          render();
        }
      });
    });

    stageEl.querySelector('[data-hero-target]')?.addEventListener('click', () => {
      if (selection?.mode !== 'card') return;
      const card = state.hand[selection.handIndex];
      if (getCardTargetMode(card) !== 'hero_or_friendly_unit') return;
      handleAction({
        type: 'PLAY_CARD',
        handIndex: selection.handIndex,
        target: { type: 'hero' }
      });
    });

    stageEl.querySelectorAll('[data-enemy-unit]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const [lane, slot] = el.dataset.enemyUnit.split(':');
        if (trySelectLane(lane)) return;
        if (selection?.mode === 'card') {
          const card = state.hand[selection.handIndex];
          if (getCardTargetMode(card) === 'enemy_unit') {
            if ((card.effects || []).some((ef) => ef.type === 'move_enemy_adjacent')) {
              const idx = LANES.indexOf(lane);
              const adj = [LANES[idx - 1], LANES[idx + 1]].filter(
                (l) => l && !state.lanes[l].enemySlots[slot]
              );
              if (adj.length > 1) {
                selection = {
                  mode: 'rope_dest',
                  handIndex: selection.handIndex,
                  enemyLane: lane,
                  enemySlot: slot,
                  validLanes: adj
                };
                statusMsg = '請點選要將敵方單位移入的相鄰水道（北渠或南渠）。';
                render();
                return;
              }
            }
            handleAction({
              type: 'PLAY_CARD',
              handIndex: selection.handIndex,
              target: { type: 'enemy_unit', lane, slot }
            });
            return;
          }
        }
        if (selection?.mode === 'attack') {
          handleAction({
            type: 'ATTACK',
            lane: selection.lane,
            slot: selection.slot,
            target: { type: 'enemy_unit', lane, slot }
          });
        }
      });
    });

    stageEl.querySelector('[data-core-target]')?.addEventListener('click', () => {
      if (selection?.mode !== 'attack') return;
      handleAction({
        type: 'ATTACK',
        lane: selection.lane,
        slot: selection.slot,
        target: { type: 'enemy_core' }
      });
    });

    stageEl.querySelector('[data-end-turn]')?.addEventListener('click', () => {
      handleAction({ type: 'END_TURN' });
    });

    stageEl.querySelector('#btn-retreat')?.addEventListener('click', () => {
      if (!state.result) {
        onBattleEnd('defeat', state);
      }
    });

    stageEl.querySelector('#btn-reset-turn')?.addEventListener('click', () => {
      if (isAnimating || state.result || !hasTurnActions) return;
      state = JSON.parse(JSON.stringify(turnStartSnapshot));
      selection = null;
      battleLog.length = turnStartLogLength;
      battleLog.push(`[第${state.turn}回] ↺ 已還原至本回合初始狀態`);
      hasTurnActions = false;
      statusMsg = '已還原至本回合初始狀態，請重新出牌或調度。';
      if (onStateChange) onStateChange(state);
      soundManager.playPaper();
      render();
    });

    stageEl.querySelector('#btn-toggle-log')?.addEventListener('click', () => {
      logExpanded = !logExpanded;
      render();
    });

    stageEl.querySelector('#btn-open-tutorial')?.addEventListener('click', () => {
      showTutorialOverlay(stageEl, () => {});
    });

    stageEl.querySelector('#btn-battle-fullscreen')?.addEventListener('click', async () => {
      await toggleFullscreen();
      render();
    });

    stageEl.querySelector('#btn-close-log')?.addEventListener('click', () => {
      logExpanded = false;
      render();
    });

    stageEl.querySelector('#btn-toggle-speed')?.addEventListener('click', () => {
      const s = loadSettings();
      saveSettings({ ...s, fastEnemyTurn: !s.fastEnemyTurn });
      render();
    });

    stageEl.querySelector('#btn-toggle-mute')?.addEventListener('click', () => {
      const s = loadSettings();
      const nextMuted = !s.muted;
      saveSettings({ ...s, muted: nextMuted });
      soundManager.setMuted(nextMuted);
      if (!nextMuted) soundManager.playWater();
      render();
    });

    stageEl.querySelectorAll('[data-view-pile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        viewingPile = btn.dataset.viewPile;
        render();
      });
    });

    stageEl.querySelector('#btn-close-pile')?.addEventListener('click', () => {
      viewingPile = null;
      render();
    });

    stageEl.querySelector('[data-battle-continue]')?.addEventListener('click', () => {
      onBattleEnd(state.result, state);
    });
  }

  render();
}
