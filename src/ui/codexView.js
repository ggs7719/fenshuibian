import { UNLOCK_BATCH_LABELS, isCardUnlocked } from '../engine/index.js';
import { renderCardArtHtml, renderRarityGemHtml } from './cardArt.js';
import { getRelicIcon } from './relicIcons.js';

const RARITY_LABELS = {
  common: '普通',
  rare: '稀有',
  epic: '史詩'
};

const RELIC_ICONS = {
  reservoir: '🏺',
  divert_compass: '🧭',
  purify_pearl: '🔮',
  levee_map: '🗺',
  intercept_hook: '🪝',
  ticket_pouch: '👝',
  lotus_lamp: '🪷',
  ration_bag: '🎒',
  iron_gate_key: '🗝',
  water_gauge: '📏',
  water_charm: '🧿',
  merchant_iou: '📜'
};

export function mountCodexView(
  stageEl,
  cardCatalog,
  relicCatalog,
  unlockProgress,
  onBack,
  initialTab = 'cards'
) {
  let activeTab = initialTab;
  let showUpgraded = false;
  let factionFilter = 'all';
  const allRewardCards = cardCatalog.filter((c) => c.rarity !== 'starter');
  const unlockedCount = allRewardCards.filter((c) => isCardUnlocked(c, unlockProgress)).length;
  const collectedSet = new Set(unlockProgress?.collectedCards || []);
  const collectedCount = allRewardCards.filter((c) => collectedSet.has(c.id)).length;

  const collectedRelicSet = new Set(unlockProgress?.collectedRelics || []);
  const collectedRelicsCount = relicCatalog.filter((r) => collectedRelicSet.has(r.id)).length;

  function formatCodexCardText(card, upgraded) {
    if (!upgraded || !card.upgrade) return card.text;
    if (card.upgrade.text) return card.upgrade.text;
    let txt = card.text || '';
    const baseVal = card.effects?.[0]?.value;
    if (card.upgrade.value !== undefined && baseVal !== undefined) {
      txt = txt.replace(String(baseVal), String(card.upgrade.value));
    }
    const baseNum = card.effects?.[0]?.base;
    if (card.upgrade.base !== undefined && baseNum !== undefined) {
      txt = txt.replace(String(baseNum), String(card.upgrade.base));
    }
    return txt;
  }

  function render() {
    const rewardCards =
      factionFilter === 'all'
        ? allRewardCards
        : allRewardCards.filter((c) => c.faction === factionFilter);
    stageEl.innerHTML = `
      <div class="screen-root codex-root">
        <header class="screen-header">
          <div class="codex-header-left">
            <h2>${
              activeTab === 'cards'
                ? `卡牌圖鑑（已解鎖 ${unlockedCount} / ${allRewardCards.length} ｜ 已收錄 ${collectedCount} / ${allRewardCards.length}）`
                : `遺物圖鑑（已收集 ${collectedRelicsCount} / ${relicCatalog.length}）`
            }</h2>
            <div class="codex-tabs">
              <button class="btn ${activeTab === 'cards' ? 'primary' : ''}" id="tab-codex-cards">卡牌圖鑑</button>
              <button class="btn ${activeTab === 'relics' ? 'primary' : ''}" id="tab-codex-relics">遺物圖鑑</button>
              ${
                activeTab === 'cards'
                  ? `<button class="btn ${showUpgraded ? 'accent-upgrade-toggle' : ''}" id="btn-toggle-codex-upgraded">${showUpgraded ? '✦ 強化後（＋）' : '☆ 切換強化預覽'}</button>
                     <button class="btn ${factionFilter === 'all' ? 'primary' : ''}" data-codex-faction="all">全部</button>
                     <button class="btn ${factionFilter === 'purifier' ? 'primary' : ''}" data-codex-faction="purifier">淨水師</button>
                     <button class="btn ${factionFilter === 'pirate' ? 'primary' : ''}" data-codex-faction="pirate">海盜</button>
                     <button class="btn ${factionFilter === 'neutral' ? 'primary' : ''}" data-codex-faction="neutral">中立</button>`
                  : ''
              }
            </div>
          </div>
          <button class="btn" id="btn-codex-back">返回主畫面</button>
        </header>

        ${
          activeTab === 'cards'
            ? `
          ${
            factionFilter === 'pirate'
              ? `
            <div class="codex-hero-banner faction-pirate">
              <div class="pirate-hero-emblem codex-hero-avatar">
                <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M12 40 V8 M12 9 L38 14 L30 21 L38 28 L12 29" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.5" stroke-linejoin="round"/></svg>
                <span>江小魚</span>
              </div>
              <div class="codex-hero-info">
                <h3>水上漂・江小魚（海盜英雄）</h3>
                <p>起始生命 22｜英雄技能「<strong>截流</strong>」：花 2 水指定水道水位 -1；若因此乾涸對敵水閘造成 1 傷（每回合 1 次）。</p>
              </div>
            </div>
          `
              : factionFilter === 'purifier'
                ? `
            <div class="codex-hero-banner faction-purifier">
              <img class="codex-hero-avatar" src="./assets/hero_shenqing.webp" alt="淨水師・沈清" />
              <div class="codex-hero-info">
                <h3>淨水師・沈清（淨水師英雄）</h3>
                <p>起始生命 20｜英雄技能「<strong>淨渠</strong>」：花 2 水淨化一條水道，並回復該水道我方單位各 1 點生命（每回合 1 次）。</p>
              </div>
            </div>
          `
                : ''
          }
          <div class="codex-grid">
            ${rewardCards
              .map((card) => {
                const unlocked = isCardUnlocked(card, unlockProgress);
                if (!unlocked) {
                  return `
                    <div class="codex-card locked-card">
                      <div class="codex-silhouette">？</div>
                      <div class="codex-lock-cond">未解鎖<br/>條件：${UNLOCK_BATCH_LABELS[card.unlock_batch] || ''}</div>
                    </div>
                  `;
                }
                const upg = showUpgraded && Boolean(card.upgrade);
                const cost = upg && card.upgrade?.cost !== undefined ? card.upgrade.cost : card.cost;
                const atk = upg && card.upgrade?.atk !== undefined ? card.upgrade.atk : card.atk;
                const hp = upg && card.upgrade?.hp !== undefined ? card.upgrade.hp : card.hp;
                const text = formatCodexCardText(card, upg);
                return `
                  <div class="codex-card rarity-${card.rarity} type-${card.type} ${upg ? 'codex-upgraded' : ''}" data-card-id="${card.id}" data-card-upgraded="${upg ? '1' : '0'}" title="點擊或右鍵查看詳細說明">
                    ${renderRarityGemHtml(card.rarity)}
                    <div class="card-top">
                      <span class="card-cost ${upg && card.upgrade?.cost !== undefined ? 'cost-discounted' : ''}">${cost}水</span>
                      <span class="card-type-badge badge-${card.type}">${card.type === 'unit' ? '單位' : card.type === 'building' ? '建築' : '法術'}</span>
                      <span class="card-rarity rarity-tag-${card.rarity}">${RARITY_LABELS[card.rarity]}</span>
                    </div>
                    ${renderCardArtHtml(card)}
                    <div class="card-name">${card.name}${upg ? '＋' : ''}${collectedSet.has(card.id) ? ' ★' : ''}</div>
                    <div class="card-text">${text}</div>
                    <div class="card-stats stats-${card.type}">
                      ${card.type === 'unit' ? `攻 ${atk} ／ 血 ${hp}` : card.type === 'building' ? `⛩ 耐久 ${hp}` : '✦ 即時法術'}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `
            : `
          <div class="relic-codex-grid">
            ${relicCatalog
              .map((relic) => {
                const owned = collectedRelicSet.has(relic.id);
                if (!owned) {
                  return `
                    <div class="relic-codex-card locked-card">
                      <div class="relic-codex-icon">？</div>
                      <div class="relic-codex-name">未收錄遺物</div>
                      <div class="relic-codex-text muted">取得途徑：擊敗菁英敵人、商店購買或事件「乾井」取得</div>
                    </div>
                  `;
                }
                return `
                  <div class="relic-codex-card collected">
                    <div class="relic-codex-badge">已收錄</div>
                    <div class="relic-codex-icon">${getRelicIcon(relic.id)}</div>
                    <div class="relic-codex-name">${relic.name}</div>
                    <div class="relic-codex-text">${relic.text}</div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `
        }
      </div>
    `;

    stageEl.querySelector('#tab-codex-cards').addEventListener('click', () => {
      activeTab = 'cards';
      render();
    });
    stageEl.querySelector('#tab-codex-relics').addEventListener('click', () => {
      activeTab = 'relics';
      render();
    });
    stageEl.querySelector('#btn-toggle-codex-upgraded')?.addEventListener('click', () => {
      showUpgraded = !showUpgraded;
      render();
    });
    stageEl.querySelectorAll('[data-codex-faction]').forEach((btn) => {
      btn.addEventListener('click', () => {
        factionFilter = btn.dataset.codexFaction;
        render();
      });
    });
    stageEl.querySelector('#btn-codex-back').addEventListener('click', onBack);
  }

  render();
}
