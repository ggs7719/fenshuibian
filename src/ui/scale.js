export function initStageScaling(stageEl) {
  const BASE_W = 1280;
  const BASE_H = 720;

  function resize() {
    const vv = window.visualViewport;
    const w = (vv ? vv.width : window.innerWidth) || BASE_W;
    const h = (vv ? vv.height : window.innerHeight) || BASE_H;

    const isPortrait = h > w && w <= 900;
    let stageW = BASE_W;
    let stageH = BASE_H;

    if (isPortrait) {
      stageEl.classList.add('stage-portrait');
      stageW = 720;
      stageH = Math.max(960, Math.min(1700, Math.round(stageW * (h / w))));
    } else {
      stageEl.classList.remove('stage-portrait');
      const isMobileLandscape = w > h && h <= 560;
      if (isMobileLandscape) {
        stageW = Math.max(BASE_W, Math.min(1680, Math.round(BASE_H * (w / h))));
      }
    }

    stageEl.style.width = `${stageW}px`;
    stageEl.style.height = `${stageH}px`;

    const scale = Math.max(0.2, Math.min(w / stageW, h / stageH));
    stageEl.style.transform = `scale(${scale})`;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
  }
  resize();
}
