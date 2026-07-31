// Audio.js — tiny procedural sound effects (no external audio files needed)

export default class AudioManager {
  constructor() {
    this.ctx = null; // created lazily on first user gesture (browser autoplay policy)
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration, type = 'square', volume = 0.15) {
    this.ensureContext();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = volume;

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.start(now);
    osc.stop(now + duration);
  }

  playJump() {
    this.playTone(520, 0.12, 'square', 0.12);
  }

  playHit() {
    this.playTone(140, 0.35, 'sawtooth', 0.18);
  }

  playPoint() {
    this.playTone(880, 0.08, 'sine', 0.08);
  }
}
