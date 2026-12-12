const NODE_LABELS = {
  battle: '戰鬥',
  elite: '菁英',
  event: '事件',
  shop: '商店',
  rest: '修渠',
  boss: 'Boss'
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

  // Compute node positions in 1060x500 SVG/canvas area
  const width = 1120;
  const height = 460;
  const colPositions = [110, 230, 350];
  const getPos = (layerIdx, col) => ({
    x: 65 + layerIdx * 110,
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
        linesSvg.push(
          `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" stroke="${lit ? '#2f6f7e' : '#b8ad99'}" stroke-width="${lit ? 4 : 2}" />`
        );
      }
    }
  }

  stageEl.innerHTML = `
    <div class="screen-root map-root">
      <header class="screen-header">
        <div class="run-stats">
          <span><strong>沈清</strong> 生命 ${runState.heroHp}/${runState.heroMaxHp}</span>
          <span>水票：<strong>${runState.tickets}</strong></span>
          <span>牌組：<strong>${runState.deck.length}</strong> 張</span>
          <span>層數：<strong>${runState.currentLayer}/10</strong></span>
          <span>種子：${runState.seed}</span>
        </div>
        <div class="map-header-btns">
          <button class="btn" id="btn-map-edit-deck">編輯牌組</button>
          <button class="btn" id="btn-abandon-run">放棄本輪</button>
        </div>
      </header>

      <div class="relic-strip">
        遺物：${
          runState.relics.length === 0
            ? '無'
            : runState.relics
                .map((id) => `<span class="relic-pill" title="${relicMap.get(id)?.text || ''}">${relicMap.get(id)?.name || id}</span>`)
                .join('')
        }
      </div>

      <div class="map-board" style="width:${width}px;height:${height}px;">
        <svg class="map-lines" width="${width}" height="${height}">
          ${linesSvg.join('')}
        </svg>
        ${runState.map
          .map((layer, li) =>
            layer
              .map((node) => {
                const pos = getPos(li, node.col);
                const reachable = reachableIds.has(node.id);
                return `
                  <button
                    class="map-node type-${node.type} ${node.visited ? 'visited' : ''} ${reachable ? 'reachable' : ''}"
                    style="left:${pos.x - 36}px;top:${pos.y - 26}px;"
                    data-node-id="${node.id}"
                    ${reachable ? '' : 'disabled'}
                  >
                    <div class="node-layer">L${node.layer}</div>
                    <div class="node-label">${NODE_LABELS[node.type]}</div>
                  </button>
                `;
              })
              .join('')
          )
          .join('')}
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
