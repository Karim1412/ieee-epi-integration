// Web Audio API based sound effects (no external files needed)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.init();
  }

  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      this.enabled = false;
    }
  }

  resume() {
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }

  beep(freq = 440, duration = 0.1, type = 'square', volume = 0.15) {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + duration);
    } catch {}
  }

  click() { this.beep(800, 0.05, 'square', 0.1); }
  success() {
    this.beep(523, 0.1, 'sine', 0.2);
    setTimeout(() => this.beep(659, 0.1, 'sine', 0.2), 100);
    setTimeout(() => this.beep(784, 0.2, 'sine', 0.2), 200);
  }
  fail() {
    this.beep(200, 0.15, 'sawtooth', 0.15);
    setTimeout(() => this.beep(150, 0.3, 'sawtooth', 0.1), 150);
  }
  eat() { this.beep(600, 0.06, 'square', 0.12); }
  gameOver() {
    this.beep(300, 0.1, 'sawtooth', 0.2);
    setTimeout(() => this.beep(250, 0.1, 'sawtooth', 0.2), 100);
    setTimeout(() => this.beep(200, 0.3, 'sawtooth', 0.2), 200);
  }
  levelUp() {
    [523, 659, 784, 1047].forEach((f, i) => {
      setTimeout(() => this.beep(f, 0.12, 'sine', 0.2), i * 80);
    });
  }
  tick() { this.beep(1000, 0.03, 'square', 0.05); }
  flip() { this.beep(400, 0.08, 'sine', 0.1); }
  match() {
    this.beep(880, 0.1, 'sine', 0.15);
    setTimeout(() => this.beep(1100, 0.15, 'sine', 0.15), 80);
  }
  countdown() { this.beep(880, 0.2, 'square', 0.2); }
}

export const sound = new SoundEngine();
