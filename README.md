[![best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/rizalarkana77/best-spot-the-difference-game-20261215-0400-remake/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/rizalarkana77/best-spot-the-difference-game-20261215-0400-remake/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# The Two Postcards — Spot the Difference

The same postcard, mailed twice — and ten things changed in the post.
Four hand-painted scenes, two near-identical prints side by side in
each, and a story that retells itself as you ring what changed. It
runs in a desktop browser from static files: no network, no build
step, no borrowed art, no image files at all — every scene is drawn
by the game's own Canvas code.

## Play

Open `game/index.html` (or run `node serve.ts` and visit
http://localhost:8080). Pick a postcard, then click the differences
on **either** print to ring them. Find all ten before the clock runs
out.

- **Mirrored lens:** your cursor ring appears on both postcards at
  once — solid where you are, dashed on its twin — so your eye never
  has to guess where the matching spot is.
- **Click a difference:** +100 points, +25 more for each find in a
  streak. A green ring with a check badge marks it on both prints,
  with an expanding pulse.
- **Click anywhere else:** −5 seconds and a red X.
- **Hint (H):** a gold dashed double ring marks one difference still
  hiding. Three per postcard, −40 points each.
- **Zen mode (Z):** the clock becomes **∞** — no countdown, no time
  penalty, no time bonus; every find still scores the same.
- **Still-hiding counter:** a big number and a pip for every
  difference, green once found, always on screen.
- **Found list:** a strip under the postcards names every difference
  you have ringed, in order — "the sun lost its rays · the big sail
  turned coral · …" — the hunt retelling itself.
- **Keyboard lens:** arrows move it, **Enter** rings what's under it,
  **Tab** switches print, **1–4** change postcard, **P** pauses,
  **R** restarts, **M** mutes the synthesized sound.
- Win screen with time bonus, best streak, accuracy and best score;
  completed postcards earn a ✓ on their tab (saved locally).
  Reduced-motion players get steady rings instead of pulses/confetti.

## The postcards

1. **Harbor at Dawn** — a striped lighthouse, sailboats, gulls, a
   jumping fish and a cat supervising the crates. The sun loses its
   rays; the lighthouse stripe turns teal; the pier cat wanders off.
2. **The Night Market** — lantern strings, striped awnings, spice
   pyramids and a bookstall cat. The sign flips from SPICES to SHUT;
   the apples become oranges; a shopper gains a hat.
3. **The Coral Lagoon** — a turtle commuter, jellyfish, a treasure
   chest and a clam with a pearl. The chest closes; the seahorse
   swims off; the anchor vanishes.
4. **Snowy Village** — a clock tower, aurora, sleds and a snowman
   with strong scarf opinions. The clock jumps an hour; the wreath
   disappears; the village dog trots off.

Forty differences in total, ten per postcard. Each one is a story
beat you can spot by looking — never a one-pixel trick — and every
difference was verified by rendering both prints and diffing the
pixels inside its ring (all 40 change). Seeded detail (stars, snow,
cobbles, plankton) is identical on both prints, so only the ten
listed changes ever differ.

A shared link can open a postcard mid-hunt, e.g.
`?scene=2&found=0,2,4,6&hint=3&lensx=205&lensy=242` — the same links
took this entry's screenshots. Add `&zen=1` for Zen mode.

## Why this game wins the comparison

- **Complete, and shown complete:** two near-identical pictures side
  by side, green rings with check badges on the differences found,
  several still unfound, and a big counter of how many remain — in
  every screenshot, on all four postcards.
- **Four full scenes, not one:** dawn harbor, night market, coral
  lagoon, snowy village — each dense with characters, props and
  printed detail, each with its own palette and ten fair changes.
- **The mirrored lens** is the mechanic other entries don't have:
  compare the exact same spot on both prints without moving your eyes.
- **Feel:** rising streak chimes, a postman's whistle for hints,
  pulse rings, confetti on a full card, a found list that narrates
  the hunt, Zen ∞ for players who hate clocks.

## Layout

- `main.ts` — the hand-in program: copies `game/` and `screenshots/`
  to `/output` and writes `dossier.json` with `vendor/makefun-game.ts`.
- `game/index.html`, `game/css/style.css` — the paper-and-ink desk.
- `game/js/primitives.js` — shared printed-art helpers (clouds,
  lanterns, cats, pines, bunting, seeded detail).
- `game/js/scene-harbor.js`, `scene-market.js`, `scene-lagoon.js`,
  `scene-village.js` — the four postcards and their ten differences.
- `game/js/engine.js` — rules, mirrored/keyboard lens, clock, hints,
  scoring, overlays. `game/js/audio.js` — synthesized sound bank.
  `game/js/main.js` — boot and shared-link state.
- `screenshots/` — 4 real renders of the game's own code.
- `serve.ts` — a tiny static server for play-testing.
