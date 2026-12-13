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

  function resize() {
    const vv = window.visualViewport;
    const w = (vv ? vv.width : window.innerWidth) || BASE_W;
    const h = (vv ? vv.height : window.innerHeight) || BASE_H;

    const isMobileLandscape = w > h && h <= 640;
    const stageH = BASE_H;
    const stageW = isMobileLandscape
      ? Math.max(BASE_W, Math.min(1680, Math.round(BASE_H * (w / h))))
      : BASE_W;

    stageEl.classList.remove('stage-portrait');
    stageEl.classList.toggle('stage-mobile-landscape', isMobileLandscape);

    stageEl.style.width = `${stageW}px`;
    stageEl.style.height = `${stageH}px`;

    const scale = Math.max(0.2, Math.min(w / stageW, h / stageH));
    stageEl.style.transform = `scale(${scale})`;
    syncFullscreenButtons();
  }

  function delayedResize() {
    resize();
    setTimeout(resize, 120);
    setTimeout(resize, 360);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', delayedResize);
  document.addEventListener('fullscreenchange', resize);
  document.addEventListener('webkitfullscreenchange', resize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
  }
  resize();
}
