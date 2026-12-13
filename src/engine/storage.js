export const RUN_STORAGE_KEY = 'fenshuibian_run_v1';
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
  const key = scopedKey(RUN_STORAGE_KEY, getActiveProfileId(s));
  const payload = {
    version: STORAGE_VERSION,
    savedAt: Date.now(),
    ...snapshot
  };
  s.setItem(key, JSON.stringify(payload));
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

export function loadSettings(storage) {
  const defaults = {
    version: STORAGE_VERSION,
    muted: false,
    fastEnemyTurn: false,
    tutorialCompleted: false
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

export function exportActiveProgressCode(storage) {
  const s = getStorage(storage);
  if (!s) return '';
  const pid = getActiveProfileId(s);
  const profiles = loadProfiles(s);
  const profile = profiles.profiles.find((p) => p.id === pid);
  const payload = {
    version: STORAGE_VERSION,
    label: profile?.label || '旅人',
    run: s.getItem(scopedKey(RUN_STORAGE_KEY, pid)),
    unlocks: s.getItem(scopedKey('fenshuibian_unlocks_v1', pid)),
    settings: s.getItem(scopedKey(SETTINGS_STORAGE_KEY, pid))
  };
  return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}

export function importProgressCode(code, storage) {
  const s = getStorage(storage);
  if (!s) throw new Error('無法存取本機儲存空間');
  const jsonStr = decodeURIComponent(escape(atob(code.trim())));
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
