/**
 * Procedural Web Audio API BGM (Chinese pentatonic ambient) and diversified SFX:
 * attack, damage, death, summon, water, paper, cleanse, unlock.
 */
const PENTATONIC_FREQS = [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25];
const BGM_MELODY = [0, 2, 3, 5, 4, 3, 2, 1, 0, 2, 4, 3, 2, 1, 0, -1];
const BATTLE_BGM_MELODY = [0, 2, 4, 5, 4, 2, 3, 1, 0, 4, 5, 6, 5, 4, 2, 1];

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.initialized = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.bgmMode = 'ambient'; // 'ambient' | 'battle'
  }

  setBgmMode(mode) {
    const next = mode === 'battle' ? 'battle' : 'ambient';
    if (this.bgmMode === next) return;
    this.bgmMode = next;
    this.bgmStep = 0;
    if (!this.muted && this.initialized) {
      this.stopBgm();
      this.startBgm();
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) {
      this.stopBgm();
    } else if (this.initialized) {
      this.startBgm();
    }
  }

  initOnFirstGesture() {
    if (this.initialized) return;
    this.initialized = true;
    const unlock = () => {
      const ctx = this._getOrCreateCtx();
      if (ctx && ctx.state === 'suspended') {
        ctx
          .resume()
          .then(() => {
            if (!this.muted) this.startBgm();
          })
          .catch(() => {});
      } else if (!this.muted) {
        this.startBgm();
      }
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('touchend', unlock, { once: true, passive: true });
    window.addEventListener('click', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
  }

  _getOrCreateCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  _withCtx(callback) {
    if (this.muted) return;
    const ctx = this._getOrCreateCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => callback(ctx))
        .catch(() => {});
    } else {
      callback(ctx);
    }
  }

  startBgm() {
    if (this.muted || this.bgmTimer || typeof window === 'undefined') return;
    const isBattle = this.bgmMode === 'battle';
    const intervalMs = isBattle ? 360 : 850;
    const playNextNote = () => {
      if (this.muted) return;
      const melody = isBattle ? BATTLE_BGM_MELODY : BGM_MELODY;
      const stepIndex = this.bgmStep;
      const idx = melody[stepIndex % melody.length];
      this.bgmStep += 1;
      if (idx >= 0) {
        this._withCtx((ctx) => {
          const now = ctx.currentTime;
          const freq = PENTATONIC_FREQS[idx];
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = isBattle ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(isBattle ? 1500 : 1800, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(isBattle ? 0.14 : 0.22, now + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + (isBattle ? 0.42 : 1.3));
          osc.connect(filter).connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + (isBattle ? 0.45 : 1.35));

          if (isBattle) {
            // Rhythmic battle drum pulse on downbeats
            if (stepIndex % 2 === 0) {
              const drum = ctx.createOscillator();
              const dGain = ctx.createGain();
              drum.type = 'sine';
              drum.frequency.setValueAtTime(stepIndex % 4 === 0 ? 115 : 85, now);
              drum.frequency.exponentialRampToValueAtTime(42, now + 0.16);
              dGain.gain.setValueAtTime(stepIndex % 4 === 0 ? 0.24 : 0.14, now);
              dGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
              drum.connect(dGain).connect(ctx.destination);
              drum.start(now);
              drum.stop(now + 0.19);
            }
          } else if (stepIndex % 2 === 1) {
            // Warm lower-octave accompaniment in ambient mode
            const bass = ctx.createOscillator();
            const bassGain = ctx.createGain();
            bass.type = 'sine';
            bass.frequency.setValueAtTime(freq * 0.5, now);
            bassGain.gain.setValueAtTime(0.001, now);
            bassGain.gain.linearRampToValueAtTime(0.09, now + 0.08);
            bassGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
            bass.connect(bassGain).connect(ctx.destination);
            bass.start(now);
            bass.stop(now + 1.5);
          }
        });
      }
    };
    playNextNote();
    this.bgmTimer = window.setInterval(playNextNote, intervalMs);
  }

  stopBgm() {
    if (this.bgmTimer && typeof window !== 'undefined') {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  playWater() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);

      const len = Math.floor(ctx.sampleRate * 0.16);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.exponentialRampToValueAtTime(450, now + 0.16);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.2, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      noise.connect(filter).connect(nGain).connect(ctx.destination);
      noise.start(now);
    });
  }

  playPaper() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.1);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1600;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now);
    });
  }

  playSummon() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      // Drum thump + chime
      const drum = ctx.createOscillator();
      const dGain = ctx.createGain();
      drum.type = 'sine';
      drum.frequency.setValueAtTime(140, now);
      drum.frequency.exponentialRampToValueAtTime(60, now + 0.16);
      dGain.gain.setValueAtTime(0.32, now);
      dGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      drum.connect(dGain).connect(ctx.destination);
      drum.start(now);
      drum.stop(now + 0.21);

      const chime = ctx.createOscillator();
      const cGain = ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(587.33, now + 0.04);
      cGain.gain.setValueAtTime(0.16, now + 0.04);
      cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      chime.connect(cGain).connect(ctx.destination);
      chime.start(now + 0.04);
      chime.stop(now + 0.28);
    });
  }

  playAttack() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.12);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    });
  }

  playDamage() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.18);
      gain.gain.setValueAtTime(0.36, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    });
  }

  playDeath() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.34);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    });
  }

  playCleanse() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        gain.gain.setValueAtTime(0.2, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.3);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.32);
      });
    });
  }

  playUnlock() {
    this._withCtx((ctx) => {
      const now = ctx.currentTime;
      [392.0, 493.88, 587.33, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.24, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.45);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.48);
      });
    });
  }
}

export const soundManager = new SoundManager();
