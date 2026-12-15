// Synthesized sound bank — no audio files, no network. A tiny
// WebAudio instrument: paper chimes for finds, a soft thud for
// misses, a postman's whistle for hints and a fanfare for a full card.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, { at = 0, dur = 0.18, type = 'sine', gain = 0.16, slide = null } = {}) {
  const ac = ensure();
  if (!ac || muted) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Rising two-note chime; climbs with the player's streak. */
export function playFound(streak = 0) {
  const base = 660 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, { dur: 0.16, type: 'triangle', gain: 0.18 });
  tone(base * 1.5, { at: 0.09, dur: 0.24, type: 'triangle', gain: 0.18 });
  tone(base * 2, { at: 0.09, dur: 0.2, type: 'sine', gain: 0.07 });
}

/** Low paper thud for a wrong ring. */
export function playMiss() {
  tone(160, { dur: 0.22, type: 'sine', gain: 0.2, slide: 90 });
  tone(95, { dur: 0.26, type: 'triangle', gain: 0.12, slide: 60 });
}

/** Postman's whistle when a hint is spent. */
export function playHint() {
  tone(1240, { dur: 0.14, type: 'sine', gain: 0.1, slide: 1560 });
  tone(1560, { at: 0.15, dur: 0.2, type: 'sine', gain: 0.1, slide: 1180 });
}

/** Stamp-and-fanfare when the card is complete. */
export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) =>
    tone(f, { at: i * 0.13, dur: 0.34, type: 'triangle', gain: 0.17 }));
  tone(1319, { at: 0.55, dur: 0.5, type: 'sine', gain: 0.12 });
}

/** Gentle descending notes when the clock wins. */
export function playLose() {
  [440, 392, 330, 262].forEach((f, i) =>
    tone(f, { at: i * 0.17, dur: 0.3, type: 'triangle', gain: 0.13 }));
}

/** Tiny tick for the last ten seconds. */
export function playTick() {
  tone(980, { dur: 0.05, type: 'square', gain: 0.035 });
}

export function setMuted(value) { muted = Boolean(value); }
export function isMuted() { return muted; }
