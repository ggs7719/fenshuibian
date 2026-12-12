export const RUN_STORAGE_KEY = 'fenshuibian_run_v1';
export const SETTINGS_STORAGE_KEY = 'fenshuibian_settings_v1';
export const STORAGE_VERSION = 1;

function getStorage(storage) {
  if (storage) return storage;
  return typeof localStorage !== 'undefined' ? localStorage : null;
}

export function saveRunSnapshot(snapshot, storage) {
  const s = getStorage(storage);
  if (!s) return;
  const payload = {
    version: STORAGE_VERSION,
    savedAt: Date.now(),
    ...snapshot
  };
  s.setItem(RUN_STORAGE_KEY, JSON.stringify(payload));
}

export function loadRunSnapshot(storage) {
  const s = getStorage(storage);
  if (!s) return null;
  try {
    const raw = s.getItem(RUN_STORAGE_KEY);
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
  s.removeItem(RUN_STORAGE_KEY);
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
    const raw = s.getItem(SETTINGS_STORAGE_KEY);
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
  s.setItem(
    SETTINGS_STORAGE_KEY,
    JSON.stringify({ version: STORAGE_VERSION, ...settings })
  );
}
