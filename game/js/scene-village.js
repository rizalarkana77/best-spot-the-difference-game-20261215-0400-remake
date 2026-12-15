// Postcard 4 — Snowy Village. A clock tower, a snowman with strong
// scarf opinions, sleds, lamplight and one very good dog.
import * as P from './primitives.js';

function snowyHouse(ctx, x, y, w, h, wall, roof, lit) {
  ctx.fillStyle = wall; ctx.fillRect(x, y - h, w, h);
  // timber beams
  ctx.strokeStyle = 'rgba(91,58,30,.55)'; ctx.lineWidth = 3;
  ctx.strokeRect(x + 1, y - h + 1, w - 2, h - 2);
  P.line(ctx, x, y - h / 2, x + w, y - h / 2, 'rgba(91,58,30,.45)', 2.5);
  // roof with snow cap
  P.poly(ctx, [[x - 9, y - h], [x + w + 9, y - h], [x + w / 2, y - h - h * 0.58]], roof);
  P.poly(ctx, [[x - 9, y - h], [x + w + 9, y - h], [x + w / 2, y - h - h * 0.58]], 'rgba(255,255,255,.0)');
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 7, y - h - 2);
  ctx.lineTo(x + w / 2, y - h - h * 0.58 + 2);
  ctx.lineTo(x + w + 7, y - h - 2); ctx.stroke();
  // door with wreath spot and windows
  ctx.fillStyle = '#5b3a1e'; P.rr(ctx, x + w / 2 - 10, y - 34, 20, 34, 8); ctx.fill();
  P.circle(ctx, x + w / 2 + 5, y - 17, 2.2, '#ffd23f');
  for (const wx of [x + 9, x + w - 27]) {
    ctx.fillStyle = lit ? '#ffd98a' : '#a8c6d8';
    ctx.fillRect(wx, y - h + 13, 18, 20);
    ctx.strokeStyle = '#5b3a1e'; ctx.lineWidth = 2.4; ctx.strokeRect(wx, y - h + 13, 18, 20);
    P.line(ctx, wx + 9, y - h + 13, wx + 9, y - h + 33, '#5b3a1e', 1.6);
    P.line(ctx, wx, y - h + 23, wx + 18, y - h + 23, '#5b3a1e', 1.6);
    if (lit) P.circle(ctx, wx + 9, y - h + 23, 13, 'rgba(255,205,110,.35)');
  }
  // icicles
  ctx.fillStyle = 'rgba(210,240,255,.9)';
  for (let i = 0; i < 5; i++) {
    const ix = x + 6 + i * (w - 12) / 4;
    P.poly(ctx, [[ix - 3, y - h + 1], [ix + 3, y - h + 1], [ix, y - h + 12 + (i % 2) * 5]], 'rgba(210,240,255,.9)');
  }
}

function wreath(ctx, x, y) {
  ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.strokeStyle = '#1e6f5c'; ctx.lineWidth = 7; ctx.stroke();
  const rand = P.rng(77);
  for (let i = 0; i < 8; i++) {
    const a = rand() * Math.PI * 2;
    P.circle(ctx, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 2.4, '#d90429');
  }
  P.poly(ctx, [[x, y + 11], [x - 8, y + 17], [x - 2, y + 20]], '#d90429');
  P.poly(ctx, [[x, y + 11], [x + 8, y + 17], [x + 2, y + 20]], '#d90429');
}

export const village = {
  id: 'village',
  title: 'Snowy Village',
  subtitle: 'lamplight, sleds and a snowman with opinions',
  seconds: 240,
  diffs: [
    { x: 300, y: 126, r: 26, label: 'the tower clock jumped an hour' },
    { x: 300, y: 40, r: 20, label: 'the tower flag changed colour' },
    { x: 104, y: 238, r: 28, label: 'the snowman swapped scarves' },
    { x: 196, y: 226, r: 22, label: 'the door wreath disappeared' },
    { x: 483, y: 217, r: 30, label: 'a cottage window went dark' },
    { x: 520, y: 286, r: 26, label: 'the sled turned green' },
    { x: 66, y: 172, r: 24, label: 'the pine lost its star' },
    { x: 400, y: 128, r: 24, label: 'the chimney smoke stopped' },
    { x: 348, y: 292, r: 26, label: 'the village dog trotted off' },
    { x: 150, y: 70, r: 24, label: 'the moon became a crescent' },
  ],
  draw(ctx, v) {
    P.wash(ctx, [[0, '#1b2a52'], [0.55, '#35507e'], [1, '#7fa6c9']], 0, 240);
    P.stars(ctx, 2024, 80, 170);
    P.moon(ctx, 150, 70, 23, v === 1);
    // Aurora ribbons
    for (const [off, color] of [[0, 'rgba(80,255,190,.20)'], [16, 'rgba(140,120,255,.16)']]) {
      ctx.beginPath(); ctx.moveTo(-20, 60 + off);
      ctx.bezierCurveTo(150, 10 + off, 320, 90 + off, 620, 30 + off);
      ctx.lineTo(620, 62 + off);
      ctx.bezierCurveTo(320, 122 + off, 150, 42 + off, -20, 92 + off);
      ctx.closePath(); ctx.fillStyle = color; ctx.fill();
    }
    // Mountains
    P.poly(ctx, [[0, 240], [90, 130], [180, 240]], '#46648c');
    P.poly(ctx, [[62, 162], [90, 130], [118, 162], [102, 154], [90, 166], [78, 154]], '#eef6ff');
    P.poly(ctx, [[400, 240], [510, 118], [600, 196], [600, 240]], '#3d5a80');
    P.poly(ctx, [[478, 150], [510, 118], [542, 150], [524, 142], [510, 156], [496, 142]], '#eef6ff');
    P.poly(ctx, [[170, 240], [250, 158], [330, 240]], '#51749e');
    P.poly(ctx, [[228, 182], [250, 158], [272, 182], [258, 175], [250, 186], [242, 175]], '#eef6ff');
    // Snowfield
    P.wash(ctx, [[0, '#eef6ff'], [1, '#c9dcf2']], 236, P.H);
    const sparkle = P.rng(88);
    for (let i = 0; i < 70; i++) {
      ctx.globalAlpha = 0.35 + sparkle() * 0.65;
      P.circle(ctx, sparkle() * P.W, 242 + sparkle() * 82, 1.4, '#ffffff');
    }
    ctx.globalAlpha = 1;
    P.ellipse(ctx, 120, 316, 130, 16, 'rgba(160,190,225,.45)');
    P.ellipse(ctx, 470, 322, 150, 15, 'rgba(160,190,225,.4)');
    // Clock tower in the middle
    ctx.fillStyle = '#8d6e63'; ctx.fillRect(272, 96, 56, 150);
    ctx.strokeStyle = 'rgba(70,45,35,.5)'; ctx.lineWidth = 2;
    for (let y = 112; y < 240; y += 18) P.line(ctx, 272, y, 328, y, 'rgba(70,45,35,.4)', 2);
    P.poly(ctx, [[262, 98], [338, 98], [300, 52]], '#5e35b1');
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(266, 96); ctx.lineTo(300, 54); ctx.lineTo(334, 96); ctx.stroke();
    P.line(ctx, 300, 52, 300, 34, '#33415c', 3);
    P.poly(ctx, [[300, 34], [322, 40], [300, 47]], v === 0 ? '#d90429' : '#2ec4b6');
    // Clock face (hands jump an hour)
    P.circle(ctx, 300, 84, 0, null);
    ctx.fillStyle = '#33415c'; ctx.fillRect(278, 104, 44, 44);
    P.circle(ctx, 300, 126, 20, '#fff8ea');
    ctx.strokeStyle = '#33415c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(300, 126, 20, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      P.circle(ctx, 300 + Math.cos(a) * 16, 126 + Math.sin(a) * 16, 1.6, '#33415c');
    }
    const hourAngle = ((v === 0 ? 4 : 5) / 12) * Math.PI * 2 - Math.PI / 2;
    P.line(ctx, 300, 126, 300 + Math.cos(hourAngle) * 11, 126 + Math.sin(hourAngle) * 11, '#c92a1d', 3.4);
    P.line(ctx, 300, 126, 300, 112, '#33415c', 2.6);
    P.circle(ctx, 300, 126, 2.6, '#33415c');
    ctx.fillStyle = '#5b3a1e'; P.rr(ctx, 288, 206, 24, 40, 10); ctx.fill();
    P.lamp(ctx, 258, 252, 0.9);
    P.lamp(ctx, 344, 252, 0.9);
    // Cottages
    snowyHouse(ctx, 150, 258, 92, 66, '#ffe8d6', '#c0392b', true);
    if (v === 0) wreath(ctx, 196, 226);
    snowyHouse(ctx, 360, 258, 92, 66, '#e3f2fd', '#35507e', true);
    snowyHouse(ctx, 452, 250, 78, 56, '#fff3d6', '#7d4a9e', v === 0);
    // Chimney with smoke (smoke stops)
    ctx.fillStyle = '#8d6e63'; ctx.fillRect(392, 158, 16, 30);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(390, 154, 20, 7);
    if (v === 0) {
      P.circle(ctx, 404, 142, 9, 'rgba(255,255,255,.85)');
      P.circle(ctx, 414, 126, 12, 'rgba(255,255,255,.7)');
      P.circle(ctx, 428, 108, 15, 'rgba(255,255,255,.5)');
    }
    ctx.fillStyle = '#8d6e63'; ctx.fillRect(176, 158, 15, 28);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(174, 154, 19, 7);
    P.circle(ctx, 188, 142, 8, 'rgba(255,255,255,.8)');
    P.circle(ctx, 198, 128, 11, 'rgba(255,255,255,.6)');
    // Pines (one loses its star)
    P.pine(ctx, 66, 262, 1.15, '#14532d', true);
    if (v === 0) {
      ctx.save(); ctx.translate(66, 262 - 92); ctx.fillStyle = '#ffd23f';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? 13 : 5.5;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); ctx.restore();
      const ornaments = P.rng(99);
      const cols = ['#ff5964', '#ffd23f', '#2ec4b6', '#ff8fab'];
      for (let i = 0; i < 14; i++) {
        P.circle(ctx, 66 + (ornaments() - 0.5) * 44, 196 + ornaments() * 56, 3.2, cols[i % 4]);
      }
    }
    P.pine(ctx, 556, 258, 1, '#14532d', true);
    P.pine(ctx, 24, 252, 0.8, '#1e6f5c', true);
    P.pine(ctx, 338, 262, 0.66, '#1e6f5c', true);
    // Snowman with strong scarf opinions
    P.shadow(ctx, 104, 300, 30);
    P.circle(ctx, 104, 282, 24, '#ffffff');
    P.circle(ctx, 104, 246, 17, '#ffffff');
    P.circle(ctx, 104, 220, 12.5, '#ffffff');
    P.circle(ctx, 99, 217, 1.9, '#263238');
    P.circle(ctx, 109, 217, 1.9, '#263238');
    P.poly(ctx, [[104, 221], [122, 224], [104, 226]], '#fb8500');
    ctx.beginPath(); ctx.arc(104, 224, 6, 0.15 * Math.PI, 0.8 * Math.PI);
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 1.8; ctx.stroke();
    const scarf = v === 0 ? '#d90429' : '#4361ee';
    ctx.strokeStyle = scarf; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(104, 234, 13, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke();
    P.line(ctx, 114, 240, 120, 264, scarf, 8);
    P.line(ctx, 116, 262, 124, 262, '#ffd23f', 3);
    ctx.fillStyle = '#263238'; ctx.fillRect(88, 202, 32, 5);
    ctx.fillRect(94, 184, 20, 19);
    ctx.fillStyle = scarf; ctx.fillRect(94, 198, 20, 5);
    P.line(ctx, 88, 244, 62, 226, '#7a4a21', 4);
    P.line(ctx, 120, 244, 146, 230, '#7a4a21', 4);
    P.circle(ctx, 104, 252, 2.6, '#263238');
    P.circle(ctx, 104, 264, 2.6, '#263238');
    // Villagers and the dog
    P.shadow(ctx, 238, 302, 20);
    P.person(ctx, 238, 302, 0.9, '#d90429', '#f2c49b', '#ffd23f');
    P.shadow(ctx, 452, 300, 20);
    P.person(ctx, 452, 300, 0.86, '#12736b', '#8d5524', '#ff8fab');
    if (v === 0) { P.shadow(ctx, 348, 306, 24); P.dog(ctx, 348, 306, 0.78, '#e0c097'); }
    // Sled (recolours) with presents
    ctx.save(); ctx.translate(520, 300);
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-38, 8); ctx.lineTo(30, 8);
    ctx.quadraticCurveTo(46, 8, 44, -6); ctx.stroke();
    ctx.fillStyle = v === 0 ? '#c92a1d' : '#1d9e75';
    P.rr(ctx, -36, -8, 72, 12, 5); ctx.fill();
    for (const [px, c] of [[-24, '#4361ee'], [-2, '#ffb703'], [18, '#ff8fab']]) {
      ctx.fillStyle = c; ctx.fillRect(px, -30, 20, 22);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.fillRect(px + 8, -30, 4, 22); ctx.fillRect(px, -21, 20, 4);
    }
    ctx.restore();
    // Falling snow, same flakes on both prints
    const flakes = P.rng(1234);
    for (let i = 0; i < 90; i++) {
      ctx.globalAlpha = 0.35 + flakes() * 0.65;
      P.circle(ctx, flakes() * P.W, flakes() * P.H, 1 + flakes() * 2.2, '#ffffff');
    }
    ctx.globalAlpha = 1;
    // Footprints in the snow
    ctx.fillStyle = 'rgba(140,170,210,.55)';
    for (let i = 0; i < 8; i++) {
      P.ellipse(ctx, 180 + i * 22, 314 - (i % 2) * 6, 6, 3, 'rgba(140,170,210,.55)', 0.3);
    }
  },
};
