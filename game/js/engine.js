// The Two Postcards — game engine.
// Rules: ring the ten differences on either print. A find scores and
// builds a streak; a miss costs five seconds. Three hints, a Zen mode
// with no clock, a mirrored lens that follows on both postcards at
// once, and a keyboard lens for players who prefer keys.
import { W, H } from './primitives.js';
import * as Snd from './audio.js';

const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export class PostcardGame {
  constructor(scenes) {
    this.scenes = scenes;
    this.canvasA = $('canvasA');
    this.canvasB = $('canvasB');
    this.ctxA = this.canvasA.getContext('2d');
    this.ctxB = this.canvasB.getContext('2d');
    this.sceneIndex = 0;
    this.found = new Set();
    this.foundOrder = [];
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.misses = 0;
    this.hintsLeft = 3;
    this.hintIndex = -1;
    this.zen = false;
    this.paused = false;
    this.over = false;
    this.secondsLeft = scenes[0].seconds;
    this.lens = { x: W / 2, y: H / 2, card: 0, visible: false, keyboard: false };
    this.marks = [];        // transient miss X / pulse rings
    this.confetti = [];
    this.completed = new Set(JSON.parse(localStorage.getItem('two-postcards-done') || '[]'));
    this.best = Number(localStorage.getItem('two-postcards-best') || 0);
    this.lastTickSecond = -1;
    this.bindInput();
    this.buildTabs();
    this.startScene(0);
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
    setInterval(() => this.tickClock(), 250);
  }

  get scene() { return this.scenes[this.sceneIndex]; }
  get remaining() { return this.scene.diffs.length - this.found.size; }

  buildTabs() {
    const nav = $('sceneTabs');
    nav.innerHTML = '';
    this.scenes.forEach((scene, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = `${i + 1} · ${scene.title}${this.completed.has(scene.id) ? ' <span class="done">✓</span>' : ''}`;
      btn.classList.toggle('active', i === this.sceneIndex);
      btn.addEventListener('click', () => this.startScene(i));
      nav.appendChild(btn);
    });
  }

  startScene(index, preset = {}) {
    this.sceneIndex = ((index % this.scenes.length) + this.scenes.length) % this.scenes.length;
    this.found = new Set(preset.found || []);
    this.foundOrder = [...this.found];
    this.streak = preset.streak || 0;
    this.misses = 0;
    this.hintsLeft = preset.hints ?? 3;
    this.hintIndex = preset.hint ?? -1;
    this.paused = false;
    this.over = false;
    this.secondsLeft = preset.seconds ?? this.scene.seconds;
    if (preset.zen) this.zen = true;
    if (preset.score) this.score = preset.score;
    if (preset.lens) this.lens = { ...this.lens, ...preset.lens, visible: true };
    this.marks = [];
    this.confetti = [];
    $('nameA').textContent = `${this.scene.title} — ${this.scene.subtitle}`;
    $('nameB').textContent = `${this.scene.title} — ${this.scene.subtitle}`;
    $('overlay').hidden = true;
    $('pauseBtn').textContent = 'Pause';
    $('pauseBtn').classList.remove('on');
    this.buildTabs();
    this.syncHud();
    this.draw();
  }

  /** Apply a shared-link / screenshot state without playing it. */
  applyPreset(preset) {
    this.startScene(preset.scene ?? 0, preset);
  }

  syncHud() {
    $('score').textContent = this.score;
    $('streak').textContent = `×${this.streak}`;
    $('hints').textContent = this.hintsLeft;
    $('remainCount').textContent = this.remaining;
    $('remainLabel').textContent = this.remaining === 1
      ? 'difference still hiding' : 'differences still hiding';
    const clock = $('clock');
    if (this.zen) {
      clock.textContent = '∞';
      clock.classList.remove('low');
    } else {
      const s = Math.max(0, Math.ceil(this.secondsLeft));
      clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      clock.classList.toggle('low', s <= 30 && !this.over);
    }
    $('zenBtn').classList.toggle('on', this.zen);
    $('muteBtn').textContent = Snd.isMuted() ? 'Sound off' : 'Sound on';
    const pips = $('pips');
    pips.innerHTML = '';
    this.scene.diffs.forEach((_, i) => {
      const pip = document.createElement('span');
      if (this.found.has(i)) pip.className = 'found';
      pips.appendChild(pip);
    });
    const strip = $('foundStrip');
    if (this.foundOrder.length === 0) {
      strip.innerHTML = '<span class="foundEmpty">Ring a difference on either postcard to start the story…</span>';
    } else {
      strip.innerHTML = this.foundOrder
        .map((i) => `<b>✓</b> ${this.scene.diffs[i].label}`)
        .join(' &nbsp;·&nbsp; ');
    }
  }

  tickClock() {
    if (this.over || this.paused || this.zen) return;
    this.secondsLeft -= 0.25;
    const whole = Math.ceil(this.secondsLeft);
    if (whole <= 10 && whole > 0 && whole !== this.lastTickSecond) {
      this.lastTickSecond = whole;
      Snd.playTick();
    }
    if (this.secondsLeft <= 0) {
      this.secondsLeft = 0;
      this.finish(false);
    }
    this.syncHud();
  }

  ringAt(x, y) {
    if (this.over || this.paused) return;
    const hit = this.scene.diffs.findIndex((d, i) =>
      !this.found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r + 8);
    if (hit >= 0) {
      this.found.add(hit);
      this.foundOrder.push(hit);
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const gained = 100 + (this.streak - 1) * 25;
      this.score += gained;
      if (this.hintIndex === hit) this.hintIndex = -1;
      if (!reducedMotion) {
        this.marks.push({ kind: 'pulse', x: this.scene.diffs[hit].x, y: this.scene.diffs[hit].y, t: 0 });
      }
      Snd.playFound(this.streak);
      if (this.remaining === 0) this.finish(true);
    } else {
      this.misses += 1;
      this.streak = 0;
      if (!this.zen) this.secondsLeft = Math.max(0, this.secondsLeft - 5);
      this.marks.push({ kind: 'miss', x, y, t: 0 });
      Snd.playMiss();
      if (!this.zen && this.secondsLeft <= 0) this.finish(false);
    }
    this.syncHud();
    this.draw();
  }

  useHint() {
    if (this.over || this.paused || this.hintsLeft <= 0) return;
    const unfound = this.scene.diffs.map((_, i) => i).filter((i) => !this.found.has(i));
    if (!unfound.length) return;
    this.hintsLeft -= 1;
    this.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
    this.score = Math.max(0, this.score - 40);
    Snd.playHint();
    this.syncHud();
    this.draw();
  }

  finish(won) {
    this.over = true;
    let bonus = 0;
    if (won) {
      if (!this.zen) bonus = Math.ceil(this.secondsLeft) * 5;
      this.score += bonus;
      this.completed.add(this.scene.id);
      localStorage.setItem('two-postcards-done', JSON.stringify([...this.completed]));
      if (this.score > this.best) {
        this.best = this.score;
        localStorage.setItem('two-postcards-best', String(this.best));
      }
      Snd.playWin();
      if (!reducedMotion) this.spawnConfetti();
    } else {
      Snd.playLose();
    }
    const accuracy = this.found.size + this.misses === 0 ? 100
      : Math.round((this.found.size / (this.found.size + this.misses)) * 100);
    $('overlayTitle').textContent = won ? 'Postcard complete!' : 'The post has left…';
    $('overlayText').textContent = won
      ? `All ten differences ringed on “${this.scene.title}”. ` +
        `${bonus ? `Time bonus +${bonus}. ` : ''}Score ${this.score} · best streak ×${this.bestStreak} · accuracy ${accuracy}%` +
        `${this.best ? ` · best score ${this.best}` : ''}.`
      : `${this.remaining} difference${this.remaining === 1 ? '' : 's'} still hiding on “${this.scene.title}”. ` +
        `Score ${this.score} · accuracy ${accuracy}%. Zen mode (Z) removes the clock entirely.`;
    const next = this.scenes[(this.sceneIndex + 1) % this.scenes.length];
    $('overlayPrimary').textContent = won ? `Next: ${next.title}` : 'Try again';
    $('overlay').hidden = false;
    this.buildTabs();
    this.syncHud();
    this.draw();
  }

  spawnConfetti() {
    const colors = ['#e4572e', '#ffd23f', '#2ec4b6', '#ff8fab', '#4361ee'];
    for (let i = 0; i < 130; i++) {
      this.confetti.push({
        x: Math.random() * W, y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 60, vy: 90 + Math.random() * 130,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 7,
        color: colors[i % colors.length], t: 0,
      });
    }
  }

  toggleZen() {
    this.zen = !this.zen;
    this.syncHud();
  }

  togglePause() {
    if (this.over) return;
    this.paused = !this.paused;
    $('pauseBtn').textContent = this.paused ? 'Resume' : 'Pause';
    $('pauseBtn').classList.toggle('on', this.paused);
    this.draw();
  }

  bindInput() {
    const toScene = (canvas, event) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) / rect.width) * W,
        y: ((event.clientY - rect.top) / rect.height) * H,
      };
    };
    [this.canvasA, this.canvasB].forEach((canvas, card) => {
      canvas.addEventListener('pointermove', (event) => {
        const p = toScene(canvas, event);
        this.lens = { x: p.x, y: p.y, card, visible: true, keyboard: false };
        this.draw();
      });
      canvas.addEventListener('pointerleave', () => {
        if (!this.lens.keyboard) { this.lens.visible = false; this.draw(); }
      });
      canvas.addEventListener('pointerdown', (event) => {
        const p = toScene(canvas, event);
        this.lens = { x: p.x, y: p.y, card, visible: true, keyboard: false };
        this.ringAt(p.x, p.y);
      });
    });
    $('hintBtn').addEventListener('click', () => this.useHint());
    $('zenBtn').addEventListener('click', () => this.toggleZen());
    $('pauseBtn').addEventListener('click', () => this.togglePause());
    $('restartBtn').addEventListener('click', () => this.startScene(this.sceneIndex));
    $('muteBtn').addEventListener('click', () => {
      Snd.setMuted(!Snd.isMuted());
      this.syncHud();
    });
    $('overlayPrimary').addEventListener('click', () => {
      const won = this.remaining === 0;
      this.startScene(won ? this.sceneIndex + 1 : this.sceneIndex);
    });
    $('overlaySecondary').addEventListener('click', () => this.startScene(this.sceneIndex));
    window.addEventListener('keydown', (event) => this.onKey(event));
  }

  onKey(event) {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 26 : 11;
    const arrows = { arrowleft: [-step, 0], arrowright: [step, 0], arrowup: [0, -step], arrowdown: [0, step] };
    if (arrows[key]) {
      event.preventDefault();
      this.lens.visible = true;
      this.lens.keyboard = true;
      this.lens.x = Math.min(W - 6, Math.max(6, this.lens.x + arrows[key][0]));
      this.lens.y = Math.min(H - 6, Math.max(6, this.lens.y + arrows[key][1]));
      this.draw();
    } else if (key === 'enter' || key === ' ') {
      if (document.activeElement?.tagName !== 'BUTTON') {
        event.preventDefault();
        this.ringAt(this.lens.x, this.lens.y);
      }
    } else if (key === 'tab') {
      event.preventDefault();
      this.lens.card = 1 - this.lens.card;
      this.lens.visible = true;
      this.lens.keyboard = true;
      this.draw();
    } else if (key >= '1' && key <= String(this.scenes.length)) {
      this.startScene(Number(key) - 1);
    } else if (key === 'h') this.useHint();
    else if (key === 'z') this.toggleZen();
    else if (key === 'p') this.togglePause();
    else if (key === 'r') this.startScene(this.sceneIndex);
    else if (key === 'm') { Snd.setMuted(!Snd.isMuted()); this.syncHud(); }
  }

  loop(now) {
    const dt = Math.min(0.05, (now - (this.lastFrame || now)) / 1000);
    this.lastFrame = now;
    let dirty = false;
    this.marks = this.marks.filter((m) => (m.t += dt) < 0.85);
    if (this.marks.length) dirty = true;
    if (this.confetti.length) {
      dirty = true;
      for (const c of this.confetti) {
        c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
      }
      this.confetti = this.confetti.filter((c) => c.y < H + 30);
    }
    if (dirty) this.draw();
    requestAnimationFrame(this.loop);
  }

  draw() {
    this.drawCard(this.ctxA, 0);
    this.drawCard(this.ctxB, 1);
  }

  drawCard(ctx, variant) {
    ctx.save();
    ctx.scale(2, 2); // canvas backing store is 1200x660, scene is 600x330
    this.scene.draw(ctx, variant);
    // Found markers: green ring + check badge on both prints
    for (const i of this.found) {
      const d = this.scene.diffs[i];
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 6; ctx.stroke();
      ctx.strokeStyle = '#12b76a'; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(d.x + d.r * 0.72, d.y - d.r * 0.72, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#12b76a'; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(d.x + d.r * 0.72 - 4.5, d.y - d.r * 0.72);
      ctx.lineTo(d.x + d.r * 0.72 - 1.2, d.y - d.r * 0.72 + 3.6);
      ctx.lineTo(d.x + d.r * 0.72 + 4.8, d.y - d.r * 0.72 - 3.8);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.stroke();
    }
    // Hint: gold double ring
    if (this.hintIndex >= 0 && !this.found.has(this.hintIndex)) {
      const d = this.scene.diffs[this.hintIndex];
      for (const [r, w] of [[d.r + 7, 3], [d.r + 14, 2]]) {
        ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = '#f5b301'; ctx.lineWidth = w;
        ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
      }
    }
    // Transient marks
    for (const m of this.marks) {
      const k = m.t / 0.85;
      if (m.kind === 'miss') {
        ctx.globalAlpha = 1 - k;
        ctx.strokeStyle = '#d90429'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x - 11, m.y - 11); ctx.lineTo(m.x + 11, m.y + 11);
        ctx.moveTo(m.x + 11, m.y - 11); ctx.lineTo(m.x - 11, m.y + 11);
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else {
        ctx.globalAlpha = (1 - k) * 0.9;
        ctx.beginPath(); ctx.arc(m.x, m.y, 14 + k * 46, 0, Math.PI * 2);
        ctx.strokeStyle = '#12b76a'; ctx.lineWidth = 4 * (1 - k) + 1; ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    // Mirrored lens: solid on the active card, dashed echo on its twin
    if (this.lens.visible && !this.over) {
      const active = this.lens.card === variant;
      ctx.beginPath(); ctx.arc(this.lens.x, this.lens.y, 21, 0, Math.PI * 2);
      ctx.strokeStyle = active ? '#e4572e' : 'rgba(228,87,46,.65)';
      ctx.lineWidth = active ? 3 : 2.2;
      if (!active) ctx.setLineDash([6, 5]);
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = active ? '#e4572e' : 'rgba(228,87,46,.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(this.lens.x - 28, this.lens.y); ctx.lineTo(this.lens.x - 12, this.lens.y);
      ctx.moveTo(this.lens.x + 12, this.lens.y); ctx.lineTo(this.lens.x + 28, this.lens.y);
      ctx.moveTo(this.lens.x, this.lens.y - 28); ctx.lineTo(this.lens.x, this.lens.y - 12);
      ctx.moveTo(this.lens.x, this.lens.y + 12); ctx.lineTo(this.lens.x, this.lens.y + 28);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(this.lens.x, this.lens.y, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = '#e4572e'; ctx.fill();
    }
    if (this.paused) {
      ctx.fillStyle = 'rgba(27,20,40,.55)';
      ctx.fillRect(0, 0, W, H);
      ctx.font = 'bold 34px Georgia, serif';
      ctx.textAlign = 'center'; ctx.fillStyle = '#fff8ea';
      ctx.fillText('Paused — the post waits', W / 2, H / 2);
    }
    for (const c of this.confetti) {
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
      ctx.fillStyle = c.color; ctx.fillRect(-4, -2.5, 8, 5);
      ctx.restore();
    }
    ctx.restore();
  }
}
