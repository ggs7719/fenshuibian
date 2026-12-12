import { getStageAmbientHtml } from './ambientLayer.js';

export function mountHomeView(
  stageEl,
  {
    savedSnapshot,
    muted,
    onToggleMute,
    onResumeRun,
    onAbandonSavedRun,
    onStartRun,
    onOpenCodex,
    onTestUnlock
  }
) {
  const appVersion = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '0.5.1';
  const buildSerial = typeof __BUILD_SERIAL__ !== 'undefined' ? __BUILD_SERIAL__ : '';

  stageEl.innerHTML = `
    <div class="screen-root home-root">
      ${getStageAmbientHtml()}
      <div class="home-top-utils">
        <span class="home-version">v${appVersion}｜流水號 ${buildSerial}</span>
        <button class="btn" id="btn-home-mute">${muted ? '靜音中' : '音效：開'}</button>
      </div>
      <div class="home-header">
        <h1 class="game-title">分水汴</h1>
        <p class="game-subtitle">臨汴水都・水墨卡牌 Roguelike</p>
      </div>

      <div class="faction-row">
        <div class="faction-card active">
          <img class="faction-portrait" src="./assets/hero_shenqing.jpg" alt="淨水師・沈清" />
          <h3>淨水師・沈清</h3>
          <p>維持水位、淨化污染、中後期發力。起始生命 20。</p>
          <span class="tag-ready">可遊玩</span>
        </div>

        <div class="faction-card locked">
          <div class="faction-emblem locked-silhouette">商</div>
          <h3>商會</h3>
          <p>囤水致富、返利交易</p>
          <span class="tag-locked">正式版開放</span>
        </div>

        <div class="faction-card locked">
          <div class="faction-emblem locked-silhouette">盜</div>
          <h3>海盜</h3>
          <p>截流搶水、速攻突襲</p>
          <span class="tag-locked">正式版開放</span>
        </div>
      </div>

      <div class="home-actions">
        ${
          savedSnapshot
            ? `
          <div class="resume-bar">
            <span>偵測到進行中的一輪（第 ${savedSnapshot.runState.currentLayer} 層・生命 ${savedSnapshot.runState.heroHp}/${savedSnapshot.runState.heroMaxHp}）</span>
            <button class="btn primary" id="btn-resume-run">續玩</button>
            <button class="btn danger" id="btn-abandon-saved">放棄本輪</button>
          </div>
        `
            : ''
        }
        <label class="seed-label">
          種子碼（留空隨機）：
          <input type="text" id="seed-input" placeholder="例如 20261217" />
        </label>
        <div class="home-buttons">
          <button class="btn primary" id="btn-start-run">開始新局</button>
          <button class="btn" id="btn-open-codex">卡牌圖鑑</button>
          <button class="btn" id="btn-test-unlock" title="測試解鎖翻卡特效">預覽解鎖特效</button>
        </div>
      </div>
    </div>
  `;

  stageEl.querySelector('#btn-home-mute')?.addEventListener('click', onToggleMute);
  stageEl.querySelector('#btn-resume-run')?.addEventListener('click', onResumeRun);
  stageEl.querySelector('#btn-abandon-saved')?.addEventListener('click', onAbandonSavedRun);

  stageEl.querySelector('#btn-start-run').addEventListener('click', () => {
    const raw = stageEl.querySelector('#seed-input').value.trim();
    let seed = Date.now() & 0x7fffffff;
    if (raw) {
      const num = Number(raw);
      seed = Number.isFinite(num)
        ? num | 0
        : [...raw].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 0);
    }
    onStartRun(seed);
  });

  stageEl.querySelector('#btn-open-codex').addEventListener('click', onOpenCodex);
  stageEl.querySelector('#btn-test-unlock').addEventListener('click', onTestUnlock);
}
