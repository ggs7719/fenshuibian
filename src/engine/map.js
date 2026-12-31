import { nextRandom } from './prng.js';

/**
 * Generates a 10-layer x 3-node connected map from a seed.
 * Rules (Spec 3.2):
 * - Layer 1 (index 0): fixed tutorial battle
 * - Layer 9 (index 8): fixed rest (修渠)
 * - Layer 10 (index 9): fixed boss
 * - Shop >= 2, Elite >= 2 (bypassable: never all 3 nodes in a layer)
 * - Events & Rest distributed across layers 2..8
 */
export function generateMap(seed) {
  let rngState = seed | 0;
  function rand() {
    const res = nextRandom(rngState);
    rngState = res.nextState;
    return res.value;
  }
  function randInt(min, max) {
    return min + Math.floor(rand() * (max - min + 1));
  }

  const layers = [];
  for (let layerIdx = 0; layerIdx < 10; layerIdx++) {
    if (layerIdx === 9) {
      layers.push([
        {
          id: 'L10_N1',
          layer: 10,
          col: 1,
          type: 'boss',
          next: [],
          visited: false
        }
      ]);
      continue;
    }
    const nodes = [];
    for (let col = 0; col < 3; col++) {
      let type = 'battle';
      if (layerIdx === 0) type = 'battle';
      else if (layerIdx === 8) type = 'rest';
      else {
        const r = rand();
        if (r < 0.45) type = 'battle';
        else if (r < 0.72) type = 'event';
        else type = 'rest';
      }
      nodes.push({
        id: `L${layerIdx + 1}_N${col}`,
        layer: layerIdx + 1,
        col,
        type,
        next: [],
        visited: false
      });
    }
    layers.push(nodes);
  }

  // Ensure >= 2 shops and >= 2 elites in layers 2..8 (indices 1..7), bypassable
  const shopLayers = [2, 5, 3, 6, 4]; // prefer mid-early & mid-late
  let shopCount = 0;
  for (const li of shopLayers) {
    if (shopCount >= 2) break;
    const col = randInt(0, 2);
    layers[li][col].type = 'shop';
    shopCount++;
  }

  const eliteLayers = [3, 6, 4, 5, 7];
  let eliteCount = 0;
  for (const li of eliteLayers) {
    if (eliteCount >= 2) break;
    const candidates = [0, 1, 2].filter((c) => layers[li][c].type !== 'shop');
    const col = candidates[randInt(0, candidates.length - 1)];
    layers[li][col].type = 'elite';
    eliteCount++;
  }

  // Connect adjacent layers without crossing edges, ensuring full reachability
  for (let li = 0; li < 8; li++) {
    const incoming = [0, 0, 0];
    for (let col = 0; col < 3; col++) {
      const nextCols = new Set([col]);
      if (col > 0 && rand() < 0.4) nextCols.add(col - 1);
      if (col < 2 && rand() < 0.4) nextCols.add(col + 1);
      const sorted = [...nextCols].sort((a, b) => a - b);
      for (const nc of sorted) {
        incoming[nc]++;
        layers[li][col].next.push(layers[li + 1][nc].id);
      }
    }
    // Guarantee every node on layer li+1 has at least 1 incoming edge, and elite/shop nodes have >= 2
    for (let nc = 0; nc < 3; nc++) {
      const nextNode = layers[li + 1][nc];
      if (incoming[nc] === 0) {
        layers[li][nc].next.push(nextNode.id);
        incoming[nc]++;
      }
      if ((nextNode.type === 'elite' || nextNode.type === 'shop') && incoming[nc] < 2) {
        const adjCols = [nc - 1, nc + 1].filter((c) => c >= 0 && c <= 2);
        for (const ac of adjCols) {
          if (!layers[li][ac].next.includes(nextNode.id)) {
            layers[li][ac].next.push(nextNode.id);
            layers[li][ac].next.sort();
            incoming[nc]++;
            break;
          }
        }
      }
    }
  }
  // Layer 9 -> single Boss node on Layer 10
  for (let col = 0; col < 3; col++) {
    layers[8][col].next.push('L10_N1');
  }

  return layers;
}
