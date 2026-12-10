// =========================================================
// WEB AUDIO SYNTHESIZER (Zero external MP3s required!)
// =========================================================

const SoundFX = {
  enabled: true,
  ctx: null,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  },

  playTone(freq, type = "sine", duration = 0.15, gainVal = 0.12) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },

  click() {
    this.playTone(520, "triangle", 0.08, 0.1);
  },

  correct() {
    this.playTone(523.25, "sine", 0.12, 0.14);
    setTimeout(() => this.playTone(659.25, "sine", 0.12, 0.14), 90);
    setTimeout(() => this.playTone(783.99, "sine", 0.22, 0.16), 180);
  },

  wrong() {
    this.playTone(220, "sawtooth", 0.18, 0.12);
    setTimeout(() => this.playTone(175, "sawtooth", 0.24, 0.12), 130);
  }
};
