export function initStageScaling(stageEl) {
  const BASE_W = 1280;
  const BASE_H = 720;

  function resize() {
    const w = window.innerWidth || BASE_W;
    const h = window.innerHeight || BASE_H;
    const scale = Math.max(0.2, Math.min(w / BASE_W, h / BASE_H));
    stageEl.style.transform = `scale(${scale})`;
  }

  window.addEventListener('resize', resize);
  resize();
}
