import { getStageAmbientHtml } from './ambientLayer.js';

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

  const width = 1180;
  const height = 490;
  const colPositions = [115, 245, 375];
  const getPos = (layerIdx, col) => ({
    x: 75 + layerIdx * 114,
    y: colPositions[col]
  });

  const linesSvg = [];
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
          <span class="stat-pill">層數：<strong>${runState.currentLayer}/10</strong></span>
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
                .map((id) => `<span class="relic-pill" title="${relicMap.get(id)?.text || ''}">${relicMap.get(id)?.name || id}</span>`)
                .join('')
        }
      </div>

      <div class="map-board" style="width:${width}px;height:${height}px;">
        <div class="map-scroll-title">臨汴三渠輿圖</div>
        <div class="map-canal-labels">
          <span>北渠</span>
          <span>中渠</span>
          <span>南渠</span>
        </div>
        <svg class="map-lines" width="${width}" height="${height}">
          <!-- Decorative winding ink waterways -->
          <path d="M20,115 Q320,85 600,120 T1150,220" class="bg-river-path" fill="none"/>
          <path d="M20,245 Q350,265 620,235 T1150,245" class="bg-river-path" fill="none"/>
          <path d="M20,375 Q320,395 600,360 T1150,270" class="bg-river-path" fill="none"/>
          ${linesSvg.join('')}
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
                    style="left:${pos.x - (isBoss ? 46 : 40)}px;top:${pos.y - (isBoss ? 34 : 28)}px;"
                    data-node-id="${node.id}"
                    ${reachable ? '' : 'disabled'}
                  >
                    <div class="node-icon">${meta.icon}</div>
                    <div class="node-text">
                      <span class="node-layer">L${node.layer}</span>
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

  stageEl.querySelector('#btn-map-edit-deck').addEventListener('click', onEditDeck);
  stageEl.querySelector('#btn-abandon-run').addEventListener('click', onAbandon);
}
