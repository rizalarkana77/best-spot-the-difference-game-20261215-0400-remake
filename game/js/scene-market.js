// Postcard 2 — The Night Market. Lantern strings, striped awnings,
// spice pyramids, a bookstall cat and a sign that changes its mind.
import * as P from './primitives.js';

const LANTERN_COLORS = ['#ff5964', '#ffd23f', '#2ec4b6', '#ff9a5c', '#c77dff', '#ff8fab'];

function stall(ctx, x, y, w, awningA, awningB, sign) {
  // counter and posts
  ctx.fillStyle = '#7a4a21'; ctx.fillRect(x, y - 44, w, 44);
  ctx.fillStyle = '#96622f'; ctx.fillRect(x - 4, y - 50, w + 8, 9);
  ctx.fillStyle = '#5b3a1e';
  ctx.fillRect(x + 2, y - 118, 7, 72);
  ctx.fillRect(x + w - 9, y - 118, 7, 72);
  // striped awning with scalloped edge
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    const sx = x - 10 + (i * (w + 20)) / 8;
    ctx.beginPath();
    ctx.moveTo(sx, y - 118);
    ctx.lineTo(sx + (w + 20) / 8, y - 118);
    ctx.lineTo(sx + (w + 20) / 8 - 4, y - 92);
    ctx.lineTo(sx + 4, y - 92);
    ctx.closePath(); ctx.fill();
    P.circle(ctx, sx + (w + 20) / 16, y - 92, (w + 20) / 16, i % 2 === 0 ? awningA : awningB);
  }
  ctx.fillStyle = '#5b3a1e'; ctx.fillRect(x + w / 2 - 34, y - 104, 68, 17);
  P.signText(ctx, sign, x + w / 2, y - 95, 12, '#ffd98a');
}

function fruitPile(ctx, x, y, color, rows = 3) {
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < rows - r + 2; i++) {
      P.circle(ctx, x + i * 15 + r * 7, y - r * 12, 8, color);
      P.circle(ctx, x + i * 15 + r * 7 - 2.5, y - r * 12 - 2.5, 2.4, 'rgba(255,255,255,.5)');
    }
  }
}

function spicePyramid(ctx, x, y, color) {
  P.poly(ctx, [[x - 20, y], [x + 20, y], [x, y - 30]], color);
  P.poly(ctx, [[x - 20, y], [x, y - 30], [x, y]], 'rgba(0,0,0,.14)');
  P.ellipse(ctx, x, y, 24, 5, '#8a5a2b');
}

export const market = {
  id: 'market',
  title: 'The Night Market',
  subtitle: 'lanterns, spices and one opinionated cat',
  seconds: 200,
  diffs: [
    { x: 540, y: 52, r: 24, label: 'the moon thinned to a crescent' },
    { x: 150, y: 70, r: 22, label: 'a lantern turned violet' },
    { x: 96, y: 186, r: 28, label: 'the fruit awning lost its stripes' },
    { x: 300, y: 197, r: 26, label: 'the sign flipped to SHUT' },
    { x: 96, y: 238, r: 26, label: 'the apples became oranges' },
    { x: 300, y: 238, r: 26, label: 'the spice pyramid changed colour' },
    { x: 488, y: 238, r: 26, label: 'the bookstall cat slipped away' },
    { x: 205, y: 242, r: 24, label: 'the shopper gained a hat' },
    { x: 420, y: 292, r: 24, label: 'a barrel rolled away' },
    { x: 352, y: 96, r: 22, label: 'a bunting flag changed colour' },
  ],
  draw(ctx, v) {
    P.wash(ctx, [[0, '#141033'], [0.55, '#2b1b4d'], [1, '#472b5e']], 0, 250);
    P.stars(ctx, 123, 90, 170);
    P.moon(ctx, 540, 52, 24, v === 1);
      // Rooftop silhouettes
    ctx.fillStyle = '#1d1540';
    P.poly(ctx, [[0, 150], [0, 96], [60, 74], [120, 96], [120, 150]], '#1d1540');
    P.poly(ctx, [[430, 150], [430, 88], [500, 64], [570, 88], [600, 76], [600, 150]], '#1d1540');
    const winRand = P.rng(31);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = winRand() > 0.4 ? 'rgba(255,210,110,.9)' : 'rgba(120,110,180,.5)';
      ctx.fillRect(12 + winRand() * 100, 96 + winRand() * 44, 7, 9);
      ctx.fillRect(445 + winRand() * 140, 88 + winRand() * 52, 7, 9);
    }
    // Lantern strings
    for (const [x1, y1, x2, y2, sag] of [[-10, 26, 310, 14, 52], [290, 14, 610, 30, 56], [60, 96, 540, 84, 40]]) {
      ctx.beginPath(); ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
      ctx.strokeStyle = 'rgba(255,230,180,.55)'; ctx.lineWidth = 1.6; ctx.stroke();
      for (let i = 0; i < 7; i++) {
        const t = (i + 0.5) / 7;
        const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
        const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
        P.line(ctx, x, y, x, y + 9, 'rgba(255,230,180,.7)', 1.4);
        let color = LANTERN_COLORS[(i + Math.round(x1)) % LANTERN_COLORS.length];
        if (v === 1 && Math.abs(x - 150) < 26 && y < 90) color = '#c77dff';
        P.lantern(ctx, x, y + 24, 13, color);
      }
    }
    // Bunting across the middle (one flag recolours)
    const flags = ['#ff5964', '#ffd23f', '#2ec4b6', '#ff9a5c', '#ff8fab'];
    if (v === 1) flags[4] = '#4361ee';
    P.bunting(ctx, 210, 78, 500, 70, 34, flags);
    // Cobblestone street
    P.wash(ctx, [[0, '#5e4356'], [1, '#3d2b3a']], 248, P.H);
    const cob = P.rng(55);
    for (let i = 0; i < 90; i++) {
      P.ellipse(ctx, cob() * P.W, 254 + cob() * 70, 13 + cob() * 15, 5 + cob() * 4,
        cob() > 0.5 ? 'rgba(255,220,190,.13)' : 'rgba(0,0,0,.18)');
    }
    // Three stalls
    stall(ctx, 26, 292, 150, v === 0 ? '#e4572e' : '#e4572e', v === 0 ? '#fff3d6' : '#e4572e', 'FRUIT');
    stall(ctx, 226, 292, 150, '#12736b', '#fff3d6', v === 0 ? 'SPICES' : 'SHUT');
    stall(ctx, 426, 292, 150, '#7d4a9e', '#ffe0f0', 'BOOKS');
    // Fruit stall goods
    fruitPile(ctx, 48, 240, v === 0 ? '#d90429' : '#fb8500');
    fruitPile(ctx, 118, 240, '#8ac926', 2);
    for (let i = 0; i < 5; i++) P.ellipse(ctx, 52 + i * 24, 262, 10, 13, '#ffd23f', 0.3);
    P.person(ctx, 66, 246, 0.8, '#ffb703', '#8d5524');
    // Spice stall goods
    spicePyramid(ctx, 262, 244, '#e4572e');
    spicePyramid(ctx, 306, 244, v === 0 ? '#ffb703' : '#2ec4b6');
    spicePyramid(ctx, 348, 244, '#c77dff');
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = ['#d90429', '#fb8500', '#8ac926', '#4361ee'][i];
      P.rr(ctx, 246 + i * 32, 258, 24, 30, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(246 + i * 32, 258, 24, 7);
    }
    P.person(ctx, 262, 246, 0.8, '#12736b', '#f2c49b', '#e4572e');
    // Book stall goods: leaning books and the cat
    const bookColors = ['#d90429', '#4361ee', '#2a9d8f', '#ffb703', '#7d4a9e', '#e4572e', '#118ab2'];
    for (let i = 0; i < 7; i++) {
      ctx.save(); ctx.translate(446 + i * 17, 244); ctx.rotate(i === 6 ? 0.28 : 0);
      ctx.fillStyle = bookColors[i]; ctx.fillRect(-7, -34, 14, 34);
      ctx.fillStyle = 'rgba(255,248,234,.85)'; ctx.fillRect(-7, -28, 14, 4);
      ctx.restore();
    }
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = bookColors[(i + 3) % bookColors.length];
      ctx.fillRect(530, 238 - i * 11, 38, 10);
    }
    if (v === 0) P.cat(ctx, 488, 246, 0.72, '#5e548e');
    P.person(ctx, 548, 246, 0.8, '#c77dff', '#f2c49b');
    // Shoppers in the street (one gains a hat)
    P.shadow(ctx, 205, 306, 22);
    P.person(ctx, 205, 306, 0.95, '#4361ee', '#f2c49b', v === 1 ? '#ffd23f' : null);
    P.rr(ctx, 218, 268, 20, 26, 4); ctx.fillStyle = '#ff8fab'; ctx.fill();
    P.line(ctx, 222, 268, 228, 254, '#c95d7b', 2.5);
    P.shadow(ctx, 392, 310, 22);
    P.person(ctx, 392, 310, 0.9, '#2a9d8f', '#8d5524', '#e4572e');
    P.shadow(ctx, 120, 314, 20);
    P.person(ctx, 120, 314, 0.82, '#ff5964', '#f2c49b');
    P.dog(ctx, 152, 316, 0.62, '#e0c097');
    // Barrels and crates (one barrel rolls away)
    P.barrel(ctx, 196, 296, 0.9);
    if (v === 0) P.barrel(ctx, 420, 296, 0.9, '#7f5539');
    P.crate(ctx, 560, 300, 30);
    P.lamp(ctx, 16, 308, 0.95);
    P.lamp(ctx, 588, 308, 0.95);
  },
};
