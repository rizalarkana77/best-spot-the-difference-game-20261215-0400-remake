// Shared drawing primitives for The Two Postcards.
// Every scene is painted with these on a 600x330 postcard. A seeded
// generator keeps the "hand-printed" detail (cobbles, stars, scales,
// snow) identical on both prints, so only the ten listed differences
// ever change between the two pictures.

export const W = 600;
export const H = 330;

/** Deterministic pseudo-random stream (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Vertical gradient sky/water wash. */
export function wash(ctx, stops, y0 = 0, y1 = H) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, y0, W, y1 - y0);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

/** Rounded rectangle path (fill/stroke left to the caller). */
export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

/** A soft printed cloud: overlapping ellipses with a shaded belly. */
export function cloud(ctx, x, y, s, tint = '#ffffff', shade = 'rgba(120,90,140,.18)') {
  ellipse(ctx, x, y + 7 * s, 34 * s, 11 * s, shade);
  ellipse(ctx, x - 22 * s, y + 3 * s, 22 * s, 13 * s, tint);
  ellipse(ctx, x + 4 * s, y - 6 * s, 27 * s, 17 * s, tint);
  ellipse(ctx, x + 27 * s, y + 4 * s, 20 * s, 12 * s, tint);
  ellipse(ctx, x, y + 6 * s, 34 * s, 11 * s, tint);
}

/** Sun with printed rays; `rays` false gives a plain disc. */
export function sun(ctx, x, y, r, color = '#ffd23f', rays = true) {
  if (rays) {
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(255,190,60,.55)';
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      poly(ctx, [[r + 3, -5], [r + 20, 0], [r + 3, 5]], 'rgba(255,170,40,.8)');
    }
    ctx.restore();
  }
  circle(ctx, x, y, r, color);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.45, 'rgba(255,255,255,.45)');
}

/** Crescent or full moon with craters. */
export function moon(ctx, x, y, r, crescent = false) {
  if (crescent) {
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI * 0.32, Math.PI * 1.68);
    ctx.quadraticCurveTo(x + r * 0.95, y, x + Math.cos(Math.PI * 0.32) * r, y + Math.sin(Math.PI * 0.32) * r);
    ctx.closePath();
    ctx.fillStyle = '#f7ead2'; ctx.fill();
    circle(ctx, x - r * 0.45, y - r * 0.25, r * 0.13, 'rgba(180,150,110,.5)');
    circle(ctx, x - r * 0.55, y + r * 0.3, r * 0.1, 'rgba(180,150,110,.5)');
    return;
  }
  circle(ctx, x, y, r, '#f7ead2');
  circle(ctx, x - r * 0.35, y - r * 0.2, r * 0.16, 'rgba(180,150,110,.5)');
  circle(ctx, x + r * 0.25, y + r * 0.35, r * 0.12, 'rgba(180,150,110,.5)');
  circle(ctx, x + r * 0.1, y - r * 0.45, r * 0.09, 'rgba(180,150,110,.5)');
}

/** Scattered stars from a seed, identical on both prints. */
export function stars(ctx, seed, count, yMax = 200, color = '#fff6d8') {
  const rand = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * W, y = rand() * yMax, r = 0.7 + rand() * 1.6;
    ctx.globalAlpha = 0.45 + rand() * 0.55;
    circle(ctx, x, y, r, color);
    if (r > 1.9) {
      line(ctx, x - 5, y, x + 5, y, color, 1);
      line(ctx, x, y - 5, x, y + 5, color, 1);
    }
  }
  ctx.globalAlpha = 1;
}

/** A gull/bird silhouette: two arcs. */
export function bird(ctx, x, y, s, color = '#33415c') {
  ctx.beginPath();
  ctx.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = color; ctx.lineWidth = 2.2 * s; ctx.lineCap = 'round'; ctx.stroke();
}

/** Pine tree with layered boughs and a trunk. */
export function pine(ctx, x, y, s, green = '#1e6f5c', snow = false) {
  ctx.fillStyle = '#6b4a26'; ctx.fillRect(x - 3 * s, y - 12 * s, 6 * s, 14 * s);
  const tiers = [[30, 0], [24, -26], [17, -50], [10, -72]];
  for (const [half, dy] of tiers) {
    poly(ctx, [[x - half * s, y - 8 * s + dy * s], [x + half * s, y - 8 * s + dy * s], [x, y - 42 * s + dy * s]], green);
    if (snow) poly(ctx, [[x - half * 0.55 * s, y - 24 * s + dy * s], [x + half * 0.55 * s, y - 24 * s + dy * s], [x, y - 42 * s + dy * s]], 'rgba(255,255,255,.85)');
  }
}

/** Round leafy tree with fruit dots. */
export function leafTree(ctx, x, y, s, leaf = '#2e933c', fruit = '#e4572e') {
  ctx.fillStyle = '#6b4a26';
  poly(ctx, [[x - 5 * s, y], [x + 5 * s, y], [x + 2 * s, y - 42 * s], [x - 2 * s, y - 42 * s]], '#6b4a26');
  circle(ctx, x - 24 * s, y - 52 * s, 24 * s, leaf);
  circle(ctx, x + 24 * s, y - 52 * s, 24 * s, leaf);
  circle(ctx, x, y - 76 * s, 30 * s, leaf);
  circle(ctx, x - 10 * s, y - 84 * s, 18 * s, 'rgba(255,255,255,.16)');
  const rand = rng(Math.round(x * 7 + y));
  for (let i = 0; i < 9; i++) {
    circle(ctx, x + (rand() - 0.5) * 72 * s, y - 46 * s - rand() * 48 * s, 3.4 * s, fruit);
  }
}

/** A little house: walls, roof, door, two windows. */
export function house(ctx, x, y, w, h, wall, roof, litWindow = false) {
  ctx.fillStyle = wall; ctx.fillRect(x, y - h, w, h);
  poly(ctx, [[x - 7, y - h], [x + w + 7, y - h], [x + w / 2, y - h - h * 0.52]], roof);
  ctx.fillStyle = '#5b3a1e'; ctx.fillRect(x + w / 2 - 8, y - 26, 16, 26);
  circle(ctx, x + w / 2 + 4, y - 13, 2, '#ffd23f');
  for (const wx of [x + 10, x + w - 26]) {
    ctx.fillStyle = litWindow ? '#ffd23f' : '#bfe3ea';
    ctx.fillRect(wx, y - h + 14, 16, 18);
    ctx.strokeStyle = '#5b3a1e'; ctx.lineWidth = 2; ctx.strokeRect(wx, y - h + 14, 16, 18);
    line(ctx, wx + 8, y - h + 14, wx + 8, y - h + 32, '#5b3a1e', 1.5);
  }
}

/** Street lamp with a warm halo. */
export function lamp(ctx, x, y, s = 1, glow = '#ffd98a') {
  const halo = ctx.createRadialGradient(x, y - 62 * s, 2, x, y - 62 * s, 34 * s);
  halo.addColorStop(0, 'rgba(255,214,120,.75)');
  halo.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = halo; ctx.fillRect(x - 36 * s, y - 98 * s, 72 * s, 72 * s);
  line(ctx, x, y, x, y - 58 * s, '#263238', 4 * s);
  poly(ctx, [[x - 9 * s, y - 58 * s], [x + 9 * s, y - 58 * s], [x + 6 * s, y - 74 * s], [x - 6 * s, y - 74 * s]], '#263238');
  circle(ctx, x, y - 64 * s, 6 * s, glow);
  ctx.fillStyle = '#263238'; ctx.fillRect(x - 7 * s, y - 3 * s, 14 * s, 4 * s);
}

/** A simple cheerful person; options dress them. */
export function person(ctx, x, y, s, coat, skin = '#f2c49b', hat = null) {
  line(ctx, x - 4 * s, y - 20 * s, x - 6 * s, y, '#33415c', 5 * s);
  line(ctx, x + 4 * s, y - 20 * s, x + 7 * s, y, '#33415c', 5 * s);
  rr(ctx, x - 9 * s, y - 46 * s, 18 * s, 29 * s, 7 * s);
  ctx.fillStyle = coat; ctx.fill();
  line(ctx, x - 8 * s, y - 40 * s, x - 15 * s, y - 24 * s, coat, 5 * s);
  line(ctx, x + 8 * s, y - 40 * s, x + 15 * s, y - 26 * s, coat, 5 * s);
  circle(ctx, x, y - 55 * s, 9 * s, skin);
  ctx.beginPath(); ctx.arc(x, y - 57 * s, 9 * s, Math.PI, Math.PI * 2);
  ctx.fillStyle = '#4a2c14'; ctx.fill();
  if (hat) {
    ctx.fillStyle = hat; ctx.fillRect(x - 12 * s, y - 63 * s, 24 * s, 4 * s);
    rr(ctx, x - 8 * s, y - 74 * s, 16 * s, 12 * s, 3 * s); ctx.fillStyle = hat; ctx.fill();
  }
  circle(ctx, x - 3 * s, y - 55 * s, 1.3 * s, '#263238');
  circle(ctx, x + 3 * s, y - 55 * s, 1.3 * s, '#263238');
  ctx.beginPath(); ctx.arc(x, y - 51 * s, 3.4 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#8a4b2a'; ctx.lineWidth = 1.4 * s; ctx.stroke();
}

/** A cat sitting, tail curled. */
export function cat(ctx, x, y, s, fur = '#f4a259') {
  ellipse(ctx, x, y - 12 * s, 13 * s, 15 * s, fur);
  circle(ctx, x, y - 32 * s, 11 * s, fur);
  poly(ctx, [[x - 10 * s, y - 38 * s], [x - 11 * s, y - 50 * s], [x - 2 * s, y - 42 * s]], fur);
  poly(ctx, [[x + 10 * s, y - 38 * s], [x + 11 * s, y - 50 * s], [x + 2 * s, y - 42 * s]], fur);
  poly(ctx, [[x - 8 * s, y - 40 * s], [x - 8.5 * s, y - 46 * s], [x - 3.5 * s, y - 41 * s]], '#f6bdce');
  poly(ctx, [[x + 8 * s, y - 40 * s], [x + 8.5 * s, y - 46 * s], [x + 3.5 * s, y - 41 * s]], '#f6bdce');
  ctx.beginPath(); ctx.arc(x + 14 * s, y - 4 * s, 11 * s, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = fur; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, x - 4 * s, y - 33 * s, 1.6 * s, '#263238');
  circle(ctx, x + 4 * s, y - 33 * s, 1.6 * s, '#263238');
  poly(ctx, [[x - 2 * s, y - 28 * s], [x + 2 * s, y - 28 * s], [x, y - 25.5 * s]], '#c95d7b');
  ellipse(ctx, x, y - 8 * s, 7 * s, 10 * s, 'rgba(255,255,255,.55)');
}

/** A dog standing in profile. */
export function dog(ctx, x, y, s, fur = '#b08968') {
  ellipse(ctx, x, y - 18 * s, 20 * s, 11 * s, fur);
  circle(ctx, x + 20 * s, y - 28 * s, 10 * s, fur);
  ellipse(ctx, x + 29 * s, y - 24 * s, 7 * s, 5 * s, fur);
  ellipse(ctx, x + 15 * s, y - 32 * s, 5 * s, 9 * s, '#7f5539', 0.4);
  circle(ctx, x + 23 * s, y - 30 * s, 1.8 * s, '#263238');
  circle(ctx, x + 35 * s, y - 25 * s, 2.4 * s, '#263238');
  for (const dx of [-14, -6, 10, 17]) line(ctx, x + dx * s, y - 12 * s, x + dx * s, y, fur, 5 * s);
  ctx.beginPath(); ctx.arc(x - 24 * s, y - 30 * s, 10 * s, Math.PI * 0.4, Math.PI * 1.15);
  ctx.strokeStyle = fur; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.stroke();
  line(ctx, x + 14 * s, y - 22 * s, x + 20 * s, y - 16 * s, '#c92a1d', 4 * s);
}

/** Triangular bunting strung between two points. */
export function bunting(ctx, x1, y1, x2, y2, sag, colors) {
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(60,40,20,.7)'; ctx.lineWidth = 1.6; ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[x - 8, y], [x + 8, y], [x, y + 15]], colors[i % colors.length]);
  }
}

/** Paper lantern hanging from (x,y). */
export function lantern(ctx, x, y, r, color) {
  const halo = ctx.createRadialGradient(x, y, 2, x, y, r * 2.4);
  halo.addColorStop(0, 'rgba(255,220,140,.55)');
  halo.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = halo; ctx.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
  ellipse(ctx, x, y, r, r * 0.82, color);
  ctx.strokeStyle = 'rgba(90,40,20,.45)'; ctx.lineWidth = 1.2;
  for (const k of [-0.55, 0, 0.55]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(r * k) + 2, r * 0.82, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#5b3a1e';
  ctx.fillRect(x - r * 0.4, y - r * 0.95, r * 0.8, 4);
  ctx.fillRect(x - r * 0.4, y + r * 0.82, r * 0.8, 4);
  line(ctx, x, y + r * 0.9, x, y + r * 0.9 + 9, '#c92a1d', 2.5);
}

/** Wooden crate with cross planks. */
export function crate(ctx, x, y, s) {
  ctx.fillStyle = '#c68b4e'; ctx.fillRect(x, y - s, s, s);
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 2.5; ctx.strokeRect(x, y - s, s, s);
  line(ctx, x, y - s, x + s, y, '#8a5a2b', 2);
  line(ctx, x + s, y - s, x, y, '#8a5a2b', 2);
}

/** Barrel with hoops. */
export function barrel(ctx, x, y, s, wood = '#9c6644') {
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 17 * s, y - 18 * s, x - 12 * s, y - 36 * s);
  ctx.lineTo(x + 12 * s, y - 36 * s);
  ctx.quadraticCurveTo(x + 17 * s, y - 18 * s, x + 13 * s, y);
  ctx.closePath(); ctx.fillStyle = wood; ctx.fill();
  ctx.strokeStyle = '#5b3a1e'; ctx.lineWidth = 2;
  for (const dy of [-6, -18, -30]) {
    ctx.beginPath(); ctx.moveTo(x - 15 * s, y + dy * s);
    ctx.quadraticCurveTo(x, y + (dy - 3) * s, x + 15 * s, y + dy * s); ctx.stroke();
  }
  ellipse(ctx, x, y - 36 * s, 12 * s, 3.5 * s, '#b08968');
}

/** Flower with petals. */
export function flower(ctx, x, y, s, petal, center = '#ffd23f') {
  line(ctx, x, y, x, y - 16 * s, '#2e933c', 2.5 * s);
  ellipse(ctx, x - 6 * s, y - 8 * s, 6 * s, 3 * s, '#2e933c', -0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 6 * s, y - 20 * s + Math.sin(a) * 6 * s, 5 * s, 3.4 * s, petal, a);
  }
  circle(ctx, x, y - 20 * s, 3.6 * s, center);
}

/** Printed caption text on a sign/board. */
export function signText(ctx, text, x, y, size, color, align = 'center') {
  ctx.font = `bold ${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}

/** Soft ground shadow. */
export function shadow(ctx, x, y, rx) {
  ellipse(ctx, x, y, rx, rx * 0.22, 'rgba(40,25,10,.22)');
}
