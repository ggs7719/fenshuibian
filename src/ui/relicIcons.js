export const RELIC_ICONS = {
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

export function getRelicIcon(id) {
  return RELIC_ICONS[id] || '💠';
}
