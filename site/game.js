// Roof-to-roof soup delivery. The level and the goal never change; the four
// switches only add what one skill adds. Physics runs at a fixed 120 steps per second.
const STEP = 1 / 120;
const VIEW_H = 360;
const SPEED = 250;
const JUMP_H = 108;
const START = { x: 60, y: 270 };
const GOAL_X = 2590;
const W = 22;
const H = 38;
const COOL_AFTER = 20;

// Off = what a first draft usually ships with. On = values from the game-feel skill.
const FEEL = {
  off: { apex: 0.6, fall: 1, accel: Infinity, brake: Infinity, coyote: 0, buffer: 0, cut: 1 },
  on: { apex: 0.36, fall: 1.9, accel: 2600, brake: 3200, coyote: 0.1, buffer: 0.12, cut: 0.45 },
};

const roof = (x, y, w) => ({ x, y, w, h: 500 - y, kind: 'house' });
const SOLIDS = [
  roof(-200, 270, 560), roof(440, 240, 200), roof(720, 190, 160), roof(960, 250, 260),
  roof(1320, 200, 120), roof(1520, 150, 90), roof(1730, 235, 240), roof(2060, 180, 140), roof(2290, 240, 700),
  { x: 1085, y: 208, w: 48, h: 42, kind: 'tank' }, { x: 1860, y: 197, w: 44, h: 38, kind: 'tank' },
  { x: 1628, y: 196, w: 70, h: 8, kind: 'awning' },
];
const HOUSES = SOLIDS.filter((s) => s.kind === 'house');

const canvas = document.querySelector('#stage');
const ctx = canvas.getContext('2d');
const el = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const say = (en, id) => (document.documentElement.lang === 'id' ? id : en);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

const on = { feel: false, motion: false, look: false, effects: false };
const input = { left: false, right: false, jump: false };
let mode = 'ready'; // ready, playing, paused, done, empty
let p, soup, time, cam, bits, shake, checkpoint, steamClock;
let view = { w: 800, scale: 1, dpr: 1 };
let last = 0, acc = 0, raf = 0, visible = true;

function reset() {
  p = { ...START, px: START.x, py: START.y, vx: 0, vy: 0, ground: false, air: 9, want: 9, peak: START.y, dir: 1, phase: 0, squash: 0, squashV: 0, lean: 0, bowl: 0, bowlV: 0 };
  soup = 100; time = 0; shake = 0; bits = []; checkpoint = START; steamClock = 0;
  cam = 0; acc = 0;
}

function spill(amount) {
  soup = Math.max(0, soup - amount);
  if (on.effects) burst(p.x, p.y - H + 4, Math.min(12, 3 + amount), 'soup');
  if (soup <= 0) finish('empty');
}

function burst(x, y, count, kind) {
  for (let i = 0; i < count && bits.length < 90; i++) {
    const side = kind === 'dust' ? (i % 2 ? 1 : -1) : Math.random() * 2 - 1;
    bits.push({ x, y, vx: side * (30 + Math.random() * 70), vy: kind === 'dust' ? -Math.random() * 40 : -60 - Math.random() * 90, age: 0, life: 0.3 + Math.random() * 0.25, kind });
  }
}

function overlaps(s) {
  return p.x + W / 2 > s.x && p.x - W / 2 < s.x + s.w && p.y > s.y && p.y - H < s.y + s.h;
}

function step(dt) {
  const f = on.feel ? FEEL.on : FEEL.off;
  const g = (2 * JUMP_H) / (f.apex * f.apex);
  const jumpV = (2 * JUMP_H) / f.apex;
  p.px = p.x; p.py = p.y;
  time += dt; p.air += dt; p.want += dt;

  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (dir) p.dir = dir;
  const target = dir * SPEED;
  const rate = (dir && Math.sign(target) === Math.sign(p.vx || target) ? f.accel : f.brake) * dt;
  p.vx = Math.abs(target - p.vx) <= rate ? target : p.vx + Math.sign(target - p.vx) * rate;

  if (p.want <= f.buffer + STEP && (p.ground || p.air <= f.coyote) && p.vy >= 0) {
    p.vy = -jumpV; p.ground = false; p.air = 9; p.want = 9; p.peak = p.y;
    p.squashV = 5;
  }
  if (!input.jump && p.vy < 0) p.vy += g * (1 / f.cut - 1) * dt;
  p.vy = Math.min(p.vy + g * (p.vy > 0 ? f.fall : 1) * dt, 900);

  p.x += p.vx * dt;
  for (const s of SOLIDS) {
    if (s.kind === 'awning' || !overlaps(s)) continue;
    p.x = p.vx > 0 ? s.x - W / 2 : s.x + s.w + W / 2;
    p.vx = 0;
  }
  p.x = Math.max(p.x, -120);

  const before = p.y;
  p.y += p.vy * dt;
  p.peak = Math.min(p.peak, p.y);
  const wasGround = p.ground;
  p.ground = false;
  for (const s of SOLIDS) {
    if (!overlaps(s) || p.vy < 0 && s.kind === 'awning') continue;
    if (p.vy >= 0 && before <= s.y + 0.01) {
      p.y = s.y; p.vy = 0; p.ground = true; p.air = 0;
      if (s.kind === 'house') checkpoint = { x: Math.max(s.x + 30, START.x), y: s.y };
      if (!wasGround) land(s.y - p.peak);
      p.peak = p.y;
    } else if (p.vy < 0) { p.y = s.y + s.h + H; p.vy = 0; }
  }
  if (p.y > 470) {
    Object.assign(p, { x: checkpoint.x, y: checkpoint.y - 1, px: checkpoint.x, py: checkpoint.y - 1, vx: 0, vy: 0, peak: checkpoint.y, want: 9 });
    spill(20);
  }
  if (p.x >= GOAL_X && p.ground && mode === 'playing') finish('done');
  animate(dt);
}

function land(drop) {
  p.squashV = -Math.min(drop, 160) * 0.07;
  if (drop > 12 && on.effects) burst(p.x, p.y, 6, 'dust');
  if (drop > 70) {
    spill((drop - 70) * 0.18);
    if (on.effects && !calm.matches) shake = Math.min(1, drop / 180);
  }
}

// Presentation only: nothing here feeds back into the simulation.
function animate(dt) {
  p.phase += Math.abs(p.vx) * dt / 26;
  p.lean = damp(p.lean, p.vx / SPEED * 0.16, 12, dt);
  p.squashV += (-220 * p.squash - 18 * p.squashV) * dt;
  p.squash = clamp(p.squash + p.squashV * dt, -0.35, 0.35);
  p.bowlV += (-140 * (p.bowl + p.vx / SPEED * 0.14) - 9 * p.bowlV) * dt;
  p.bowl += p.bowlV * dt;
  shake = Math.max(0, shake - dt * 3);
  steamClock += dt;
  if (on.effects && steamClock > 0.09 && soup > 0) {
    steamClock = 0;
    if (bits.length < 90) bits.push({ x: p.x + p.dir * 14, y: p.y - 34, vx: -p.vx * 0.15, vy: -26, age: 0, life: 0.9, kind: 'steam' });
  }
  for (const b of bits) {
    b.age += dt; b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.kind === 'soup') b.vy += 500 * dt;
  }
  bits = bits.filter((b) => b.age < b.life);
}

function finish(result) {
  mode = result;
  Object.assign(input, { left: false, right: false, jump: false });
  const left = Math.round(soup);
  const s = time.toFixed(1);
  if (result === 'done') {
    const cold = time > COOL_AFTER;
    message(cold ? say('Delivered, but cold.', 'Sampai, tapi dingin.') : say('Delivered.', 'Sampai.'),
      say(`${left}% of the soup left after ${s} seconds.`, `Kuahnya sisa ${left}% dalam ${s} detik.`), say('Again', 'Lagi'));
  } else message(say('The bowl is empty.', 'Mangkuknya kosong.'), say('Falling, or landing from anything higher than a small hop, spills soup.', 'Jatuh atau mendarat dari tempat tinggi bikin kuah tumpah.'), say('Again', 'Lagi'));
}

function message(title, text, button) {
  el('msg-title').textContent = title;
  el('msg-text').textContent = text;
  el('play').textContent = button;
  el('msg').hidden = false;
}

// ---- drawing ----
const GREY = { sky: '#d9dad6', far: '#c6c7c3', wall: '#9b9d99', line: '#8a8c88', tank: '#868884', body: '#4a4c4e', bowl: '#e8501f' };
const FULL = { wall: ['#8e3f31', '#5f6f52', '#a5663a', '#6d3a45'], top: '#3a2320', window: '#f7d98b', shutter: '#29595e', tank: '#d86f33', body: '#20242c', shirt: '#fbf6e6', skin: '#9a5b3a', bowl: '#c8321f' };

function rect(x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }

function drawSky(w) {
  if (!on.look) { rect(0, 0, w, VIEW_H, GREY.sky); return; }
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#f3e3ad'); g.addColorStop(1, '#eda873');
  rect(0, 0, w, VIEW_H, g);
  ctx.fillStyle = '#fdf5d6';
  ctx.beginPath(); ctx.arc(w * 0.72 - cam * 0.02, 96, 30, 0, 7); ctx.fill();
}

function drawFar(w) {
  const shift = cam * 0.35;
  for (let i = Math.floor(shift / 90) - 1; i * 90 - shift < w; i++) {
    const h = 90 + ((i * 53) % 70 + 70) % 70;
    rect(i * 90 - shift, VIEW_H - h, 78, h, on.look ? '#dd9468' : GREY.far);
  }
}

function drawSolid(s, i) {
  if (s.x + s.w < cam || s.x > cam + view.w) return;
  if (s.kind === 'tank') {
    rect(s.x, s.y, s.w, s.h, on.look ? FULL.tank : GREY.tank);
    if (on.look) { rect(s.x - 3, s.y, s.w + 6, 6, FULL.top); rect(s.x, s.y + 20, s.w, 3, '#b4531f'); }
    return;
  }
  if (s.kind === 'awning') {
    for (let k = 0; k < 7; k++) rect(s.x + k * 10, s.y, 10, on.look ? 12 : 8, on.look ? (k % 2 ? '#fbf6e6' : '#29595e') : GREY.tank);
    return;
  }
  rect(s.x, s.y, s.w, s.h, on.look ? FULL.wall[i % 4] : GREY.wall);
  if (!on.look) {
    ctx.strokeStyle = GREY.line; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = Math.ceil(s.x / 40) * 40; x < s.x + s.w; x += 40) { ctx.moveTo(x, s.y); ctx.lineTo(x, VIEW_H); }
    for (let y = Math.ceil(s.y / 40) * 40; y < VIEW_H; y += 40) { ctx.moveTo(s.x, y); ctx.lineTo(s.x + s.w, y); }
    ctx.stroke();
    return;
  }
  rect(s.x - 5, s.y, s.w + 10, 9, FULL.top);
  for (let x = s.x + 18, k = 0; x + 26 < s.x + s.w; x += 48, k++) {
    for (let y = s.y + 28, r = 0; y < VIEW_H; y += 52, r++) {
      const lit = (k * 7 + r * 5 + i * 3) % 4 === 0;
      rect(x, y, 24, 30, lit ? FULL.window : '#2b1d20');
      if ((k + r + i) % 3 === 0) { rect(x - 9, y, 8, 30, FULL.shutter); rect(x + 25, y, 8, 30, FULL.shutter); }
    }
  }
}

function drawCustomer() {
  const x = GOAL_X + 60, y = 240;
  if (!on.look) { rect(x - 11, y - 40, 22, 40, GREY.body); rect(x - 34, y - 22, 14, 22, GREY.tank); return; }
  rect(x - 40, y - 20, 26, 4, FULL.top); rect(x - 29, y - 16, 4, 16, FULL.top);
  rect(x - 10, y - 26, 20, 26, '#29595e'); rect(x - 8, y - 40, 16, 14, FULL.skin); rect(x - 9, y - 43, 18, 6, FULL.body);
}

function drawPlayer(x, y) {
  ctx.save(); ctx.translate(x, y);
  const c = on.look ? FULL : { body: GREY.body, shirt: GREY.body, skin: GREY.body, bowl: GREY.bowl };
  if (!on.motion) {
    rect(-W / 2, -H, W, H, c.body);
    if (on.look) { rect(-W / 2, -26, W, 13, c.shirt); rect(-W / 2 + 3, -H, W - 6, 12, c.skin); }
    rect(p.dir > 0 ? 8 : -22, -31, 14, 8, c.bowl);
    ctx.restore(); return;
  }
  const moving = Math.abs(p.vx) > 20 && p.ground;
  const bob = moving ? Math.abs(Math.sin(p.phase)) * 2 : 0;
  ctx.scale(1 - p.squash * 0.6, 1 + p.squash);
  ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = c.body;
  for (const side of [0, Math.PI]) {
    const swing = p.ground ? (moving ? Math.sin(p.phase + side) : 0) : (side ? -0.5 : 0.7);
    const lift = moving ? Math.max(0, Math.cos(p.phase + side)) * 6 : p.ground ? 0 : 5;
    ctx.beginPath(); ctx.moveTo(0, -15 - bob);
    ctx.quadraticCurveTo(swing * 5 + p.dir * 4, -8 - lift, swing * 10 + (moving ? 0 : side ? -4 : 4), -3 - lift);
    ctx.stroke();
  }
  ctx.translate(0, -14 - bob); ctx.rotate(p.lean);
  rect(-8, -15, 16, 17, c.shirt); rect(-7, -27, 14, 12, c.skin); rect(-8, -29, 16, 5, c.body);
  ctx.lineWidth = 4; ctx.strokeStyle = on.look ? c.skin : c.body;
  ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(p.dir * 14, -13); ctx.stroke();
  ctx.translate(p.dir * 17, -14); ctx.rotate(p.bowl - p.lean);
  ctx.fillStyle = c.bowl; ctx.beginPath(); ctx.arc(0, -3, 9, 0, Math.PI); ctx.fill();
  if (on.look) rect(-8, -5, 16, 2, '#f7d98b');
  ctx.restore();
}

function drawBits() {
  for (const b of bits) {
    const t = b.age / b.life;
    ctx.globalAlpha = (1 - t) * (b.kind === 'steam' ? 0.55 : 0.9);
    ctx.fillStyle = b.kind === 'soup' ? '#e8501f' : b.kind === 'dust' ? (on.look ? '#f3e3ad' : '#f2f2ee') : '#ffffff';
    const r = b.kind === 'steam' ? 3 + t * 7 : 3.4 * (1 - t);
    ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function draw(alpha) {
  const k = view.scale * view.dpr;
  const x = p.px + (p.x - p.px) * alpha;
  const y = p.py + (p.y - p.py) * alpha;
  ctx.setTransform(k, 0, 0, k, 0, 0);
  drawSky(view.w); drawFar(view.w);
  const s = shake * shake * 5;
  const t = performance.now() / 1000;
  ctx.translate(-cam + Math.sin(t * 71) * s, Math.sin(t * 93) * s);
  SOLIDS.forEach(drawSolid);
  drawCustomer(); drawPlayer(x, y); drawBits();
}

function hud() {
  el('soup').textContent = `${Math.round(soup)}%`;
  el('time').textContent = time.toFixed(1);
}

function follow(dt) {
  const ahead = on.feel ? p.dir * view.w * 0.1 : 0;
  const target = clamp(p.x - view.w * 0.42 + ahead, 0, Math.max(0, 2760 - view.w));
  cam = on.feel ? damp(cam, target, 7, dt) : target;
}

function frame(now) {
  raf = 0;
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  if (mode === 'playing') {
    acc += dt;
    while (acc >= STEP && mode === 'playing') { step(STEP); acc -= STEP; }
  }
  follow(dt); draw(mode === 'playing' ? acc / STEP : 1); hud();
  if (mode === 'playing' && visible) queue();
}
function queue() { if (!raf) raf = requestAnimationFrame(frame); }
function wake() { last = performance.now(); queue(); }

function pause() {
  if (mode !== 'playing') return;
  mode = 'paused';
  Object.assign(input, { left: false, right: false, jump: false });
  message(say('Paused', 'Jeda'), say('The soup is not getting any colder.', 'Kuahnya nggak tambah dingin.'), say('Continue', 'Lanjut'));
}

function start() {
  if (mode !== 'paused') reset();
  mode = 'playing';
  el('msg').hidden = true;
  canvas.focus({ preventScroll: true });
  wake();
}

function resize() {
  const box = canvas.getBoundingClientRect();
  if (!box.width) return;
  view.dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(box.width * view.dpr);
  canvas.height = Math.round(box.height * view.dpr);
  view.scale = box.height / VIEW_H;
  view.w = box.width / view.scale;
  wake();
}

const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'jump', KeyW: 'jump', Space: 'jump' };
function press(name, down) {
  if (name === 'jump' && down && !input.jump) p.want = 0;
  input[name] = down;
}
canvas.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') { pause(); return; }
  const name = KEYS[e.code];
  if (!name || mode !== 'playing') return;
  e.preventDefault();
  if (!e.repeat) press(name, true);
});
canvas.addEventListener('keyup', (e) => { if (KEYS[e.code]) press(KEYS[e.code], false); });
canvas.addEventListener('blur', () => setTimeout(() => {
  // Switches and touch buttons may take focus without pausing the run.
  if (!el('demo').contains(document.activeElement)) pause();
}));
window.addEventListener('blur', pause);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

for (const b of document.querySelectorAll('[data-touch]')) {
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); if (mode === 'playing') press(b.dataset.touch, true); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(type, () => press(b.dataset.touch, false));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
}
for (const box of document.querySelectorAll('[data-layer]')) {
  on[box.dataset.layer] = box.checked;
  box.addEventListener('change', () => {
    on[box.dataset.layer] = box.checked;
    if (!on.effects) { bits = []; shake = 0; }
    if (mode === 'playing') canvas.focus({ preventScroll: true });
    wake();
  });
}
el('play').addEventListener('click', start);
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) pause(); else wake(); }).observe(canvas);
document.addEventListener('langchange', () => {
  if (mode === 'ready') message(say('Carry the soup across the roofs.', 'Antar kuahnya lewat atap.'), say('Big drops spill it. Waiting lets it go cold.', 'Turun terlalu tinggi bikin tumpah. Kelamaan bikin dingin.'), say('Play', 'Main'));
  else if (mode !== 'playing') { const m = mode; if (m === 'paused') { mode = 'playing'; pause(); } else finish(m); }
});

reset();
resize();
