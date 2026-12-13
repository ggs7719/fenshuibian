import { renderCardArtHtml } from './cardArt.js';

const SKILL_GLOSSARY = [
  { key: '順流', desc: '所在水道水位 ≥ 2（暢流／洪流）且未受污染時，觸發或持續獲得此效果。' },
  { key: '逆流', desc: '所在水道水位 ＝ 0（乾涸）時，觸發或持續獲得此效果。' },
  { key: '戰吼', desc: '將此單位／建築召喚進戰場時，立即觸發一次該效果。' },
  { key: '淨化', desc: '解除指定水道的「污染」狀態，恢復正常水位效果並停止扣血。' },
  { key: '蓄水', desc: '此單位死亡時，立即為我方返還指定數量的水量（可於本回合繼續使用）。' },
  { key: '沖刷', desc: '當此單位被移動到相鄰水道時，觸發額外效果。' },
  { key: '遠程', desc: '攻擊不受水道限制，可攻擊任意水道的敵方前排（空渠則打敵方水閘）。' },
  { key: '保留', desc: '回合結束時不會被自動棄掉，會留在手中直到下回合。' },
  { key: '速攻', desc: '召喚進場的當回合即可立即攻擊，無須等到下回合。' },
  { key: '建築卡', desc: '佔據我方 1 個站位格，不能主動攻擊但可被敵人攻擊，並適用該水道的水位效果。' },
  { key: '乾涸', desc: '水道水位為 0 時的狀態，無水流增益；Boss「決堤衝鋒」會依乾涸水道數造成傷害。' },
  { key: '洪流', desc: '水位達到上限 3 級，回合結束時對同水道敵方前排造成 2 點傷害（空渠改打水閘 1 點）。' },
  { key: '不衰減', desc: '此單位在場期間，所在水道於回合結束時不會自動水位 -1。' },
  { key: '污染', desc: '使該水道的水位效果全部失效，且回合結束時我方在該水道的單位各受 1 點傷害。' }
];

const FACTION_NAMES = {
  purifier: '淨水師',
  neutral: '中立（臨汴市井）',
  merchant: '商會',
  pirate: '海盜'
};

const RARITY_NAMES = {
  starter: '起始',
  common: '普通',
  rare: '稀有',
  epic: '史詩'
};

const TYPE_TACTICAL_TIPS = {
  unit: '調度兵法：單位進場當回合處於整備（速攻除外），若所在水道達「暢流（水位 ≥ 2）」可減 1 費並獲得攻擊 +1！',
  building: '築堤兵法：建築進駐站位後可替我方承傷並維持水道增益，適合置於前排保護後排主力或防止水位衰減。',
  spell: '行水兵法：法術可即時改變水位、治療或打擊敵陣；善用「免費分水」配合法術，能在一回合內打出洪流爆發！'
};

const INSPECT_DECOR_HTML = `
  <div class="inspect-bg-decor" aria-hidden="true">
    <svg viewBox="0 0 800 220" preserveAspectRatio="none">
      <path d="M0,190 Q120,120 260,165 T540,145 T800,175 L800,220 L0,220 Z" fill="rgba(44,39,33,0.06)"/>
      <path d="M0,205 Q180,150 360,188 T700,165 L800,195 L800,220 L0,220 Z" fill="rgba(43,110,125,0.08)"/>
    </svg>
  </div>
`;

export function showCardInspectModal(parentEl, cardDef, upgraded = false) {
  if (!cardDef) return;
  const existing = parentEl.querySelector('.inspect-overlay');
  if (existing) existing.remove();

  const cost = upgraded && cardDef.upgrade?.cost !== undefined ? cardDef.upgrade.cost : cardDef.cost;
  const atk = upgraded && cardDef.upgrade?.atk !== undefined ? cardDef.upgrade.atk : cardDef.atk;
  const hp = upgraded && cardDef.upgrade?.hp !== undefined ? cardDef.upgrade.hp : cardDef.hp;

  // Collect all relevant skill/keyword explanations
  const matchedSkills = SKILL_GLOSSARY.filter(
    (item) =>
      (cardDef.keywords || []).includes(item.key) ||
      (cardDef.text || '').includes(item.key)
  );

  const overlay = document.createElement('div');
  overlay.className = 'overlay inspect-overlay';
  overlay.innerHTML = `
    <div class="modal inspect-modal">
      ${INSPECT_DECOR_HTML}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-${cardDef.rarity}">
          ${renderCardArtHtml(cardDef)}
          <span class="inspect-seal-stamp">典藏</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${FACTION_NAMES[cardDef.faction] || cardDef.faction}</span>
          <span>稀有度：${RARITY_NAMES[cardDef.rarity] || cardDef.rarity}</span>
        </div>
        <div class="inspect-lore-note">
          <strong>水利小箋</strong>
          <p>${TYPE_TACTICAL_TIPS[cardDef.type] || TYPE_TACTICAL_TIPS.spell}</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${cardDef.name}${upgraded ? '＋' : ''}</h3>
          <span class="inspect-cost">${cost} 水</span>
        </div>
        <div class="inspect-type-stats">
          ${
            cardDef.type === 'unit'
              ? `單位卡｜攻擊 ${atk} ／ 生命 ${hp}`
              : cardDef.type === 'building'
                ? `建築卡｜攻擊 ${atk ?? 0} ／ 生命 ${hp}`
                : '法術卡'
          }
        </div>
        <div class="inspect-effect-box">${cardDef.text}</div>

        <div class="inspect-skills">
          <h4>技能與關鍵字詳解</h4>
          ${
            matchedSkills.length === 0
              ? `<div class="inspect-skill-item"><strong>【基礎調度】</strong>此卡牌無複雜關鍵字，出牌即可直接生效；搭配水道「暢流／洪流」能發揮更高價值。</div>`
              : matchedSkills
                  .map(
                    (s) => `
                <div class="inspect-skill-item">
                  <strong>【${s.key}】</strong>${s.desc}
                </div>
              `
                  )
                  .join('')
          }
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 臨汴水經 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.id === 'btn-close-inspect') {
      overlay.remove();
    }
  });

  parentEl.appendChild(overlay);
}

export function showEnemyInspectModal(parentEl, enemyDef) {
  if (!enemyDef) return;
  const existing = parentEl.querySelector('.inspect-overlay');
  if (existing) existing.remove();

  const INTENT_CYCLE_DESC = {
    attack: '攻擊：對同水道我方前排（空渠則打英雄）造成等同攻擊力的傷害。',
    steal_water: '截水：使當前水位最高的水道水位 -1。',
    pollute: '污染：使一條未受污染的水道陷入污染（水位效果失效，回合結束我方單位扣 1 血）。',
    summon_mercenary: '召喚傭兵：於水道空位召喚 1 名商會傭兵（10血/3攻）。',
    summon_rusher: '召喚快手：於水道空位召喚 1 名衝渠快手（5血/3攻）。',
    raise_price: '漲價：使下回合玩家所有手牌費用 +1。',
    switch_lane_attack: '換渠突襲：移動至另一條水道並發動攻擊。',
    attack_and_heal_core: '攻擊並回復：造成傷害同時回復敵方水閘 2 點生命。',
    guard: '守衛：不主動攻擊，所在水道敵方單位受到的傷害 -1。',
    three_blade_split: '三刀分流：對三條水道我方前排各造成 2 傷（空渠打英雄 1 傷；狂暴時各 +1）。',
    sever_river: '截江：將水位最高的水道歸零，羅三刀回復等同被截水位的生命。',
    summon_lackeys: '召嘍囉：於隨機兩條水道各召喚 1 名偷水賊。',
    breach_charge: '決堤衝鋒：對英雄造成「乾涸水道數 × 2」點傷害（狂暴時有傷 +1）。'
  };

  const artId = enemyDef.id === 'luo_sandao' ? '../boss_luosandao' : enemyDef.id;
  const overlay = document.createElement('div');
  overlay.className = 'overlay inspect-overlay';
  overlay.innerHTML = `
    <div class="modal inspect-modal">
      ${INSPECT_DECOR_HTML}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-rare" style="border-color:#a8322d;">
          ${renderCardArtHtml({ id: artId, name: enemyDef.name, faction: enemyDef.faction })}
          <span class="inspect-seal-stamp enemy-seal">敵情</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${FACTION_NAMES[enemyDef.faction] || enemyDef.faction}</span>
          <span>類型：敵方單位</span>
        </div>
        <div class="inspect-lore-note enemy-lore">
          <strong>應對要訣</strong>
          <p>留意敵人頭上的紅色意圖標籤！若敵人所在水道乾涸（水位 0），其攻擊力會額外 +1。</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${enemyDef.name}</h3>
          <span class="inspect-cost" style="background:#a8322d;">敵方</span>
        </div>
        <div class="inspect-type-stats">基礎攻擊 ${enemyDef.atk} ／ 基礎生命 ${enemyDef.hp}</div>
        <div class="inspect-effect-box">${enemyDef.text}</div>

        <div class="inspect-skills">
          <h4>意圖循環與行動詳解</h4>
          ${(enemyDef.intentCycle || [])
            .map(
              (key, i) => `
            <div class="inspect-skill-item" style="border-left-color:#a8322d;">
              <strong>第 ${i + 1} 動：</strong>${INTENT_CYCLE_DESC[key] || key}
            </div>
          `
            )
            .join('')}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 敵陣軍報 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.id === 'btn-close-inspect') {
      overlay.remove();
    }
  });

  parentEl.appendChild(overlay);
}

export function initCardInspector(stageEl, cardCatalog, enemyCatalog = []) {
  const cardMap = new Map(cardCatalog.map((c) => [c.id, c]));
  const enemyMap = new Map(enemyCatalog.map((e) => [e.id, e]));

  function inspectTarget(target) {
    if (!target) return false;
    const enemyEl = target.closest('[data-enemy-id]');
    if (enemyEl) {
      const enemyDef = enemyMap.get(enemyEl.dataset.enemyId);
      if (enemyDef) {
        showEnemyInspectModal(stageEl, enemyDef);
        return true;
      }
    }
    const cardEl = target.closest('[data-card-id]');
    if (cardEl) {
      const def = cardMap.get(cardEl.dataset.cardId);
      if (def) {
        showCardInspectModal(stageEl, def, cardEl.dataset.cardUpgraded === '1');
        return true;
      }
    }
    return false;
  }

  stageEl.addEventListener('contextmenu', (e) => {
    if (inspectTarget(e.target)) {
      e.preventDefault();
    }
  });

  // Tap inspect button (ⓘ) or tap non-interactive card items (codex / pile modal)
  stageEl.addEventListener('click', (e) => {
    const inspectBtn = e.target.closest('[data-inspect-btn]');
    if (inspectBtn) {
      e.stopPropagation();
      e.preventDefault();
      inspectTarget(inspectBtn);
      return;
    }
    const passiveCard = e.target.closest('.codex-card[data-card-id], .pile-card-item[data-card-id]');
    if (passiveCard) {
      inspectTarget(passiveCard);
    }
  });

  // Long-press on mobile/tablet touch screens to open full-screen details
  let pressTimer = null;
  let longPressTriggered = false;
  stageEl.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      const target = e.target.closest('[data-card-id], [data-enemy-id]');
      if (!target) return;
      longPressTriggered = false;
      pressTimer = setTimeout(() => {
        longPressTriggered = inspectTarget(target);
      }, 420);
    },
    { passive: true }
  );
  const cancelLongPress = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
  };
  stageEl.addEventListener('touchmove', cancelLongPress, { passive: true });
  stageEl.addEventListener('touchcancel', cancelLongPress, { passive: true });
  stageEl.addEventListener('touchend', (e) => {
    cancelLongPress();
    if (longPressTriggered) {
      e.preventDefault();
      longPressTriggered = false;
    }
  });
}
