/**
 * Adds a non-interactive ambient ink-wash layer (drifting mist, willow silhouettes,
 * floating water motes) behind UI content so no screen feels empty.
 */
export function mountAmbientLayer(stageEl) {
  const viewportEl = stageEl.parentElement;
  if (viewportEl && !viewportEl.querySelector('.viewport-backdrop')) {
    const bg = document.createElement('div');
    bg.className = 'viewport-backdrop';
    bg.innerHTML = `
      <div class="vp-mist vp-mist-1"></div>
      <div class="vp-mist vp-mist-2"></div>
    `;
    viewportEl.insertBefore(bg, stageEl);
  }
}

export function getStageAmbientHtml() {
  return `
    <div class="stage-ambient" aria-hidden="true">
      <svg class="ambient-mountains" viewBox="0 0 1280 220" preserveAspectRatio="none">
        <path d="M0,220 L0,140 Q140,60 290,130 T610,115 T940,145 T1280,95 L1280,220 Z" fill="rgba(44,39,33,0.06)"/>
        <path d="M0,220 L0,170 Q210,110 420,165 T860,150 T1280,160 L1280,220 Z" fill="rgba(43,110,125,0.07)"/>
      </svg>
      <div class="ambient-cloud cloud-a"></div>
      <div class="ambient-cloud cloud-b"></div>
      <span class="water-mote m1"></span>
      <span class="water-mote m2"></span>
      <span class="water-mote m3"></span>
      <span class="water-mote m4"></span>
      <span class="water-mote m5"></span>
      <span class="water-mote m6"></span>
    </div>
  `;
}
