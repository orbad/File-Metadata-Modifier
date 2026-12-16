// Gentle synthesized audio: soft pops, coins, chimes and a slow generative tune.
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Sound {
  constructor() {
    this.ctx = null;
    this.sfxOn = true;
    this.musicOn = true;
    this.popStep = 0;
    this.popT = 0;
    this.dropStep = 0;
    this.dropT = 0;
    this.lastCoin = 0;
    this.nextBar = 0;
    this.bar = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
    } catch (e) {
      return;
    }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);
    this.sfx = ctx.createGain();
    this.sfx.gain.value = this.sfxOn ? 0.55 : 0;
    this.sfx.connect(this.master);
    this.mus = ctx.createGain();
    this.mus.gain.value = this.musicOn ? 0.32 : 0;
    this.mus.connect(this.master);
    // small reverb
    this.verb = ctx.createConvolver();
    const len = ctx.sampleRate * 2.2;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    this.verb.buffer = buf;
    this.verbIn = ctx.createGain();
    this.verbIn.gain.value = 0.35;
    this.verbIn.connect(this.verb).connect(this.master);
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    this.nextBar = ctx.currentTime + 0.3;
  }

  setSfx(on) {
    this.sfxOn = on;
    if (this.sfx) this.sfx.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.05);
  }
  setMusic(on) {
    this.musicOn = on;
    if (this.mus) this.mus.gain.setTargetAtTime(on ? 0.32 : 0, this.ctx.currentTime, 0.3);
  }

  // A plucked/bell-like note.
  note(freq, when, dur, vol, type = 'sine', dest = this.sfx, attack = 0.005, verb = 0.3) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vol, when + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g).connect(dest);
    if (verb > 0) {
      const s = ctx.createGain();
      s.gain.value = verb;
      g.connect(s).connect(this.verbIn);
    }
    o.start(when);
    o.stop(when + dur + 0.05);
  }

  ok() {
    return this.ctx && this.ctx.state === 'running';
  }

  pop() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    if (t - this.popT > 0.7) this.popStep = 0;
    this.popT = t;
    const m = 72 + PENTA[Math.min(this.popStep, PENTA.length - 1)];
    this.popStep++;
    this.note(mtof(m), t, 0.18, 0.22, 'triangle');
    this.note(mtof(m + 12), t, 0.08, 0.05, 'sine');
  }

  drop() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    if (t - this.dropT > 0.7) this.dropStep = 0;
    this.dropT = t;
    const m = 60 + PENTA[Math.min(this.dropStep, 8)];
    this.dropStep++;
    this.note(mtof(m), t, 0.14, 0.2, 'sine');
    this.note(mtof(m) * 2.01, t, 0.05, 0.05, 'triangle', this.sfx, 0.002, 0);
  }

  coin() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    if (t - this.lastCoin < 0.05) return;
    this.lastCoin = t;
    const base = 1568 + Math.random() * 120;
    this.note(base, t, 0.12, 0.12, 'square', this.sfx, 0.002, 0.1);
    this.note(base * 1.5, t + 0.06, 0.3, 0.1, 'sine', this.sfx, 0.002, 0.3);
  }

  sold() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    this.note(mtof(84), t, 0.15, 0.08, 'sine');
    this.note(mtof(91), t + 0.07, 0.25, 0.08, 'sine');
  }

  pay(step) {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    const m = 67 + PENTA[step % 8];
    this.note(mtof(m), t, 0.08, 0.1, 'triangle', this.sfx, 0.002, 0.05);
  }

  unlock() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => this.note(mtof(m), t + i * 0.06, 0.9, 0.13, 'triangle', this.sfx, 0.005, 0.5));
    this.whoosh(t);
  }

  level() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    const seq = [72, 76, 79, 84, 79, 84, 88];
    seq.forEach((m, i) => this.note(mtof(m), t + i * 0.09, 0.6, 0.14, 'triangle', this.sfx, 0.005, 0.5));
    [60, 64, 67].forEach((m) => this.note(mtof(m), t + 0.5, 1.6, 0.08, 'sine', this.sfx, 0.05, 0.6));
  }

  // A sparkly rising chime for a lucky clover.
  lucky() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    [79, 83, 86, 91, 95].forEach((m, i) => this.note(mtof(m), t + i * 0.055, 0.7, 0.09, 'sine', this.sfx, 0.003, 0.7));
    this.note(mtof(98), t + 0.3, 1.1, 0.05, 'triangle', this.sfx, 0.01, 0.8);
  }

  // A soft, friendly "wuf wuf".
  bark() {
    if (!this.ok() || !this.sfxOn) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const s = t + i * 0.17;
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(380 - i * 30, s);
      o.frequency.exponentialRampToValueAtTime(200, s + 0.1);
      f.type = 'lowpass';
      f.frequency.value = 1100;
      f.Q.value = 3;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.linearRampToValueAtTime(0.07, s + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.12);
      o.connect(f).connect(g).connect(this.sfx);
      o.start(s);
      o.stop(s + 0.14);
    }
  }

  // Market day opens with a cheerful little fanfare.
  fanfare() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    [67, 72, 76, 79, 76, 79, 84].forEach((m, i) => this.note(mtof(m), t + i * 0.11, i === 6 ? 1.1 : 0.3, 0.12, 'square', this.sfx, 0.004, 0.35));
    [48, 55, 60].forEach((m) => this.note(mtof(m), t + 0.66, 1.4, 0.08, 'triangle', this.sfx, 0.02, 0.5));
  }

  // Setting off along the valley road: a whoosh and a rising wagon jingle.
  travel() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    this.whoosh(t);
    [72, 76, 79, 84].forEach((m, i) => this.note(mtof(m), t + 0.12 + i * 0.09, 0.4, 0.09, 'triangle', this.sfx, 0.004, 0.3));
  }
  // A soft rocket lift-off: a long low rumble that rises, then a sparkly arrival chime.
  launch() {
    if (!this.ok() || !this.sfxOn) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const len = ctx.sampleRate * 1.4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = last * 0.96 + (Math.random() * 2 - 1) * 0.04;
      d[i] = last * 6;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(180, t);
    f.frequency.exponentialRampToValueAtTime(1400, t + 1.2);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t);
    [67, 74, 79, 86, 91].forEach((m, i) => this.note(mtof(m), t + 0.5 + i * 0.1, 0.7, 0.07, 'sine', this.sfx, 0.004, 0.7));
  }
  // A new star on the valley map.
  star() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    [76, 83, 88, 91, 96].forEach((m, i) => this.note(mtof(m), t + i * 0.07, 0.9, 0.1, 'sine', this.sfx, 0.003, 0.7));
  }

  quest() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    [79, 84, 88].forEach((m, i) => this.note(mtof(m), t + i * 0.08, 0.5, 0.11, 'sine', this.sfx, 0.004, 0.5));
  }

  click() {
    if (!this.ok() || !this.sfxOn) return;
    this.note(880, this.ctx.currentTime, 0.06, 0.08, 'triangle', this.sfx, 0.002, 0);
  }

  honk() {
    if (!this.ok() || !this.sfxOn) return;
    const t = this.ctx.currentTime;
    for (const [d, f] of [[0, 392], [0.22, 392]]) {
      this.note(f, t + d, 0.18, 0.09, 'square', this.sfx, 0.01, 0.1);
      this.note(f * 1.26, t + d, 0.18, 0.06, 'square', this.sfx, 0.01, 0.1);
    }
  }

  cluck() {
    if (!this.ok() || !this.sfxOn) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(700, t);
    o.frequency.exponentialRampToValueAtTime(380, t + 0.09);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.05, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g).connect(this.sfx);
    o.start(t);
    o.stop(t + 0.15);
  }

  whoosh(t) {
    const ctx = this.ctx;
    const len = ctx.sampleRate * 0.5;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(400, t);
    f.frequency.exponentialRampToValueAtTime(3000, t + 0.4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.12, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t);
  }

  chirp() {
    if (!this.ok() || !this.sfxOn) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + Math.random() * 0.2;
    const n = 2 + Math.floor(Math.random() * 3);
    const base = 2600 + Math.random() * 1400;
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const s = t + i * 0.11;
      o.type = 'sine';
      o.frequency.setValueAtTime(base, s);
      o.frequency.exponentialRampToValueAtTime(base * 1.35, s + 0.06);
      g.gain.setValueAtTime(0.0001, s);
      g.gain.linearRampToValueAtTime(0.025, s + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.08);
      o.connect(g).connect(this.mus);
      o.start(s);
      o.stop(s + 0.1);
    }
  }

  // Generative music, scheduled a bar ahead. I–vi–IV–V in C, slow and soft.
  update() {
    if (!this.ok()) return;
    const ctx = this.ctx;
    const barLen = 3.2;
    while (this.nextBar < ctx.currentTime + 0.5) {
      const t = this.nextBar;
      const chords = [
        [48, 55, 64, 71],
        [45, 52, 60, 67],
        [41, 48, 57, 64],
        [43, 50, 59, 62],
      ];
      const ch = chords[Math.floor(this.bar / 2) % 4];
      // pad
      for (const m of ch.slice(1)) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 900;
        o.type = 'triangle';
        o.frequency.value = mtof(m);
        o.detune.value = (Math.random() - 0.5) * 8;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.045, t + 1.0);
        g.gain.linearRampToValueAtTime(0.03, t + barLen - 0.4);
        g.gain.exponentialRampToValueAtTime(0.0001, t + barLen + 0.8);
        o.connect(f).connect(g).connect(this.mus);
        const s = ctx.createGain();
        s.gain.value = 0.5;
        g.connect(s).connect(this.verbIn);
        o.start(t);
        o.stop(t + barLen + 1);
      }
      // bass
      this.note(mtof(ch[0] - 12), t, 1.4, 0.09, 'sine', this.mus, 0.02, 0.1);
      this.note(mtof(ch[0] - 12), t + barLen / 2, 1.2, 0.06, 'sine', this.mus, 0.02, 0.1);
      // marimba melody
      const beats = 8;
      for (let i = 0; i < beats; i++) {
        if (Math.random() < (i % 2 === 0 ? 0.42 : 0.18)) {
          const pool = [72, 74, 76, 79, 81, 84, 86];
          let m = pool[Math.floor(Math.random() * pool.length)];
          if (Math.random() < 0.4) m = ch[2] + 12;
          const st = t + (i * barLen) / beats;
          this.note(mtof(m), st, 0.9, 0.07, 'sine', this.mus, 0.004, 0.5);
          this.note(mtof(m) * 4, st, 0.12, 0.012, 'sine', this.mus, 0.002, 0.2);
        }
      }
      this.nextBar += barLen;
      this.bar++;
      if (Math.random() < 0.3) setTimeout(() => this.chirp(), Math.random() * 2500);
    }
  }
}
