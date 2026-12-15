// Postcard 1 — Harbor at Dawn. Fishing boats, a striped lighthouse,
// gulls over the pier and a cat supervising the crates.
import * as P from './primitives.js';

export const harbor = {
  id: 'harbor',
  title: 'Harbor at Dawn',
  subtitle: 'first light over the fishing pier',
  seconds: 180,
  diffs: [
    { x: 86, y: 62, r: 30, label: 'the sun lost its rays' },
    { x: 512, y: 189, r: 26, label: 'the lighthouse stripe turned teal' },
    { x: 520, y: 82, r: 20, label: 'the lighthouse flag vanished' },
    { x: 238, y: 196, r: 30, label: 'the big sail turned coral' },
    { x: 392, y: 84, r: 22, label: 'a gull flew away' },
    { x: 120, y: 168, r: 22, label: 'the cottage window lit up' },
    { x: 452, y: 286, r: 24, label: 'the buoy changed colour' },
    { x: 318, y: 262, r: 24, label: 'the jumping fish stayed under' },
    { x: 170, y: 292, r: 26, label: 'one crate went missing' },
    { x: 560, y: 252, r: 24, label: 'the pier cat wandered off' },
  ],
  draw(ctx, v) {
    // Sky and dawn glow
    P.wash(ctx, [[0, '#7ec8e3'], [0.45, '#f9d976'], [0.72, '#ffb26b'], [1, '#ff8c69']], 0, 215);
    P.sun(ctx, 86, 62, 26, '#ffd23f', v === 0);
    P.cloud(ctx, 210, 48, 1, 'rgba(255,255,255,.92)');
    P.cloud(ctx, 360, 34, 0.75, 'rgba(255,244,224,.9)');
    P.cloud(ctx, 470, 66, 0.6, 'rgba(255,255,255,.85)');
    // Distant headland
    P.poly(ctx, [[0, 215], [0, 168], [90, 138], [180, 162], [250, 215]], '#5b8e7d');
    P.poly(ctx, [[0, 215], [0, 186], [70, 162], [150, 184], [205, 215]], '#47755f');
    P.pine(ctx, 52, 168, 0.55, '#2f5d4a');
    P.pine(ctx, 96, 156, 0.7, '#2f5d4a');
    P.pine(ctx, 140, 172, 0.5, '#2f5d4a');
    // Gulls (one leaves in the second print)
    P.bird(ctx, 300, 70, 1);
    P.bird(ctx, 340, 96, 0.8);
    if (v === 0) P.bird(ctx, 392, 84, 1.1);
    P.bird(ctx, 440, 52, 0.7);
    P.bird(ctx, 262, 118, 0.65);
    // Sea
    P.wash(ctx, [[0, '#2a9d8f'], [0.5, '#1d7a8c'], [1, '#14586e']], 212, P.H);
    const rand = P.rng(42);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const x = rand() * P.W, y = 222 + rand() * 96, w = 12 + rand() * 26;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y - 4, x + w, y); ctx.stroke();
    }
    // Sun glitter path
    const glitter = P.rng(7);
    ctx.fillStyle = 'rgba(255,210,63,.65)';
    for (let i = 0; i < 26; i++) {
      const y = 220 + glitter() * 100;
      P.ellipse(ctx, 86 + (glitter() - 0.5) * (30 + (y - 215) * 0.7), y, 7 + glitter() * 12, 2, 'rgba(255,210,63,.6)');
    }
    // Cottages on the shore
    P.house(ctx, 88, 216, 64, 52, '#fff3d6', '#c0392b', v === 1);
    P.house(ctx, 158, 216, 52, 42, '#ffe0d1', '#7d4a9e', false);
    P.leafTree(ctx, 236, 218, 0.62);
    // Lighthouse on its rock
    P.poly(ctx, [[472, 330], [486, 252], [540, 252], [556, 330]], '#6d6875');
    P.poly(ctx, [[486, 252], [540, 252], [548, 300], [480, 300]], '#857e8f');
    const stripe = v === 0 ? '#e4572e' : '#12836f';
    for (let i = 0; i < 4; i++) {
      const yTop = 150 + i * 26, wTop = 17 + i * 2.4, wBot = 19.4 + i * 2.4;
      P.poly(ctx, [[512 - wTop, yTop], [512 + wTop, yTop], [512 + wBot, yTop + 26], [512 - wBot, yTop + 26]],
        i % 2 === 0 ? '#fff8ea' : stripe);
    }
    ctx.fillStyle = '#33415c'; ctx.fillRect(492, 138, 40, 12);
    P.circle(ctx, 512, 128, 11, '#ffd98a');
    ctx.strokeStyle = '#33415c'; ctx.lineWidth = 3;
    ctx.strokeRect(501, 117, 22, 22);
    P.poly(ctx, [[494, 117], [530, 117], [512, 96]], '#c0392b');
    P.line(ctx, 512, 96, 512, 76, '#33415c', 3);
    if (v === 0) P.poly(ctx, [[512, 76], [534, 82], [512, 89]], '#e4572e');
    P.lamp(ctx, 478, 262, 0.8);
    // Big sailboat
    P.line(ctx, 238, 140, 238, 232, '#5b3a1e', 4);
    P.poly(ctx, [[242, 146], [242, 224], [292, 224]], v === 0 ? '#fff8ea' : '#ff7f66');
    P.poly(ctx, [[234, 156], [234, 224], [196, 224]], '#ffe8c9');
    P.poly(ctx, [[238, 140], [258, 146], [238, 153]], '#2ec4b6');
    P.poly(ctx, [[188, 232], [296, 232], [278, 256], [206, 256]], '#8a4b2a');
    ctx.fillStyle = '#c0392b'; ctx.fillRect(196, 232, 92, 7);
    P.person(ctx, 252, 234, 0.62, '#12736b');
    P.ellipse(ctx, 242, 266, 62, 6, 'rgba(255,255,255,.35)');
    // Small rowing boat with fisherman
    P.poly(ctx, [[330, 282], [398, 282], [384, 300], [344, 300]], '#12736b');
    ctx.fillStyle = '#0c554f'; ctx.fillRect(336, 282, 56, 6);
    P.person(ctx, 356, 284, 0.66, '#e4572e', '#f2c49b', '#ffd23f');
    P.line(ctx, 366, 252, 404, 228, '#5b3a1e', 2.5);
    P.line(ctx, 404, 228, 404, 262, 'rgba(255,255,255,.8)', 1.2);
    P.circle(ctx, 404, 264, 3, '#c92a1d');
    // Jumping fish (stays under in the second print)
    if (v === 0) {
      ctx.save(); ctx.translate(318, 262); ctx.rotate(-0.7);
      P.ellipse(ctx, 0, 0, 17, 7, '#ffb26b');
      P.poly(ctx, [[-15, 0], [-26, -9], [-26, 9]], '#ff8c69');
      P.circle(ctx, 9, -2, 2.2, '#263238');
      ctx.restore();
      P.ellipse(ctx, 318, 282, 20, 4, 'rgba(255,255,255,.55)');
      P.circle(ctx, 302, 274, 3, 'rgba(255,255,255,.8)');
      P.circle(ctx, 334, 270, 2.4, 'rgba(255,255,255,.8)');
    }
    // Buoy
    P.poly(ctx, [[440, 300], [464, 300], [458, 274], [446, 274]], v === 0 ? '#c92a1d' : '#ffd23f');
    ctx.fillStyle = '#fff8ea'; ctx.fillRect(444, 284, 16, 7);
    P.circle(ctx, 452, 268, 5, v === 0 ? '#ffd23f' : '#c92a1d');
    P.ellipse(ctx, 452, 304, 22, 4, 'rgba(255,255,255,.4)');
    // Pier across the foreground
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(0, 302, P.W, 28);
    ctx.fillStyle = '#a06a35'; ctx.fillRect(0, 302, P.W, 8);
    const planks = P.rng(9);
    ctx.strokeStyle = 'rgba(70,45,20,.55)'; ctx.lineWidth = 2;
    for (let x = 8; x < P.W; x += 34) { ctx.beginPath(); ctx.moveTo(x, 303); ctx.lineTo(x - 4, 330); ctx.stroke(); }
    for (let i = 0; i < 30; i++) P.circle(ctx, planks() * P.W, 308 + planks() * 18, 1.6, 'rgba(70,45,20,.6)');
    for (const px of [40, 150, 300, 430, 545]) {
      ctx.fillStyle = '#6b4a26'; ctx.fillRect(px, 286, 10, 20);
      P.circle(ctx, px + 5, 286, 6, '#8a5a2b');
    }
    // Crates, barrels, rope, nets on the pier (one crate missing later)
    P.crate(ctx, 118, 304, 34);
    if (v === 0) P.crate(ctx, 152, 304, 34);
    P.crate(ctx, 135, 270, 30);
    P.barrel(ctx, 64, 304, 0.95);
    P.barrel(ctx, 92, 304, 0.8, '#7f5539');
    ctx.beginPath(); ctx.arc(228, 300, 17, 0, Math.PI * 2);
    ctx.strokeStyle = '#d9b380'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(228, 300, 9, 0, Math.PI * 2); ctx.stroke();
    // Fisherwoman mending a net
    P.person(ctx, 392, 304, 0.85, '#7d4a9e', '#c68642', '#2ec4b6');
    ctx.strokeStyle = 'rgba(255,248,234,.75)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 5; i++) {
      P.line(ctx, 404 + i * 9, 268, 412 + i * 9, 302, 'rgba(255,248,234,.75)', 1.2);
      P.line(ctx, 402, 272 + i * 8, 448, 278 + i * 8, 'rgba(255,248,234,.75)', 1.2);
    }
    // The pier cat supervises (then wanders off)
    if (v === 0) { P.shadow(ctx, 560, 305, 20); P.cat(ctx, 560, 304, 0.85); }
    P.flower(ctx, 24, 304, 0.9, '#ff8fab');
    P.flower(ctx, 44, 304, 0.75, '#ffd23f');
  },
};
