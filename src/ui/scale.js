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
  }

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
  }
  resize();
}
