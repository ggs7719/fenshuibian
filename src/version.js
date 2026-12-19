let loadedVersion = null;
let fetchStarted = false;

export function getLoadedVersion() {
  return loadedVersion;
}

export function initVersionFetch() {
  if (fetchStarted || typeof fetch !== 'function') return;
  fetchStarted = true;
  fetch('./version.json', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data?.version) return;
      loadedVersion = String(data.version);
      if (typeof document !== 'undefined') {
        document.querySelectorAll('[data-version-slot]').forEach((el) => {
          el.textContent = loadedVersion;
          el.style.display = '';
        });
      }
    })
    .catch(() => {
      // 讀不到 version.json 時保持隱藏，不顯示舊版本
    });
}
