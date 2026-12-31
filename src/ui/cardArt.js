import { renderInkSvgArt } from './inkSvgArt.js';

const ART_FOCUS_POSITIONS = {
  canal_child: 'center 6%',
  blacksmith_apprentice: 'center 38%',
  escort_guard: 'center 36%',
  counterflow_angler: 'center 36%',
  canal_rusher: 'center 5%',
  night_watchman: 'center 36%',
  old_master_shen_yuan: 'center 35%',
  hoarder_carter: 'center 42%',
  water_curtain: 'center 45%',
  water_carrier: 'center 40%'
};

const PAINTED_IDS = new Set([
  'canal_apprentice',
  'purifier_acolyte',
  'divert_chant',
  'clear_spring',
  'water_curtain',
  'flowing_swordsman',
  'counterflow_angler',
  'levee_mason',
  'curtain_guard',
  'reservoir_turtle',
  'canal_child',
  'heart_of_drought',
  'counterflow_boat',
  'traveling_doctor',
  'purifying_rain',
  'torrent_impact',
  'waterwheel',
  'flood_priest',
  'divert_decree',
  'nourish_earth',
  'master_purifier',
  'levee_colossus',
  'all_canals_one',
  'old_master_shen_yuan',
  'water_carrier',
  'blacksmith_apprentice',
  'night_watchman',
  'fisherman',
  'escort_guard',
  'mechanism_artisan',
  'tavern_keeper',
  'storyteller',
  'old_apothecary',
  'linbian_militia',
  'pump_guardian',
  'merchant_mercenary',
  'canal_rusher',
  'pollution_thrower',
  'hoarder_carter',
  'leech_swarm',
  'water_thief',
  'drought_walker',
  'iron_gate_guard',
  'abacus_liu',
  'wave_turner',
  'enemy_sluice_gate',
  '../boss_luosandao'
]);

/**
 * Renders the rarity gem emblem placed on the top border of a card.
 * Starter and common share the same classic ink emblem.
 */
export function renderRarityGemHtml(rarity) {
  if (rarity === 'epic') {
    return '<span class="rarity-gem gem-epic" title="稀有度：史詩">✦</span>';
  }
  if (rarity === 'rare') {
    return '<span class="rarity-gem gem-rare" title="稀有度：稀有">◆</span>';
  }
  return '<span class="rarity-gem gem-common" title="稀有度：普通">●</span>';
}

/**
 * Renders card or unit artwork from painted ink-wash .jpg files when present,
 * or directly renders bespoke ink-wash SVG scenes without triggering 404 requests.
 */
export function renderCardArtHtml(card) {
  const id = card.id;
  if (!PAINTED_IDS.has(id)) {
    if (card.faction === 'pirate') {
      return `
        <div class="card-art-box faction-pirate pirate-placeholder">
          <div class="pirate-placeholder-flag" aria-hidden="true">⚔</div>
          <div class="pirate-placeholder-name">${card.name}</div>
        </div>
      `;
    }
    return `
      <div class="card-art-box faction-${card.faction || 'neutral'}">
        ${renderInkSvgArt(id, card.name)}
      </div>
    `;
  }
  const imgPath = id.startsWith('../')
    ? `./assets/${id.slice(3)}.webp`
    : `./assets/cards/${id}.webp`;
  const focusPos = ART_FOCUS_POSITIONS[id] || '';
  const fallbackSvg = renderInkSvgArt(id, card.name).replace(/"/g, '&quot;');
  return `
    <div class="card-art-box faction-${card.faction || 'neutral'}">
      <img
        class="card-art-img"
        src="${imgPath}"
        alt="${card.name}"
        ${focusPos ? `style="object-position:${focusPos};"` : ''}
        loading="lazy"
        data-fallback-svg="${fallbackSvg}"
        onerror="this.outerHTML=this.dataset.fallbackSvg;"
      />
    </div>
  `;
}
