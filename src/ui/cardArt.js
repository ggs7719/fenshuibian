import { renderInkSvgArt } from './inkSvgArt.js';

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
 * Renders card or unit artwork from painted ink-wash .jpg files.
 * Falls back to an inline ink-wash SVG scene only if the image fails to load.
 */
export function renderCardArtHtml(card) {
  const id = card.id;
  const imgPath = id.startsWith('../')
    ? `./assets/${id.slice(3)}.jpg`
    : `./assets/cards/${id}.jpg`;
  const fallbackSvg = renderInkSvgArt(id, card.name).replace(/"/g, '&quot;');
  return `
    <div class="card-art-box faction-${card.faction || 'neutral'}">
      <img
        class="card-art-img"
        src="${imgPath}"
        alt="${card.name}"
        loading="lazy"
        data-fallback-svg="${fallbackSvg}"
        onerror="this.outerHTML=this.dataset.fallbackSvg;"
      />
    </div>
  `;
}
