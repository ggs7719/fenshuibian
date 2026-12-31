let pseudoFullscreen = false;

export function isFullscreen() {
  return Boolean(
    document.fullscreenElement ||
      document.webkitFullscreenElement ||
      pseudoFullscreen
  );
}

function showFullscreenToast(message) {
  const existing = document.getElementById('fs-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'fs-toast';
  toast.className = 'fs-toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}

function syncFullscreenButtons() {
  const active = isFullscreen();
  const label = active ? '退出全螢幕' : '全螢幕';
  const homeBtn = document.getElementById('btn-home-fullscreen');
  const battleBtn = document.getElementById('btn-battle-fullscreen');
  if (homeBtn) homeBtn.textContent = label;
  if (battleBtn) battleBtn.textContent = label;
}

export async function toggleFullscreen() {
  const el = document.documentElement;
  const hasNative = Boolean(el.requestFullscreen || el.webkitRequestFullscreen);

  if (isFullscreen()) {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch {
        // Ignore exit error
      }
    }
    pseudoFullscreen = false;
    document.body.classList.remove('pseudo-fullscreen');
    window.dispatchEvent(new Event('resize'));
    syncFullscreenButtons();
    return;
  }

  if (hasNative) {
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen({ navigationUI: 'hide' });
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
      syncFullscreenButtons();
      return;
    } catch {
      // Fallback to pseudo-fullscreen below
    }
  }

  // Fallback for iPhone Safari or browsers blocking native fullscreen
  pseudoFullscreen = true;
  document.body.classList.add('pseudo-fullscreen');
  window.scrollTo(0, 1);
  window.dispatchEvent(new Event('resize'));
  syncFullscreenButtons();
  const isIOS = /iP(hone|ad|od)/i.test(navigator.userAgent);
  if (isIOS && !window.navigator.standalone) {
    showFullscreenToast('iPhone Safari 無法直接隱藏網址列；點瀏覽器「分享 ⬆」→「加入主畫面」即可真正全螢幕遊玩！');
  } else if (!hasNative) {
    showFullscreenToast('已切換為滿版模式（按「退出全螢幕」可還原）');
  }
}

export async function tryEnterFullscreen() {
  if (isFullscreen()) return;
  const el = document.documentElement;
  try {
    if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: 'hide' });
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  } catch {
    // Ignore unsupported fullscreen errors on auto-enter
  }
}

export function initStageScaling(stageEl) {
  const BASE_W = 1280;
  const BASE_H = 720;
  let lastW = 0;
  let lastH = 0;
  let rafId = null;

  function applyResize(force = false) {
    const vv = window.visualViewport;
    // Ignore transient pinch-zoom or subpixel viewport jitter
    const useVV = vv && Math.abs((vv.scale || 1) - 1) < 0.02;
    const w = Math.round((useVV ? vv.width : window.innerWidth) || BASE_W);
    const h = Math.round((useVV ? vv.height : window.innerHeight) || BASE_H);

    if (!force && Math.abs(w - lastW) < 4 && Math.abs(h - lastH) < 4) {
      return;
    }
    lastW = w;
    lastH = h;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isMobileLandscape = isTouch && w > h && h <= 640;
    const isPortrait = h > w && w <= 640;
    const stageW = isPortrait
      ? 600
      : isMobileLandscape
        ? Math.max(BASE_W, Math.min(1680, Math.round(BASE_H * (w / h))))
        : BASE_W;
    const stageH = isPortrait ? Math.max(820, Math.round(600 * (h / w))) : BASE_H;

    stageEl.classList.toggle('stage-portrait', isPortrait);
    stageEl.classList.toggle('stage-mobile-landscape', isMobileLandscape);

    stageEl.style.width = `${stageW}px`;
    stageEl.style.height = `${stageH}px`;

    const scale = Math.max(0.2, Math.min(w / stageW, h / stageH));
    stageEl.style.transform = `scale(${scale})`;
    syncFullscreenButtons();
  }

  function resize(force = false) {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      applyResize(force);
    });
  }

  function delayedResize() {
    applyResize(true);
    setTimeout(() => applyResize(true), 150);
    setTimeout(() => applyResize(true), 380);
  }

  window.addEventListener('resize', () => resize(false));
  window.addEventListener('orientationchange', delayedResize);
  document.addEventListener('fullscreenchange', () => applyResize(true));
  document.addEventListener('webkitfullscreenchange', () => applyResize(true));
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => resize(false));
  }
  applyResize(true);
}
