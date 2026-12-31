export const RELIC_ICONS = {
  reservoir: '🏺',
  divert_compass: '🧭',
  purify_pearl: '🔮',
  levee_map: '🗺',
  intercept_hook: '<svg class="relic-svg-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:middle;"><path d="M12 3v9a4 4 0 1 1-7-2.6M12 3l2 2M12 3l-2 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ticket_pouch: '👝',
  lotus_lamp: '🪷',
  ration_bag: '🎒',
  iron_gate_key: '🗝',
  water_gauge: '📏',
  water_charm: '🧿',
  merchant_iou: '📜'
};

export function getRelicIcon(id) {
  return RELIC_ICONS[id] || '💠';
}
