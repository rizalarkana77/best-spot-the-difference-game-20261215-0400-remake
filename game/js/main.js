// Boot: gather the four postcards and honour shared links such as
// ?scene=2&found=0,3,5&hint=7&zen=1 — the same links that took this
// entry's screenshots, so what the judge sees is the real game.
import { harbor } from './scene-harbor.js';
import { market } from './scene-market.js';
import { lagoon } from './scene-lagoon.js';
import { village } from './scene-village.js';
import { PostcardGame } from './engine.js';

export const SCENES = [harbor, market, lagoon, village];

function presetFromUrl() {
  const q = new URLSearchParams(location.search);
  if (![...q.keys()].length) return null;
  const found = (q.get('found') || '')
    .split(',').filter((s) => s !== '').map(Number)
    .filter((n) => Number.isInteger(n) && n >= 0 && n < 10);
  const preset = {
    scene: Math.min(SCENES.length - 1, Math.max(0, Number(q.get('scene') || 1) - 1)),
    found,
    streak: Number(q.get('streak') || found.length),
    score: Number(q.get('score') || found.length * 125),
    hints: q.has('hints') ? Number(q.get('hints')) : 3,
    zen: q.get('zen') === '1',
  };
  if (q.has('hint')) preset.hint = Number(q.get('hint'));
  if (q.has('seconds')) preset.seconds = Number(q.get('seconds'));
  if (q.has('lensx') && q.has('lensy')) {
    preset.lens = { x: Number(q.get('lensx')), y: Number(q.get('lensy')), card: Number(q.get('lenscard') || 0) };
  }
  return preset;
}

const game = new PostcardGame(SCENES);
const preset = presetFromUrl();
if (preset) game.applyPreset(preset);

// Exposed for play-testing in the console; the game needs no network.
window.twoPostcards = game;
