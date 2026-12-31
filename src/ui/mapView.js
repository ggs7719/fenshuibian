import { getStageAmbientHtml } from './ambientLayer.js';
import { getRelicIcon } from './relicIcons.js';

function renderMapInkIcon(type) {
  const svgs = {
    battle: '<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23 L21 7 M17 5 L23 5 L23 11 M7 5 L23 21 M5 11 L5 5 L11 5" stroke="#2c2721" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    elite: '<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 10 Q14 4 21 10 L23 20 Q14 25 5 20 Z" fill="rgba(168,50,45,0.18)" stroke="#8e1e1a" stroke-width="2.2"/><path d="M9 6 L6 3 M19 6 L22 3 M10 14 L12 15 M18 14 L16 15 M11 19 Q14 17 17 19" stroke="#8e1e1a" stroke-width="2" stroke-linecap="round"/></svg>',
    event: '<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><rect x="7" y="5" width="14" height="18" rx="2" fill="#f7eedc" stroke="#5a452c" stroke-width="2"/><path d="M5 7 H23 M5 21 H23 M10 11 H18 M10 15 H16" stroke="#5a452c" stroke-width="1.8" stroke-linecap="round"/></svg>',
    shop: '<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 V6 M9 9 Q14 6 19 9 L20 18 Q14 21 8 18 Z M14 21 V25" fill="rgba(217,155,38,0.28)" stroke="#a36b09" stroke-width="2" stroke-linecap="round"/><path d="M14 9 V18" stroke="#a36b09" stroke-width="1.5"/></svg>',
    rest: '<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4 Q21 13 21 17 A7 7 0 0 1 7 17 Q7 13 14 4 Z" fill="rgba(43,110,125,0.28)" stroke="#1b4d58" stroke-width="2"/><path d="M6 24 Q14 21 22 24" stroke="#2b6e7d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    boss: '<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 10 L9 5 L14 9 L19 5 L23 10 L21 21 Q14 25 7 21 Z" fill="rgba(168,50,45,0.28)" stroke="#801b17" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 14 L14 18 L18 14" stroke="#801b17" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  };
  return svgs[type] || svgs.battle;
}

const NODE_META = {
  battle: { label: '戰鬥', icon: renderMapInkIcon('battle') },
  elite: { label: '菁英', icon: renderMapInkIcon('elite') },
  event: { label: '事件', icon: renderMapInkIcon('event') },
  shop: { label: '商店', icon: renderMapInkIcon('shop') },
  rest: { label: '修渠', icon: renderMapInkIcon('rest') },
  boss: { label: '羅三刀', icon: renderMapInkIcon('boss') }
};

export function mountMapView(stageEl, runState, relicCatalog, onSelectNode, onEditDeck, onAbandon) {
  const relicMap = new Map(relicCatalog.map((r) => [r.id, r]));
  const currentNode =
    runState.currentNodeId &&
    runState.map.flat().find((n) => n.id === runState.currentNodeId);

  const reachableIds = new Set();
  if (runState.currentLayer === 0) {
    runState.map[0].forEach((n) => reachableIds.add(n.id));
  } else if (currentNode) {
    currentNode.next.forEach((id) => reachableIds.add(id));
  }

  const isMobile = stageEl.classList.contains('stage-mobile-landscape');
  const stageW = parseInt(stageEl.style.width, 10) || 1280;
  const width = stageW - 100;
  const height = 500;
  const nodeW = isMobile ? 116 : 90;
  const nodeH = isMobile ? 84 : 66;
  const bossW = isMobile ? 132 : 104;
  const bossH = isMobile ? 96 : 78;
  const padLeft = (isMobile ? 78 : 70) + nodeW / 2;
  const padRight = bossW / 2 + 16;
  const step = (width - padLeft - padRight) / 9;
  // Three canal rows share the board height evenly (below the title zone)
  const titleZone = 58;
  const rowH = (height - titleZone - 6) / 3;
  const rowYs = [0, 1, 2].map((i) => Math.round(titleZone + rowH * (i + 0.5)));
  const getPos = (layerIdx, col) => ({
    x: Math.round(padLeft + layerIdx * step),
    y: rowYs[col]
  });
  const COL_NAMES = ['北渠', '中渠', '南渠'];
  const reachableByCol = {};
  runState.map.flat().forEach((n) => {
    if (reachableIds.has(n.id)) reachableByCol[n.col] = n.id;
  });

  const linesSvg = [];
  const hitSvg = [];
  for (let li = 0; li < 9; li++) {
    for (const node of runState.map[li]) {
      const from = getPos(li, node.col);
      for (const nextId of node.next) {
        const target = runState.map[li + 1].find((n) => n.id === nextId);
        if (!target) continue;
        const to = getPos(li + 1, target.col);
        const lit = node.visited && target.visited;
        const canReach = node.visited && reachableIds.has(target.id);
        const mx = (from.x + to.x) / 2;
        const pathD = `M${from.x},${from.y} C${mx},${from.y} ${mx},${to.y} ${to.x},${to.y}`;
        if (canReach && !lit) {
          hitSvg.push(
            `<path d="${pathD}" class="map-edge-hit" data-edge-target="${target.id}" fill="none" />`
          );
        }
        if (lit) {
          linesSvg.push(
            `<path d="${pathD}" class="map-edge-lit" fill="none" />`
          );
        } else if (canReach) {
          linesSvg.push(
            `<path d="${pathD}" class="map-edge-next" fill="none" />`
          );
        } else {
          linesSvg.push(
            `<path d="${pathD}" class="map-edge-idle" fill="none" />`
          );
        }
      }
    }
  }

  stageEl.innerHTML = `
    <div class="screen-root map-root">
      ${getStageAmbientHtml()}
      <header class="screen-header map-header">
        <div class="run-stats">
          <span class="stat-pill"><strong>${runState.faction === 'pirate' ? '江小魚' : '沈清'}</strong> 生命 ${runState.heroHp}/${runState.heroMaxHp}</span>
          <span class="stat-pill">水票：<strong>${runState.tickets}</strong></span>
          <span class="stat-pill">牌組：<strong>${runState.deck.length}</strong> 張</span>
          <span class="stat-pill">${
            runState.mode === 'endless'
              ? `無盡第 <strong>${runState.totalLayer || 0}</strong> 層（第 ${runState.endlessCycle || 1} 輪）`
              : `層數：<strong>${runState.currentLayer}/10</strong>`
          }</span>
          <span class="stat-pill muted">種子：${runState.seed}</span>
        </div>
        <div class="map-header-btns">
          <button class="btn" id="btn-map-edit-deck">編輯牌組</button>
          <button class="btn danger" id="btn-abandon-run">放棄本輪</button>
        </div>
      </header>

      <div class="relic-strip">
        遺物：${
          runState.relics.length === 0
            ? '<span class="muted">尚未獲得遺物</span>'
            : runState.relics
                .map((id) => `<span class="relic-pill" title="${relicMap.get(id)?.text || ''}">${getRelicIcon(id)} ${relicMap.get(id)?.name || id}</span>`)
                .join('')
        }
      </div>

      <div class="map-board ${isMobile ? 'map-board-mobile' : ''}" style="width:${width}px;height:${height}px;--node-w:${nodeW}px;--node-h:${nodeH}px;--boss-w:${bossW}px;--boss-h:${bossH}px;">
        <div class="map-scroll-title">臨汴三渠輿圖</div>
        ${rowYs
          .map(
            (y, i) => `
          <div class="map-row-band" style="top:${Math.round(y - rowH / 2)}px;height:${Math.round(rowH)}px;"></div>
          <button class="map-canal-label" style="top:${y - 22}px;" data-canal-col="${i}" ${reachableByCol[i] ? '' : 'disabled'} title="${reachableByCol[i] ? '點擊前往' + COL_NAMES[i] + '可達節點' : COL_NAMES[i]}">${COL_NAMES[i]}</button>`
          )
          .join('')}
        <svg class="map-lines" width="${width}" height="${height}">
          <!-- Decorative winding ink waterways -->
          ${rowYs
            .map(
              (y) =>
                `<path d="M${padLeft - 40},${y} Q${Math.round(width * 0.27)},${y - 28} ${Math.round(width * 0.5)},${y + 4} T${width - 30},${y}" class="bg-river-path" fill="none"/>`
            )
            .join('')}
          ${linesSvg.join('')}
          ${hitSvg.join('')}
        </svg>
        ${runState.map
          .map((layer, li) =>
            layer
              .map((node) => {
                const pos = getPos(li, node.col);
                const reachable = reachableIds.has(node.id);
                const meta = NODE_META[node.type] || { label: node.type, icon: '●' };
                const isBoss = node.type === 'boss';
                return `
                  <button
                    class="map-node type-${node.type} ${node.visited ? 'visited' : ''} ${reachable ? 'reachable' : ''}"
                    style="left:${pos.x - (isBoss ? bossW : nodeW) / 2}px;top:${pos.y - (isBoss ? bossH : nodeH) / 2}px;"
                    data-node-id="${node.id}"
                    ${reachable ? '' : 'disabled'}
                  >
                    <div class="node-icon">${meta.icon}</div>
                    <div class="node-text">
                      <span class="node-layer">L${runState.mode === 'endless' ? ((runState.endlessCycle || 1) - 1) * 10 + node.layer : node.layer}</span>
                      <span class="node-label">${meta.label}</span>
                    </div>
                  </button>
                `;
              })
              .join('')
          )
          .join('')}
      </div>

      <div class="map-legend-bar">
        <span>${NODE_META.battle.icon} 普通戰鬥</span>
        <span>${NODE_META.elite.icon} 菁英（掉遺物）</span>
        <span>${NODE_META.shop.icon} 商店</span>
        <span>${NODE_META.event.icon} 隨機事件</span>
        <span>${NODE_META.rest.icon} 修渠（回血／升級）</span>
        <span>${NODE_META.boss.icon} 第10層 Boss・羅三刀</span>
      </div>
    </div>
  `;

  stageEl.querySelectorAll('[data-node-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSelectNode(btn.dataset.nodeId);
    });
  });

  stageEl.querySelectorAll('[data-edge-target]').forEach((path) => {
    path.addEventListener('click', () => onSelectNode(path.dataset.edgeTarget));
  });
  stageEl.querySelectorAll('[data-canal-col]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = reachableByCol[btn.dataset.canalCol];
      if (id) onSelectNode(id);
    });
  });

  stageEl.querySelector('#btn-map-edit-deck').addEventListener('click', onEditDeck);
  stageEl.querySelector('#btn-abandon-run').addEventListener('click', onAbandon);
}
