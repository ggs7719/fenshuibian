import { getStageAmbientHtml } from './ambientLayer.js';
import { getRelicIcon } from './relicIcons.js';

const NODE_META = {
  battle: { label: '戰鬥', icon: '⚔' },
  elite: { label: '菁英', icon: '👹' },
  event: { label: '事件', icon: '📜' },
  shop: { label: '商店', icon: '🏮' },
  rest: { label: '修渠', icon: '💧' },
  boss: { label: '羅三刀', icon: '🐉' }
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
          <span class="stat-pill"><strong>沈清</strong> 生命 ${runState.heroHp}/${runState.heroMaxHp}</span>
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
        <span>⚔ 普通戰鬥</span>
        <span>👹 菁英（掉遺物）</span>
        <span>🏮 商店</span>
        <span>📜 隨機事件</span>
        <span>💧 修渠（回血／升級）</span>
        <span>🐉 第10層 Boss・羅三刀</span>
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
