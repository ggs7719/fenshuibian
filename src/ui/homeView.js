import {
  UNLOCK_BATCH_LABELS,
  isCardUnlocked,
  loadEndlessState,
  loadSettings,
  saveSettings
} from '../engine/index.js';
import { getStageAmbientHtml } from './ambientLayer.js';
import { getRelicIcon } from './relicIcons.js';
import { isFullscreen, toggleFullscreen, tryEnterFullscreen } from './scale.js';
import { getLoadedVersion, initVersionFetch } from '../version.js';

export function mountHomeView(
  stageEl,
  {
    savedSnapshot,
    profilesData,
    unlockProgress,
    relicCatalog = [],
    cardCatalog = [],
    rewardCardCount = 48,
    muted,
    onToggleMute,
    onSwitchProfile,
    onCreateProfile,
    onExportCode,
    onImportCode,
    onResumeRun,
    onAbandonSavedRun,
    onStartRun,
    onStartEndless,
    onOpenCodex,
    onOpenRelicCodex,
    onTestUnlock
  }
) {
  initVersionFetch();
  const appVersion = getLoadedVersion();
  const activeProfile =
    profilesData?.profiles?.find((p) => p.id === profilesData.activeId) || { label: '旅人一號' };
  const collectedCount = (unlockProgress?.collectedCards || []).length;
  const unlockedCount = cardCatalog.filter(
    (c) => c.rarity !== 'starter' && isCardUnlocked(c, unlockProgress)
  ).length;
  const collectedRelics = unlockProgress?.collectedRelics || [];
  const collectedRelicSet = new Set(collectedRelics);
  const savedEndless = loadEndlessState();
  const stats = unlockProgress?.stats || { runs: 0, wins: 0, bestLayer: 0, endlessBestLayer: 0 };

  let modalMode = null; // 'settings' | 'profiles' | 'backup' | 'share' | 'endless' | 'confirm_new_run' | null
  let selectedFaction =
    savedSnapshot?.runState?.faction || loadSettings().selectedFaction || 'purifier';
  let backupMsg = '';
  let shareMsg = '';
  let customSeed = '';
  let selectedEndlessRelics = new Set(
    savedEndless?.relics?.length ? savedEndless.relics : collectedRelics
  );

  const SHARE_URL = 'https://ggs7719.github.io/fenshuibian/';
  const SHARE_TEXT = '我正在玩水墨水利策略卡牌遊戲《分水汴》！快來一起引水抗旱、調度三渠！';
  const encodedShareUrl = encodeURIComponent(SHARE_URL);
  const encodedShareText = encodeURIComponent(SHARE_TEXT);
  const encodedShareFull = encodeURIComponent(`${SHARE_TEXT}\n${SHARE_URL}`);

  function render() {
    stageEl.innerHTML = `
      <div class="screen-root home-root">
        <div class="home-dynamic-bg" aria-hidden="true">
          <div class="home-sun-glow"></div>
          <div class="home-river-wave wave-1"></div>
          <div class="home-river-wave wave-2"></div>
          <div class="home-river-wave wave-3"></div>
          <div class="home-ripple r1"></div>
          <div class="home-ripple r2"></div>
          <span class="home-petal p1"></span>
          <span class="home-petal p2"></span>
          <span class="home-petal p3"></span>
          <span class="home-petal p4"></span>
          <span class="home-petal p5"></span>
          <span class="home-petal p6"></span>
        </div>
        ${getStageAmbientHtml()}
        <div class="home-top-utils">
          <div class="home-left-utils">
            <span class="home-version" data-version-slot="1" style="${appVersion ? '' : 'display:none;'}">${appVersion || ''}</span>
            <span class="profile-chip" title="已解鎖＝可於獎勵與商店出現；已收錄＝曾於對局取得並存入圖鑑">旅人：<strong>${activeProfile.label}</strong>（最高第 ${stats.bestLayer} 層・已解鎖 ${unlockedCount}/${rewardCardCount}・已收錄 ${collectedCount}/${rewardCardCount} 卡・${collectedRelics.length}/${relicCatalog.length || 12} 遺物）</span>
          </div>
          <div class="home-right-utils">
            <button class="btn" id="btn-open-settings">設定</button>
            <button class="btn" id="btn-share-game">分享</button>
          </div>
        </div>

        <div class="home-header">
          <h1 class="game-title">分水汴</h1>
          <p class="game-subtitle">臨汴水都・水墨卡牌 Roguelike（本機匿名存檔，不蒐集個資）</p>
        </div>

        <div class="faction-row">
          <div class="faction-card ${selectedFaction === 'purifier' ? 'active' : ''}" data-select-faction="purifier" role="button" tabindex="0">
            <img class="faction-portrait" src="./assets/hero_shenqing.webp" alt="淨水師・沈清" />
            <h3>淨水師・沈清</h3>
            <p>維持水位、淨化污染、中後期發力。起始生命 20。</p>
            ${
              selectedFaction === 'purifier'
                ? '<span class="tag-ready">已選擇</span>'
                : '<span class="tag-collected-hint">點擊切換</span>'
            }
          </div>

          <div class="faction-card locked faction-merchant">
            <div class="faction-emblem locked-silhouette merchant-emblem">商</div>
            <h3>商會</h3>
            <p>囤水致富、返利交易</p>
            <span class="tag-locked">正式版開放</span>
          </div>

          <div class="faction-card faction-pirate ${selectedFaction === 'pirate' ? 'active pirate-active' : ''}" data-select-faction="pirate" role="button" tabindex="0">
            <div class="faction-emblem pirate-emblem pirate-playable-emblem">
              <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true"><path d="M8 30 V6 M8 7 L28 11 L22 16 L28 21 L8 22" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.2" stroke-linejoin="round"/></svg>
            </div>
            <h3>海盜・江小魚</h3>
            <p>截流搶水、速攻突襲、雙刀斬擊。起始生命 22。</p>
            ${
              selectedFaction === 'pirate'
                ? '<span class="tag-ready">已選擇</span>'
                : '<span class="tag-collected-hint">可遊玩（點擊選擇）</span>'
            }
          </div>
        </div>

        <div class="home-actions">
          ${
            savedSnapshot
              ? `
            <div class="resume-bar">
              <span>偵測到進行中的一輪（${savedSnapshot.runState.mode === 'endless' ? `無盡第 ${savedSnapshot.runState.totalLayer || 0} 層` : `第 ${savedSnapshot.runState.currentLayer} 層`}・生命 ${savedSnapshot.runState.heroHp}/${savedSnapshot.runState.heroMaxHp}）</span>
              <button class="btn primary" id="btn-resume-run">續玩</button>
              <button class="btn danger" id="btn-abandon-saved">放棄本輪</button>
            </div>
          `
              : ''
          }
          <div class="home-buttons">
            <button class="btn primary" id="btn-start-run">開始新局</button>
            <button class="btn accent-endless" id="btn-start-endless">無盡模式</button>
            <button class="btn btn-codex-cards" id="btn-open-codex">圖鑑</button>
            <a
              class="btn feedback-link-btn"
              id="btn-feedback"
              href="https://docs.google.com/forms/d/e/1FAIpQLSedq2Cp8nI4wCMNOsW0p8GCqR5vXiDSqhmccmct38XEcQdkEg/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >意見回饋</a>
          </div>
        </div>

        ${
          modalMode === 'settings'
            ? `
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>遊戲設定與旅人管理</h3>
              <div class="settings-grid">
                <button class="btn" id="btn-home-mute">${muted ? '音效：關（點此開啟）' : '音效：開（點此靜音）'}</button>
                <button class="btn" id="btn-home-fullscreen">${isFullscreen() ? '退出全螢幕' : '切換全螢幕'}</button>
                <button class="btn" id="btn-open-profiles">切換／新增旅人（${activeProfile.label}）</button>
                <button class="btn" id="btn-open-backup">匿名進度碼備份／還原</button>
                <button class="btn" id="btn-test-unlock">預覽解鎖翻卡特效</button>
              </div>
              <label class="seed-label">
                自訂種子碼（留空隨機）：
                <input type="text" id="seed-input" value="${customSeed}" placeholder="例如 20261217" />
              </label>
              <button class="btn primary" id="btn-close-home-modal">完成設定</button>
            </div>
          </div>
        `
            : modalMode === 'profiles'
            ? `
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>切換或新增旅人檔案（純本機儲存・免個資）</h3>
              <div class="profile-list">
                ${(profilesData?.profiles || [])
                  .map(
                    (p) => `
                  <button class="btn ${p.id === profilesData.activeId ? 'primary' : ''}" data-switch-pid="${p.id}">
                    ${p.label}${p.id === profilesData.activeId ? '（使用中）' : ''}
                  </button>
                `
                  )
                  .join('')}
              </div>
              <div class="profile-create-row">
                <input type="text" id="new-profile-name" placeholder="匿名代號（留空自動編號）" maxlength="16" />
                <button class="btn primary" id="btn-create-profile">新增旅人</button>
              </div>
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `
            : modalMode === 'backup'
              ? `
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>匿名進度碼備份／還原（跨裝置延續進度與圖鑑）</h3>
              <p class="muted">複製或記下下方精簡進度碼即可跨裝置還原旅人圖鑑與通關進度（不含任何個人資料）：</p>
              <div class="profile-create-row">
                <input type="text" id="progress-code-box" value="${onExportCode()}" readonly style="font-family:monospace;font-size:16px;font-weight:bold;letter-spacing:1px;text-align:center;" />
                <button class="btn" id="btn-copy-progress-code">複製進度碼</button>
              </div>
              <div class="profile-create-row">
                <input type="text" id="import-code-input" placeholder="貼上其他裝置的進度碼匯入..." />
                <button class="btn primary" id="btn-import-code">匯入進度</button>
              </div>
              ${backupMsg ? `<div class="event-result">${backupMsg}</div>` : ''}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `
              : modalMode === 'share'
                ? `
          <div class="overlay">
            <div class="modal modal-wide share-modal">
              <h3>分享《分水汴》給好友</h3>
              <p class="muted">${SHARE_TEXT}</p>
              <div class="share-platform-grid">
                <a
                  class="btn share-btn share-line"
                  id="btn-share-line"
                  href="https://social-plugins.line.me/lineit/share?url=${encodedShareUrl}&text=${encodedShareText}"
                  target="_blank"
                  rel="noopener noreferrer"
                >LINE 分享</a>
                <a
                  class="btn share-btn share-fb"
                  id="btn-share-fb"
                  href="https://www.facebook.com/sharer/sharer.php?u=${encodedShareUrl}&quote=${encodedShareText}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Facebook 分享</a>
                <button class="btn share-btn share-ig" id="btn-share-ig">Instagram 分享</button>
                <a
                  class="btn share-btn share-threads"
                  id="btn-share-threads"
                  href="https://www.threads.net/intent/post?text=${encodedShareFull}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Threads 分享</a>
              </div>
              <div class="share-copy-row">
                <input type="text" id="share-url-input" value="${SHARE_URL}" readonly />
                <button class="btn primary" id="btn-copy-share-link">複製連結</button>
                ${typeof navigator !== 'undefined' && typeof navigator.share === 'function' ? '<button class="btn" id="btn-native-share">系統分享</button>' : ''}
              </div>
              ${shareMsg ? `<div class="event-result">${shareMsg}</div>` : ''}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `
                : modalMode === 'endless'
                  ? `
          <div class="overlay">
            <div class="modal modal-wide endless-prep-modal">
              <h3>🌊 無盡模式出征整備</h3>
              <p class="muted">
                無盡模式進度與牌組會永久保留，每次啟程皆延續上次遊玩的層數（目前紀錄：<strong>第 ${stats.endlessBestLayer || 0} 層</strong>）。<br/>
                ${
                  savedEndless
                    ? `<strong>上次進度：第 ${savedEndless.totalLayer || 0} 層（第 ${savedEndless.endlessCycle || 1} 輪）｜牌組 ${(savedEndless.deck || []).length + (savedEndless.reserve || []).length} 張</strong>`
                    : `已收錄卡牌（<strong>${collectedCount} 張</strong>）可於開局抽入及戰鬥／商店取得！`
                }
              </p>
              <div class="endless-relic-section">
                <div class="endless-relic-header">
                  <strong>選擇攜帶的已收集遺物（已選 ${selectedEndlessRelics.size} / ${collectedRelics.length} 件）：</strong>
                  <div class="endless-relic-quick">
                    <button class="btn btn-sm" id="btn-endless-all-relics" ${collectedRelics.length === 0 ? 'disabled' : ''}>全選</button>
                    <button class="btn btn-sm" id="btn-endless-clear-relics" ${collectedRelics.length === 0 ? 'disabled' : ''}>全不選</button>
                  </div>
                </div>
                ${
                  collectedRelics.length === 0
                    ? '<div class="muted" style="padding:12px;">尚未收集任何遺物（可先在標準模式擊敗菁英、商店或「乾井」事件取得遺物），仍可直接挑戰無盡模式！</div>'
                    : `
                  <div class="endless-relic-grid">
                    ${relicCatalog
                      .filter((r) => collectedRelicSet.has(r.id))
                      .map(
                        (r) => `
                      <button type="button" class="endless-relic-chip ${selectedEndlessRelics.has(r.id) ? 'selected' : ''}" data-endless-relic="${r.id}">
                        <strong>${getRelicIcon(r.id)} ${r.name}</strong>
                        <span>${r.text}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                `
                }
              </div>
              <div class="endless-prep-actions">
                <button class="btn" id="btn-close-home-modal">取消</button>
                ${savedEndless ? '<button class="btn danger" id="btn-reset-endless">重新由第 1 層開始</button>' : ''}
                <button class="btn primary" id="btn-confirm-endless">${savedEndless ? `延續無盡（第 ${savedEndless.totalLayer || 0} 層）` : '啟程無盡水都'}</button>
              </div>
            </div>
          </div>
        `
                  : modalMode === 'confirm_new_run'
                    ? `
          <div class="overlay">
            <div class="modal">
              <h3>⚠️ 覆蓋現有進度確認</h3>
              <p>偵測到進行中的一輪（${savedSnapshot?.runState?.mode === 'endless' ? `無盡第 ${savedSnapshot.runState.totalLayer || 0} 層` : `第 ${savedSnapshot?.runState?.currentLayer || 0} 層`}），確定要放棄並以「${selectedFaction === 'pirate' ? '海盜・江小魚' : '淨水師・沈清'}」開始新局嗎？</p>
              <div class="endless-prep-actions">
                <button class="btn" id="btn-close-home-modal">取消</button>
                <button class="btn danger" id="btn-confirm-overwrite-run">確定開始新局</button>
              </div>
            </div>
          </div>
        `
                    : ''
        }
      </div>
    `;

    stageEl.querySelector('#btn-open-settings')?.addEventListener('click', () => {
      modalMode = 'settings';
      render();
    });
    stageEl.querySelector('#seed-input')?.addEventListener('input', (e) => {
      customSeed = e.target.value;
    });
    stageEl.querySelector('#btn-home-mute')?.addEventListener('click', onToggleMute);
    stageEl.querySelector('#btn-home-fullscreen')?.addEventListener('click', async () => {
      await toggleFullscreen();
      render();
    });
    stageEl.querySelector('#btn-open-profiles')?.addEventListener('click', () => {
      modalMode = 'profiles';
      render();
    });
    stageEl.querySelector('#btn-open-backup')?.addEventListener('click', () => {
      modalMode = 'backup';
      backupMsg = '';
      render();
    });
    stageEl.querySelector('#btn-share-game')?.addEventListener('click', () => {
      modalMode = 'share';
      shareMsg = '';
      render();
    });
    const copyShareText = async (text, okMessage) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        }
        shareMsg = okMessage;
      } catch {
        shareMsg = '請手動複製上方連結進行分享。';
      }
      render();
    };
    stageEl.querySelector('#btn-share-ig')?.addEventListener('click', async () => {
      await copyShareText(
        `${SHARE_TEXT}\n${SHARE_URL}`,
        '已複製分享文案與連結！開啟 Instagram 後可於貼文或限時動態貼上。'
      );
      window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
    });
    stageEl.querySelector('#btn-copy-share-link')?.addEventListener('click', () => {
      copyShareText(`${SHARE_TEXT}\n${SHARE_URL}`, '已複製遊戲分享文案與連結！');
    });
    stageEl.querySelector('#btn-native-share')?.addEventListener('click', async () => {
      try {
        await navigator.share({ title: '分水汴', text: SHARE_TEXT, url: SHARE_URL });
      } catch {
        // User cancelled native share sheet
      }
    });
    stageEl.querySelector('#btn-close-home-modal')?.addEventListener('click', () => {
      modalMode = null;
      render();
    });
    stageEl.querySelectorAll('[data-switch-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalMode = null;
        onSwitchProfile(btn.dataset.switchPid);
      });
    });
    stageEl.querySelector('#btn-create-profile')?.addEventListener('click', () => {
      const label = stageEl.querySelector('#new-profile-name')?.value || '';
      modalMode = null;
      onCreateProfile(label);
    });
    stageEl.querySelector('#btn-copy-progress-code')?.addEventListener('click', async () => {
      const code = stageEl.querySelector('#progress-code-box')?.value || '';
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(code);
        backupMsg = `已複製進度碼：${code}`;
      } catch {
        backupMsg = `請手動複製：${code}`;
      }
      render();
    });
    stageEl.querySelector('#btn-import-code')?.addEventListener('click', () => {
      const code = stageEl.querySelector('#import-code-input')?.value || '';
      try {
        onImportCode(code);
        modalMode = null;
      } catch (err) {
        backupMsg = `匯入失敗：${err.message}`;
        render();
      }
    });

    stageEl.querySelector('#btn-resume-run')?.addEventListener('click', () => {
      if (window.matchMedia('(pointer: coarse)').matches) {
        tryEnterFullscreen();
      }
      onResumeRun();
    });
    stageEl.querySelector('#btn-abandon-saved')?.addEventListener('click', onAbandonSavedRun);

    function parseSeedInput() {
      const raw = (stageEl.querySelector('#seed-input')?.value ?? customSeed).trim();
      let seed = Date.now() & 0x7fffffff;
      if (raw) {
        const num = Number(raw);
        seed = Number.isFinite(num)
          ? num | 0
          : [...raw].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 0);
      }
      return seed;
    }

    stageEl.querySelectorAll('[data-select-faction]').forEach((cardEl) => {
      cardEl.addEventListener('click', () => {
        selectedFaction = cardEl.dataset.selectFaction;
        saveSettings({ ...loadSettings(), selectedFaction });
        render();
      });
    });

    stageEl.querySelector('#btn-start-run').addEventListener('click', () => {
      if (savedSnapshot) {
        modalMode = 'confirm_new_run';
        render();
        return;
      }
      if (window.matchMedia('(pointer: coarse)').matches) {
        tryEnterFullscreen();
      }
      onStartRun(parseSeedInput(), selectedFaction);
    });
    stageEl.querySelector('#btn-confirm-overwrite-run')?.addEventListener('click', () => {
      if (window.matchMedia('(pointer: coarse)').matches) {
        tryEnterFullscreen();
      }
      modalMode = null;
      onStartRun(parseSeedInput(), selectedFaction);
    });

    stageEl.querySelector('#btn-start-endless')?.addEventListener('click', () => {
      modalMode = 'endless';
      render();
    });

    stageEl.querySelectorAll('[data-endless-relic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.endlessRelic;
        if (selectedEndlessRelics.has(id)) selectedEndlessRelics.delete(id);
        else selectedEndlessRelics.add(id);
        render();
      });
    });
    stageEl.querySelector('#btn-endless-all-relics')?.addEventListener('click', () => {
      selectedEndlessRelics = new Set(collectedRelics);
      render();
    });
    stageEl.querySelector('#btn-endless-clear-relics')?.addEventListener('click', () => {
      selectedEndlessRelics.clear();
      render();
    });
    stageEl.querySelector('#btn-confirm-endless')?.addEventListener('click', () => {
      if (window.matchMedia('(pointer: coarse)').matches) {
        tryEnterFullscreen();
      }
      modalMode = null;
      onStartEndless(parseSeedInput(), [...selectedEndlessRelics], {
        reset: false,
        faction: selectedFaction
      });
    });
    stageEl.querySelector('#btn-reset-endless')?.addEventListener('click', () => {
      if (window.matchMedia('(pointer: coarse)').matches) {
        tryEnterFullscreen();
      }
      modalMode = null;
      onStartEndless(parseSeedInput(), [...selectedEndlessRelics], {
        reset: true,
        faction: selectedFaction
      });
    });

    stageEl.querySelector('#btn-open-codex').addEventListener('click', onOpenCodex);
    stageEl.querySelector('#btn-open-relic-codex')?.addEventListener('click', onOpenRelicCodex);
    stageEl.querySelector('#btn-test-unlock')?.addEventListener('click', onTestUnlock);
  }

  render();
}
