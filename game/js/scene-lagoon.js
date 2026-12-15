// Postcard 3 — The Coral Lagoon. A turtle commutes past a treasure
// chest while the reef holds its breath. Everything glows a little.
import * as P from './primitives.js';

function fish(ctx, x, y, s, color, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  P.ellipse(ctx, 0, 0, 17, 9, color);
  P.poly(ctx, [[-14, 0], [-27, -10], [-27, 10]], color);
  P.poly(ctx, [[-2, -8], [6, -16], [10, -7]], 'rgba(255,255,255,.45)');
  ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(2, -8); ctx.quadraticCurveTo(6, 0, 2, 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, -8); ctx.quadraticCurveTo(-2, 0, -6, 8); ctx.stroke();
  P.circle(ctx, 10, -2, 2.4, '#12303f');
  P.circle(ctx, 11, -3, 0.9, '#ffffff');
  ctx.restore();
}

function coralBranch(ctx, x, y, s, color) {
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  const limbs = [[0, 0, 0, -44, 9], [0, -20, -20, -42, 7], [0, -26, 20, -48, 7],
    [-20, -42, -30, -58, 5], [20, -48, 30, -62, 5], [0, -44, -8, -64, 5]];
  for (const [x1, y1, x2, y2, w] of limbs) {
    P.line(ctx, x + x1 * s, y + y1 * s, x + x2 * s, y + y2 * s, color, w * s);
    P.circle(ctx, x + x2 * s, y + y2 * s, w * 0.62 * s, color);
  }
}

function seaweed(ctx, x, y, h, color) {
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - 12, y - h * 0.35, x + 12, y - h * 0.65, x - 4, y - h);
  ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 12, y);
  ctx.bezierCurveTo(x + 22, y - h * 0.3, x + 2, y - h * 0.6, x + 14, y - h * 0.82);
  ctx.strokeStyle = color; ctx.globalAlpha = 0.75; ctx.stroke(); ctx.globalAlpha = 1;
}

function jellyfish(ctx, x, y, s, color) {
  const halo = ctx.createRadialGradient(x, y, 2, x, y, 40 * s);
  halo.addColorStop(0, 'rgba(255,180,230,.5)');
  halo.addColorStop(1, 'rgba(255,180,230,0)');
  ctx.fillStyle = halo; ctx.fillRect(x - 42 * s, y - 42 * s, 84 * s, 84 * s);
  ctx.beginPath(); ctx.arc(x, y, 20 * s, Math.PI, 0);
  ctx.quadraticCurveTo(x + 12 * s, y + 9 * s, x, y + 5 * s);
  ctx.quadraticCurveTo(x - 12 * s, y + 9 * s, x - 20 * s, y);
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  P.ellipse(ctx, x - 6 * s, y - 10 * s, 8 * s, 5 * s, 'rgba(255,255,255,.55)', -0.4);
  ctx.strokeStyle = color; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 8 * s, y + 6 * s);
    ctx.bezierCurveTo(x + i * 8 * s - 7 * s, y + 22 * s, x + i * 8 * s + 7 * s, y + 34 * s, x + i * 8 * s, y + 48 * s);
    ctx.stroke();
  }
  P.circle(ctx, x - 6 * s, y - 4 * s, 1.8 * s, '#5e2a4d');
  P.circle(ctx, x + 6 * s, y - 4 * s, 1.8 * s, '#5e2a4d');
}

function starfish(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.35);
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.rotate((i / 5) * Math.PI * 2);
    P.ellipse(ctx, 0, -13 * s, 6 * s, 15 * s, color);
    ctx.restore();
  }
  P.circle(ctx, 0, 0, 8 * s, color);
  const rand = P.rng(Math.round(x + y));
  for (let i = 0; i < 12; i++) P.circle(ctx, (rand() - 0.5) * 30 * s, (rand() - 0.5) * 30 * s, 1.6 * s, 'rgba(255,255,255,.7)');
  ctx.restore();
}

export const lagoon = {
  id: 'lagoon',
  title: 'The Coral Lagoon',
  subtitle: 'a turtle, a treasure, and ten small currents',
  seconds: 220,
  diffs: [
    { x: 300, y: 128, r: 34, label: 'the turtle lost a shell spot' },
    { x: 452, y: 272, r: 30, label: 'the treasure chest closed' },
    { x: 150, y: 92, r: 26, label: 'the lead fish turned violet' },
    { x: 520, y: 86, r: 28, label: 'a jellyfish drifted away' },
    { x: 96, y: 292, r: 24, label: 'the starfish changed colour' },
    { x: 222, y: 292, r: 24, label: 'the clam lost its pearl' },
    { x: 556, y: 282, r: 26, label: 'the anchor vanished' },
    { x: 66, y: 168, r: 24, label: 'the seahorse swam off' },
    { x: 392, y: 196, r: 26, label: 'a bubble trail went missing' },
    { x: 168, y: 222, r: 28, label: 'the coral turned blue' },
  ],
  draw(ctx, v) {
    P.wash(ctx, [[0, '#59c2d6'], [0.45, '#1d7a8c'], [1, '#0d4356']], 0, P.H);
    // Sun rays through the water
    ctx.fillStyle = 'rgba(255,246,200,.16)';
    for (const [x, w] of [[60, 46], [190, 60], [340, 42], [470, 66]]) {
      P.poly(ctx, [[x, 0], [x + w, 0], [x + w + 90, P.H], [x + 70, P.H]], 'rgba(255,246,200,.13)');
    }
    // Surface sparkle
    const surf = P.rng(17);
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const x = surf() * P.W, y = 6 + surf() * 22, w = 16 + surf() * 34;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y); ctx.stroke();
    }
    // Distant reef silhouettes and plankton
    P.poly(ctx, [[0, 330], [0, 262], [70, 238], [140, 268], [200, 330]], 'rgba(10,60,80,.55)');
    P.poly(ctx, [[400, 330], [460, 246], [540, 262], [600, 232], [600, 330]], 'rgba(10,60,80,.5)');
    const plankton = P.rng(23);
    for (let i = 0; i < 70; i++) {
      ctx.globalAlpha = 0.25 + plankton() * 0.6;
      P.circle(ctx, plankton() * P.W, plankton() * 280, 1 + plankton() * 2, '#dff7ff');
    }
    ctx.globalAlpha = 1;
    // Fish school (lead fish recolours)
    fish(ctx, 150, 92, 1.05, v === 0 ? '#ffb703' : '#9d4edd');
    fish(ctx, 104, 122, 0.8, '#fb8500');
    fish(ctx, 196, 124, 0.72, '#ff8fab');
    fish(ctx, 128, 62, 0.62, '#ffd23f');
    fish(ctx, 470, 150, 0.85, '#2ec4b6', -1);
    fish(ctx, 512, 182, 0.66, '#59c2d6', -1);
    fish(ctx, 428, 116, 0.58, '#8ac926', -1);
    // Jellyfish (one drifts away)
    jellyfish(ctx, 70, 66, 0.8, 'rgba(255,158,205,.9)');
    if (v === 0) jellyfish(ctx, 520, 86, 1, 'rgba(199,125,255,.9)');
    // The turtle commuter
    ctx.save(); ctx.translate(300, 128);
    P.ellipse(ctx, -34, 26, 22, 10, '#5aa469', 0.65);
    P.ellipse(ctx, 34, 26, 22, 10, '#5aa469', -0.65);
    P.ellipse(ctx, -40, -16, 20, 9, '#6fbf7f', -0.6);
    P.ellipse(ctx, 40, -16, 20, 9, '#6fbf7f', 0.6);
    P.ellipse(ctx, 0, 0, 58, 40, '#2e7d4f');
    P.ellipse(ctx, 0, -4, 48, 32, '#3d9970');
    const spots = [[-26, -14], [0, -22], [26, -14], [-14, 6], [14, 6], [0, -2]];
    spots.forEach(([sx, sy], i) => {
      if (v === 1 && i === 5) return;
      P.ellipse(ctx, sx, sy, 12, 9, '#256b43');
      P.ellipse(ctx, sx, sy, 7, 5, '#57b47e');
    });
    P.circle(ctx, 66, -6, 15, '#6fbf7f');
    P.circle(ctx, 71, -10, 2.6, '#12303f');
    P.circle(ctx, 72, -11, 1, '#ffffff');
    ctx.beginPath(); ctx.arc(70, 0, 6, 0.1 * Math.PI, 0.7 * Math.PI);
    ctx.strokeStyle = '#256b43'; ctx.lineWidth = 2; ctx.stroke();
    P.circle(ctx, 60, 2, 4.5, 'rgba(255,158,205,.7)');
    ctx.restore();
    // Bubble trails (one goes missing)
    const bubbles = (x, y, n, seed) => {
      const rand = P.rng(seed);
      for (let i = 0; i < n; i++) {
        const bx = x + (rand() - 0.5) * 16, by = y - i * 17, r = 3 + rand() * 5;
        ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(230,250,255,.85)'; ctx.lineWidth = 1.6; ctx.stroke();
        P.circle(ctx, bx - r * 0.35, by - r * 0.35, r * 0.28, 'rgba(255,255,255,.9)');
      }
    };
    bubbles(392, 232, v === 0 ? 5 : 0, 41);
    bubbles(96, 250, 4, 43);
    bubbles(540, 240, 3, 47);
    // Seahorse (swims off)
    if (v === 0) {
      ctx.save(); ctx.translate(66, 168);
      ctx.strokeStyle = '#ffb703'; ctx.lineCap = 'round'; ctx.lineWidth = 11;
      ctx.beginPath(); ctx.moveTo(4, -26);
      ctx.bezierCurveTo(-12, -8, 12, 8, 0, 26);
      ctx.bezierCurveTo(-10, 40, 12, 44, 12, 32); ctx.stroke();
      P.circle(ctx, 8, -30, 10, '#ffb703');
      P.poly(ctx, [[14, -34], [30, -30], [14, -24]], '#fb8500');
      P.poly(ctx, [[-4, -40], [2, -52], [8, -40]], '#fb8500');
      P.circle(ctx, 10, -32, 2.2, '#12303f');
      ctx.strokeStyle = 'rgba(180,90,10,.7)'; ctx.lineWidth = 2;
      for (const dy of [-14, -2, 10, 22]) {
        ctx.beginPath(); ctx.moveTo(-7, dy); ctx.quadraticCurveTo(2, dy + 4, 9, dy); ctx.stroke();
      }
      ctx.restore();
    }
    // Sandy floor
    P.poly(ctx, [[0, 330], [0, 296], [150, 282], [330, 294], [480, 284], [600, 296], [600, 330]], '#e9d8a6');
    P.poly(ctx, [[0, 330], [0, 310], [200, 300], [420, 308], [600, 312], [600, 330]], '#dcc27f');
    const sand = P.rng(61);
    for (let i = 0; i < 60; i++) P.circle(ctx, sand() * P.W, 296 + sand() * 30, 1.5, 'rgba(160,125,60,.6)');
    // Corals and seaweed (one coral turns blue)
    coralBranch(ctx, 168, 300, 1, v === 0 ? '#ff5964' : '#4361ee');
    coralBranch(ctx, 36, 306, 0.8, '#ff8fab');
    coralBranch(ctx, 368, 304, 0.72, '#c77dff');
    seaweed(ctx, 258, 306, 86, '#2a9d5c');
    seaweed(ctx, 500, 308, 70, '#1e7a46');
    seaweed(ctx, 120, 308, 58, '#35b06a');
    for (const [x, y, c] of [[210, 300, '#ffb703'], [330, 306, '#ff8fab'], [70, 312, '#c77dff']]) {
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + (i - 3) * 0.34;
        P.line(ctx, x, y, x + Math.cos(a) * 20, y + Math.sin(a) * 20, c, 5);
        P.circle(ctx, x + Math.cos(a) * 20, y + Math.sin(a) * 20, 4, c);
      }
    }
    // Treasure chest (closes in the second print)
    ctx.save(); ctx.translate(452, 292);
    if (v === 0) {
      P.poly(ctx, [[-34, -26], [34, -26], [24, -58], [-24, -58]], '#8a5a2b');
      ctx.fillStyle = '#ffd23f';
      for (let i = 0; i < 9; i++) P.circle(ctx, -24 + i * 6, -30 - (i % 3) * 4, 5.5, '#ffd23f');
      P.circle(ctx, -12, -40, 4, '#ff5964'); P.circle(ctx, 8, -42, 4, '#2ec4b6');
      P.circle(ctx, 20, -36, 3.4, '#c77dff');
    } else {
      ctx.beginPath(); ctx.arc(0, -24, 34, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = '#8a5a2b'; ctx.fill();
      ctx.strokeStyle = '#5b3a1e'; ctx.lineWidth = 3; ctx.stroke();
    }
    ctx.fillStyle = '#a06a35'; ctx.fillRect(-36, -26, 72, 30);
    ctx.strokeStyle = '#5b3a1e'; ctx.lineWidth = 3; ctx.strokeRect(-36, -26, 72, 30);
    ctx.fillStyle = '#5b3a1e'; ctx.fillRect(-36, -26, 72, 7);
    ctx.fillStyle = '#ffd23f'; P.rr(ctx, -8, -24, 16, 18, 3); ctx.fill();
    P.circle(ctx, 0, -16, 3.4, '#8a5a2b');
    ctx.restore();
    // Clam with pearl (pearl goes missing)
    ctx.save(); ctx.translate(222, 300);
    ctx.beginPath(); ctx.arc(0, 0, 26, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#c77dff'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -4, 26, Math.PI * 1.08, Math.PI * 1.92); ctx.closePath();
    ctx.fillStyle = '#e0aaff'; ctx.fill();
    ctx.strokeStyle = 'rgba(90,40,130,.5)'; ctx.lineWidth = 2;
    for (const a of [0.25, 0.5, 0.75]) {
      P.line(ctx, 0, 0, Math.cos(Math.PI + a * Math.PI) * 26, Math.sin(Math.PI + a * Math.PI) * 26, 'rgba(90,40,130,.5)', 2);
    }
    if (v === 0) {
      P.circle(ctx, 0, -12, 8, '#fff6ec');
      P.circle(ctx, -2.5, -15, 2.6, '#ffffff');
    }
    ctx.restore();
    // Starfish (recolours) and shells
    starfish(ctx, 96, 300, 1, v === 0 ? '#fb8500' : '#2ec4b6');
    starfish(ctx, 300, 314, 0.66, '#ff8fab');
    for (const [x, c] of [[150, '#ffe5ec'], [410, '#fff3d6'], [540, '#ffe5ec']]) {
      ctx.beginPath(); ctx.arc(x, 318, 11, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = c; ctx.fill();
      ctx.strokeStyle = 'rgba(160,110,90,.6)'; ctx.lineWidth = 1.6; ctx.stroke();
    }
    // Anchor (vanishes)
    if (v === 0) {
      ctx.save(); ctx.translate(556, 288); ctx.rotate(0.22);
      ctx.strokeStyle = '#5b6770'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      P.circle(ctx, 0, -26, 7, null);
      ctx.beginPath(); ctx.arc(0, -26, 7, 0, Math.PI * 2); ctx.stroke();
      P.line(ctx, 0, -19, 0, 24, '#5b6770', 6);
      P.line(ctx, -16, -10, 16, -10, '#5b6770', 5);
      ctx.beginPath(); ctx.arc(0, 6, 24, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
      P.poly(ctx, [[-26, 14], [-14, 12], [-20, 26]], '#5b6770');
      P.poly(ctx, [[26, 14], [14, 12], [20, 26]], '#5b6770');
      ctx.restore();
    }
    // Little crab waving
    ctx.save(); ctx.translate(34, 316);
    P.ellipse(ctx, 0, 0, 14, 9, '#e4572e');
    P.circle(ctx, -18, -12, 7, '#e4572e'); P.circle(ctx, 18, -14, 7, '#e4572e');
    P.circle(ctx, -4, -8, 2, '#12303f'); P.circle(ctx, 4, -8, 2, '#12303f');
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      P.line(ctx, s * 12, 2 + i * 3, s * 22, 6 + i * 4, '#c2431f', 3);
    }
    ctx.restore();
  },
};
