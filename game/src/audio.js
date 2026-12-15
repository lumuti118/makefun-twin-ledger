// audio.js — tiny WebAudio press-room sounds, made in code: a brass
// chime that climbs with your streak, a rubber-stamp thud for a wrong
// click, a paper swish for a hint, and a three-note fanfare per plate.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function playFind(streak) {
  const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, 0, 0.22, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.3, 'triangle', 0.16);
}

export function playWrong() {
  tone(110, 0, 0.24, 'square', 0.12);
  tone(73, 0.02, 0.3, 'sine', 0.22);
}

export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.1);
  tone(1174.66, 0.09, 0.22, 'sine', 0.1);
}

export function playComplete(stars) {
  [523.25, 659.25, 783.99, 1046.5].slice(0, 2 + stars)
    .forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.18));
}

export function playTick() { tone(1567.98, 0, 0.07, 'sine', 0.06); }
export function playClick() { tone(392, 0, 0.08, 'triangle', 0.08); }
