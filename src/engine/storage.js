import cardsData from '../data/cards.json' with { type: 'json' };
import relicsData from '../data/relics.json' with { type: 'json' };

export const RUN_STORAGE_KEY = 'fenshuibian_run_v1';
export const ENDLESS_STORAGE_KEY = 'fenshuibian_endless_v1';
export const SETTINGS_STORAGE_KEY = 'fenshuibian_settings_v1';
export const PROFILES_STORAGE_KEY = 'fenshuibian_profiles_v1';
export const STORAGE_VERSION = 1;

function getStorage(storage) {
  if (storage) return storage;
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function loadProfiles(storage) {
  const defaults = {
    version: STORAGE_VERSION,
    activeId: 'default',
    profiles: [{ id: 'default', label: '旅人一號', createdAt: 0 }]
  };
  const s = getStorage(storage);
  if (!s) return defaults;
  try {
    const raw = s.getItem(PROFILES_STORAGE_KEY);
    if (!raw) {
      s.setItem(PROFILES_STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (parsed?.version !== STORAGE_VERSION || !Array.isArray(parsed.profiles) || !parsed.profiles.length) {
      return defaults;
    }
    return parsed;
  } catch {
    return defaults;
  }
}

export function saveProfiles(data, storage) {
  const s = getStorage(storage);
  if (!s) return;
  try {
    s.setItem(PROFILES_STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, ...data }));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function getActiveProfileId(storage) {
  return loadProfiles(storage).activeId || 'default';
}

export function createAnonymousProfile(label, storage) {
  const data = loadProfiles(storage);
  const nextNum = data.profiles.length + 1;
  const cleanLabel = (label || '').trim().slice(0, 16) || `旅人${nextNum}號`;
  const id = `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  data.profiles.push({ id, label: cleanLabel, createdAt: Date.now() });
  data.activeId = id;
  saveProfiles(data, storage);
  return data;
}

export function switchActiveProfile(profileId, storage) {
  const data = loadProfiles(storage);
  if (!data.profiles.some((p) => p.id === profileId)) {
    throw new Error('找不到該旅人檔案');
  }
  data.activeId = profileId;
  saveProfiles(data, storage);
  return data;
}

export function scopedKey(baseKey, profileId) {
  return !profileId || profileId === 'default' ? baseKey : `${baseKey}_${profileId}`;
}

export function saveRunSnapshot(snapshot, storage) {
  const s = getStorage(storage);
  if (!s) return;
  try {
    const key = scopedKey(RUN_STORAGE_KEY, getActiveProfileId(s));
    const payload = {
      version: STORAGE_VERSION,
      savedAt: Date.now(),
      ...snapshot
    };
    s.setItem(key, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadRunSnapshot(storage) {
  const s = getStorage(storage);
  if (!s) return null;
  try {
    const key = scopedKey(RUN_STORAGE_KEY, getActiveProfileId(s));
    const raw = s.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.version !== STORAGE_VERSION || !parsed?.runState) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearRunSnapshot(storage) {
  const s = getStorage(storage);
  if (!s) return;
  const key = scopedKey(RUN_STORAGE_KEY, getActiveProfileId(s));
  s.removeItem(key);
}

export function saveEndlessState(runState, storage) {
  const s = getStorage(storage);
  if (!s || !runState) return;
  try {
    const key = scopedKey(ENDLESS_STORAGE_KEY, getActiveProfileId(s));
    s.setItem(key, JSON.stringify({ version: STORAGE_VERSION, savedAt: Date.now(), runState }));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadEndlessState(storage) {
  const s = getStorage(storage);
  if (!s) return null;
  try {
    const key = scopedKey(ENDLESS_STORAGE_KEY, getActiveProfileId(s));
    const raw = s.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.version !== STORAGE_VERSION || !parsed?.runState) return null;
    return parsed.runState;
  } catch {
    return null;
  }
}

export function clearEndlessState(storage) {
  const s = getStorage(storage);
  if (!s) return;
  const key = scopedKey(ENDLESS_STORAGE_KEY, getActiveProfileId(s));
  s.removeItem(key);
}

export function loadSettings(storage) {
  const defaults = {
    version: STORAGE_VERSION,
    muted: false,
    fastEnemyTurn: false,
    tutorialCompleted: false,
    selectedFaction: 'purifier'
  };
  const s = getStorage(storage);
  if (!s) return defaults;
  try {
    const key = scopedKey(SETTINGS_STORAGE_KEY, getActiveProfileId(s));
    const raw = s.getItem(key);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (parsed?.version !== STORAGE_VERSION) return defaults;
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

export function saveSettings(settings, storage) {
  const s = getStorage(storage);
  if (!s) return;
  const key = scopedKey(SETTINGS_STORAGE_KEY, getActiveProfileId(s));
  s.setItem(key, JSON.stringify({ version: STORAGE_VERSION, ...settings }));
}

const ALL_CARD_IDS = (cardsData?.cards || []).map((c) => c.id);
const ALL_RELIC_IDS = (relicsData?.relics || []).map((r) => r.id);
const BATCH_LIST = ['U1', 'U2', 'U3'];

export function exportActiveProgressCode(storage) {
  const s = getStorage(storage);
  if (!s) return '';
  const pid = getActiveProfileId(s);
  let unlocks = {
    version: 1,
    batches: [],
    collectedCards: [],
    collectedRelics: [],
    stats: { runs: 0, wins: 0, bestLayer: 0, endlessBestLayer: 0 }
  };
  try {
    const rawU = s.getItem(scopedKey('fenshuibian_unlocks_v1', pid));
    if (rawU) unlocks = { ...unlocks, ...JSON.parse(rawU) };
  } catch {
    // Ignore malformed unlocks
  }
  const collectedSet = new Set(unlocks.collectedCards || []);
  let cardMask = 0n;
  ALL_CARD_IDS.forEach((id, idx) => {
    if (collectedSet.has(id)) cardMask |= 1n << BigInt(idx);
  });

  const relicSet = new Set(unlocks.collectedRelics || []);
  let relicMask = 0;
  ALL_RELIC_IDS.forEach((id, idx) => {
    if (relicSet.has(id)) relicMask |= 1 << idx;
  });

  const batchSet = new Set(unlocks.batches || []);
  let flags = 0;
  BATCH_LIST.forEach((b, idx) => {
    if (batchSet.has(b)) flags |= 1 << idx;
  });
  const settings = loadSettings(s);
  if (settings.muted) flags |= 1 << 3;
  if (settings.fastEnemyTurn) flags |= 1 << 4;
  if (settings.tutorialCompleted) flags |= 1 << 5;

  const runs = Math.max(0, Number(unlocks.stats?.runs) || 0).toString(36).toUpperCase();
  const wins = Math.max(0, Number(unlocks.stats?.wins) || 0).toString(36).toUpperCase();
  const best = Math.max(0, Number(unlocks.stats?.bestLayer) || 0).toString(36).toUpperCase();
  const endlessBest = Math.max(0, Number(unlocks.stats?.endlessBestLayer) || 0)
    .toString(36)
    .toUpperCase();

  return `FSB-${cardMask.toString(36).toUpperCase()}-${flags.toString(36).toUpperCase()}-${runs}.${wins}.${best}.${relicMask.toString(36).toUpperCase()}.${endlessBest}`;
}

export function importProgressCode(code, storage) {
  const s = getStorage(storage);
  if (!s) throw new Error('無法存取本機儲存空間');
  const clean = String(code || '').trim();
  if (!clean) throw new Error('請輸入進度碼');

  if (clean.toUpperCase().startsWith('FSB-')) {
    const parts = clean.toUpperCase().split('-');
    if (parts.length !== 4) throw new Error('精簡進度碼格式錯誤');
    const cardMask = BigInt(parseIntFromBase36(parts[1]));
    const flags = parseInt(parts[2], 36);
    const statParts = parts[3].split('.');
    if (Number.isNaN(flags) || (statParts.length !== 3 && statParts.length !== 5)) {
      throw new Error('精簡進度碼格式錯誤');
    }
    const collectedCards = ALL_CARD_IDS.filter((_, idx) => (cardMask & (1n << BigInt(idx))) !== 0n);
    const relicMask = statParts.length >= 4 ? parseInt(statParts[3], 36) || 0 : 0;
    const collectedRelics = ALL_RELIC_IDS.filter((_, idx) => (relicMask & (1 << idx)) !== 0);
    const batches = BATCH_LIST.filter((_, idx) => (flags & (1 << idx)) !== 0);
    const stats = {
      runs: parseInt(statParts[0], 36) || 0,
      wins: parseInt(statParts[1], 36) || 0,
      bestLayer: parseInt(statParts[2], 36) || 0,
      endlessBestLayer: statParts.length >= 5 ? parseInt(statParts[4], 36) || 0 : 0
    };
    const data = createAnonymousProfile('匯入旅人', s);
    const pid = data.activeId;
    s.setItem(
      scopedKey('fenshuibian_unlocks_v1', pid),
      JSON.stringify({ version: 1, batches, collectedCards, collectedRelics, stats })
    );
    s.setItem(
      scopedKey(SETTINGS_STORAGE_KEY, pid),
      JSON.stringify({
        version: STORAGE_VERSION,
        muted: Boolean(flags & (1 << 3)),
        fastEnemyTurn: Boolean(flags & (1 << 4)),
        tutorialCompleted: Boolean(flags & (1 << 5))
      })
    );
    return data;
  }

  const jsonStr = decodeURIComponent(escape(atob(clean)));
  const payload = JSON.parse(jsonStr);
  if (payload?.version !== STORAGE_VERSION) {
    throw new Error('進度碼版本不相容');
  }
  const data = createAnonymousProfile(`${payload.label || '匯入旅人'}`, s);
  const pid = data.activeId;
  if (payload.run) s.setItem(scopedKey(RUN_STORAGE_KEY, pid), payload.run);
  if (payload.unlocks) s.setItem(scopedKey('fenshuibian_unlocks_v1', pid), payload.unlocks);
  if (payload.settings) s.setItem(scopedKey(SETTINGS_STORAGE_KEY, pid), payload.settings);
  return data;
}

function parseIntFromBase36(str) {
  let acc = 0n;
  for (const ch of str.toLowerCase()) {
    const d = parseInt(ch, 36);
    if (Number.isNaN(d)) throw new Error('精簡進度碼包含無效字元');
    acc = acc * 36n + BigInt(d);
  }
  return acc;
}
