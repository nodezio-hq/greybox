// The page is the level. Each roof is one skill; landing on it paints the roof and
// switches on what that skill teaches. Physics runs at a fixed 120 steps per second.
const STEP = 1 / 120;
const VIEW_H = 400;
const SPEED = 250;
const JUMP_H = 108;
const W = 22;
const H = 38;
const MAX_BITS = 90;

const INK = '#1b1b1d', BOARD = '#a7a8a3', PENCIL = '#5b5d5b', WHITE = '#fbfaf4';
const PAPER = '#c9cac5', SKY = '#8ccbe3', RAY = '#a3d6e9';
const RED = '#c92a1e', YELLOW = '#f6b619', BLUE = '#1d6fa5', GREEN = '#1f7a4d', SKIN = '#9a5b3a';
const PAINT = [[RED, YELLOW], [BLUE, WHITE], [YELLOW, RED], [GREEN, WHITE]];

// Off = the usual first draft. On = values from the game-feel skill.
const FEEL = {
  off: { apex: 0.6, fall: 1, accel: Infinity, brake: Infinity, coyote: 0, buffer: 0, cut: 1 },
  on: { apex: 0.36, fall: 1.9, accel: 2600, brake: 3200, coyote: 0.1, buffer: 0.12, cut: 0.45 },
};

const START = { x: 80, y: 290 };
// name, gap before it, width, roof height
const PLAN = [
  ['build-game', 80, 330, 270], ['game-feel', 85, 310, 235], ['character-motion', 90, 380, 280],
  ['touch-interactions', 80, 400, 240], ['procedural-world', 100, 380, 275], ['visual-vocabulary', 85, 400, 225],
  ['effect-stack', 95, 320, 265], ['build-3d-scene', 90, 520, 270], ['name-that-effect', 90, 400, 215],
  ['make-it-smooth', 100, 370, 250], ['audit-game', 90, 320, 280], ['fresh-eyes', 95, 560, 245],
];
const ROOFS = [];
let edge = 260;
for (const [name, gap, w, y] of PLAN) { ROOFS.push({ name, x: edge + gap, y, w, h: 600 - y, kind: 'roof', paint: 0, from: 0 }); edge += gap + w; }
const WORLD_W = edge;
const SOLIDS = [
  { x: -300, y: START.y, w: 560, h: 300, kind: 'base' }, ...ROOFS,
  { x: ROOFS[3].x + 210, y: ROOFS[3].y - 40, w: 46, h: 40, kind: 'crate' },
  { x: ROOFS[6].x + 190, y: ROOFS[6].y - 44, w: 46, h: 44, kind: 'crate' },
  { x: ROOFS[8].x + ROOFS[8].w + 8, y: 238, w: 56, h: 8, kind: 'awning' },
];

const canvas = document.querySelector('#stage');
const ctx = canvas.getContext('2d');
const el = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const say = (en, id) => (document.documentElement.lang === 'id' ? id : en);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

const input = { left: false, right: false, jump: false };
let mode = 'ready'; // ready, playing, paused, done
let reached = -1; // index of the furthest roof landed on
let here = -1; // roof the panel is describing
let p, soup, falls, cam, bits, shake, checkpoint, steamClock;
let shapes = 0, allShapes = 0;
let view = { w: 900, k: 1 };
let last = 0, acc = 0, raf = 0, visible = true;
const has = (name) => ROOFS.findIndex((r) => r.name === name) <= reached;

function reset() {
  p = { ...START, px: START.x, py: START.y, vx: 0, vy: 0, ground: false, air: 9, want: 9, peak: START.y, dir: 1, phase: 0, squash: 0, squashV: 0, lean: 0, bowl: 0, bowlV: 0 };
  soup = 100; falls = 0; shake = 0; bits = []; checkpoint = START; steamClock = 0; cam = 0; acc = 0;
  reached = -1; here = -1; allShapes = 0;
  for (const r of ROOFS) r.paint = 0;
  document.documentElement.classList.remove('painted');
  document.querySelectorAll('.row.done').forEach((row) => row.classList.remove('done'));
}

function arrive(i, x) {
  if (i > reached) reached = i;
  if (!ROOFS[i].paint) { ROOFS[i].from = x; ROOFS[i].paint = calm.matches ? 1 : 0.02; }
  claimTouch();
  if (i !== here) { here = i; describe(i); }
}

function describe(i) {
  for (let k = 0; k <= reached; k++) el(`s-${ROOFS[k].name}`).classList.add('done');
  if (has('visual-vocabulary')) document.documentElement.classList.add('painted');
  const row = el(`s-${ROOFS[i].name}`);
  el('now-name').textContent = ROOFS[i].name;
  el('now-here').innerHTML = row.querySelector('.here').innerHTML;
  el('now-what').innerHTML = row.querySelector('.what').innerHTML;
  el('prev').disabled = i <= 0;
  el('next').disabled = i >= ROOFS.length - 1;
}

function spill(amount) {
  if (!has('build-game')) return;
  soup = Math.max(0, soup - amount);
  if (has('effect-stack')) burst(p.x, p.y - H + 4, Math.min(12, 3 + amount), 'soup');
}

function burst(x, y, count, kind) {
  for (let i = 0; i < count && bits.length < MAX_BITS; i++) {
    const side = kind === 'dust' ? (i % 2 ? 1 : -1) : Math.random() * 2 - 1;
    bits.push({ x, y, vx: side * (30 + Math.random() * 70), vy: kind === 'dust' ? -Math.random() * 40 : -60 - Math.random() * 90, age: 0, life: 0.3 + Math.random() * 0.25, kind });
  }
}

function overlaps(s) {
  return p.x + W / 2 > s.x && p.x - W / 2 < s.x + s.w && p.y > s.y && p.y - H < s.y + s.h;
}

function step(dt) {
  const f = has('game-feel') ? FEEL.on : FEEL.off;
  const g = (2 * JUMP_H) / (f.apex * f.apex);
  p.px = p.x; p.py = p.y;
  p.air += dt; p.want += dt;

  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (dir) p.dir = dir;
  const target = dir * SPEED;
  const speeding = dir && Math.sign(target) === Math.sign(p.vx || target);
  const rate = (speeding ? f.accel : f.brake) * dt;
  p.vx = Math.abs(target - p.vx) <= rate ? target : p.vx + Math.sign(target - p.vx) * rate;

  if (p.want <= f.buffer + STEP && (p.ground || p.air <= f.coyote) && p.vy >= 0) {
    p.vy = (-2 * JUMP_H) / f.apex; p.ground = false; p.air = 9; p.want = 9; p.peak = p.y; p.squashV = 5;
  }
  if (!input.jump && p.vy < 0) p.vy += g * (1 / f.cut - 1) * dt;
  p.vy = Math.min(p.vy + g * (p.vy > 0 ? f.fall : 1) * dt, 900);

  p.x = Math.max(p.x + p.vx * dt, -40);
  for (const s of SOLIDS) {
    if (s.kind === 'awning' || !overlaps(s)) continue;
    p.x = p.vx > 0 ? s.x - W / 2 : s.x + s.w + W / 2;
    p.vx = 0;
  }
  p.x = Math.min(p.x, WORLD_W - 20);

  const before = p.y;
  p.y += p.vy * dt;
  p.peak = Math.min(p.peak, p.y);
  const wasGround = p.ground;
  p.ground = false;
  for (const s of SOLIDS) {
    if (!overlaps(s) || (p.vy < 0 && s.kind === 'awning')) continue;
    if (p.vy >= 0 && before <= s.y + 0.01) {
      p.y = s.y; p.vy = 0; p.ground = true; p.air = 0;
      if (!wasGround) land(s.y - p.peak);
      p.peak = p.y;
      if (s.kind === 'roof') { checkpoint = { x: s.x + 30, y: s.y }; arrive(ROOFS.indexOf(s), p.x); }
    } else if (p.vy < 0) { p.y = s.y + s.h + H; p.vy = 0; }
  }
  if (p.ground && p.x > ROOFS[11].x + 385 && mode === 'playing') finish(); // reached the customer
  if (p.y > 560) { falls++; place(checkpoint); spill(20); }
  animate(dt);
}

function place(at) {
  Object.assign(p, { x: at.x, y: at.y, px: at.x, py: at.y, vx: 0, vy: 0, peak: at.y, want: 9, ground: true });
}

function land(drop) {
  p.squashV = -Math.min(drop, 160) * 0.07;
  if (drop > 12 && has('effect-stack')) burst(p.x, p.y, 6, 'dust');
  if (drop > 70) {
    spill((drop - 70) * 0.18);
    if (has('effect-stack') && !calm.matches) shake = Math.min(1, drop / 180);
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
  if (has('effect-stack') && steamClock > 0.09 && soup > 0 && bits.length < MAX_BITS) {
    steamClock = 0;
    bits.push({ x: p.x + p.dir * 17, y: p.y - 36, vx: -p.vx * 0.15, vy: -26, age: 0, life: 0.9, kind: 'steam' });
  }
  for (const b of bits) {
    b.age += dt; b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.kind === 'soup') b.vy += 500 * dt;
  }
  bits = bits.filter((b) => b.age < b.life);
}

// ---- drawing ----
function rect(x, y, w, h, color) { shapes++; ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }

function letters(name, x, y, w, color, shade) {
  const words = name.toUpperCase().split('-');
  const lines = words.length > 2 ? [words.slice(0, 2).join('-'), words.slice(2).join('-')] : words;
  ctx.textBaseline = 'top';
  let size = 40;
  ctx.font = `${size}px Bungee, sans-serif`;
  size = Math.min(size, size * w / Math.max(...lines.map((l) => ctx.measureText(l).width)));
  ctx.font = `${size}px Bungee, sans-serif`;
  lines.forEach((l, i) => {
    if (shade) { ctx.fillStyle = shade; ctx.fillText(l, x + 3, y + i * size * 0.95 + 3); }
    ctx.fillStyle = color; ctx.fillText(l, x, y + i * size * 0.95);
  });
}

function drawBoard(s) {
  rect(s.x, s.y, s.w, s.h, BOARD);
  rect(s.x, s.y, s.w, 5, WHITE);
  ctx.strokeStyle = PENCIL; ctx.lineWidth = 1; ctx.setLineDash([5, 5]); ctx.beginPath();
  for (let x = s.x + 60; x < s.x + s.w - 20; x += 60) { ctx.moveTo(x, s.y + 5); ctx.lineTo(x, VIEW_H); }
  ctx.stroke(); ctx.setLineDash([]);
}

function drawRoof(s, i) {
  if (s.paint < 1) {
    drawBoard(s);
    rect(s.x + 16, s.y + 20, s.w - 32, 90, BOARD);
    letters(s.name, s.x + 24, s.y + 26, Math.min(s.w - 48, 300), PENCIL);
  }
  if (!s.paint) return;
  const [wall, ink] = PAINT[i % 4];
  ctx.save();
  ctx.beginPath(); ctx.arc(s.from, s.y, s.paint * (s.w + 40), 0, 7); ctx.clip();
  rect(s.x, s.y, s.w, s.h, wall);
  rect(s.x, s.y, s.w, 8, INK);
  ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.strokeRect(s.x + 10, s.y + 17, s.w - 20, 400);
  ctx.lineWidth = 1; ctx.strokeRect(s.x + 15, s.y + 22, s.w - 30, 400);
  letters(s.name, s.x + 28, s.y + 32, Math.min(s.w - 60, 300), ink, INK);
  if (s.name === 'build-3d-scene') drawRooms(s.x + 336, s.y + 30);
  else for (let x = s.x + 30; x + 30 < s.x + s.w; x += 46) rect(x, s.y + 124, 28, 80, INK);
  ctx.restore();
}

// The cutaway: one wall removed so the rooms and what happens in them can be seen.
function drawRooms(x, y) {
  rect(x, y, 160, 200, INK);
  rect(x + 5, y + 5, 150, 56, WHITE); rect(x + 5, y + 66, 150, 60, YELLOW);
  rect(x + 14, y + 40, 40, 21, RED); rect(x + 14, y + 34, 12, 7, WHITE); // bed
  rect(x + 110, y + 20, 26, 41, BLUE); rect(x + 117, y + 27, 12, 12, WHITE); // wardrobe
  rect(x + 18, y + 104, 54, 22, INK); // stove
  const boil = calm.matches ? 0 : Math.sin(performance.now() / 90);
  rect(x + 30, y + 90, 28, 14, RED); rect(x + 28, y + 86 + boil, 32, 4, INK); // pot with a rattling lid
  rect(x + 96, y + 92, 16, 34, GREEN); rect(x + 97, y + 78, 14, 14, SKIN); rect(x + 60, y + 98, 38, 4, SKIN); // cook
}

function drawSky(w) {
  const lit = has('visual-vocabulary');
  rect(0, 0, w, VIEW_H, lit ? SKY : PAPER);
  if (!lit) return;
  const sx = w * 0.7, sy = 120;
  ctx.fillStyle = RAY;
  for (let a = 0; a < 16; a++) {
    const t = a / 16 * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(t) * 1600, sy + Math.sin(t) * 1600);
    ctx.lineTo(sx + Math.cos(t + 0.2) * 1600, sy + Math.sin(t + 0.2) * 1600);
    ctx.fill(); shapes++;
  }
  ctx.fillStyle = YELLOW; ctx.beginPath(); ctx.arc(sx, sy, 34, 0, 7); ctx.fill(); shapes++;
}

// Same kit of parts every time: a block, a roof tank, an antenna. The seed is the block's index.
function drawTown(w, cull) {
  if (!has('procedural-world')) return;
  const lit = has('visual-vocabulary');
  const shift = cam * 0.35;
  const first = cull ? Math.floor(shift / 84) - 1 : -2;
  const lastBlock = cull ? Math.ceil((shift + w) / 84) : Math.ceil(WORLD_W / 84);
  for (let i = first; i <= lastBlock; i++) {
    const seed = (i * i * 31 + (i + 50) * 17) % 97;
    const h = 120 + seed, x = i * 84 - shift, y = VIEW_H - h, bw = 58 + seed % 24;
    rect(x, y, bw, h, lit ? PAPER : WHITE);
    if (seed % 3 === 0) rect(x + 10, y - 16, 20, 16, lit ? PAPER : WHITE);
    if (seed % 4 === 1) rect(x + bw - 14, y - 34, 2, 34, BOARD);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) if ((seed + r * 5 + c * 3) % 4) rect(x + 9 + c * 16, y + 14 + r * 24, 8, 12, lit ? WHITE : PAPER);
  }
}

function drawPlayer(x, y) {
  const lit = has('visual-vocabulary');
  const c = lit ? { body: INK, shirt: WHITE, skin: SKIN } : { body: INK, shirt: PENCIL, skin: PENCIL };
  const bowl = has('build-game');
  ctx.save(); ctx.translate(x, y);
  if (!has('character-motion')) {
    rect(-W / 2, -H, W, H, c.body);
    if (bowl) rect(p.dir > 0 ? 8 : -24, -31, 16, 8, RED);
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
  rect(-8, -15, 16, 17, c.shirt); rect(-7, -27, 14, 12, c.skin); rect(-8, -30, 16, 6, lit ? RED : c.body);
  ctx.lineWidth = 4; ctx.strokeStyle = c.skin;
  ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(p.dir * 14, -13); ctx.stroke();
  if (bowl) {
    ctx.translate(p.dir * 17, -14); ctx.rotate(p.bowl - p.lean);
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, -3, 10, 0, Math.PI); ctx.fill();
    rect(-10, -5, 20, 3, soup > 0 ? YELLOW : INK);
  }
  ctx.restore();
}

function drawBits() {
  for (const b of bits) {
    const t = b.age / b.life;
    ctx.globalAlpha = (1 - t) * (b.kind === 'steam' ? 0.7 : 0.95);
    ctx.fillStyle = b.kind === 'soup' ? YELLOW : WHITE;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.kind === 'steam' ? 3 + t * 7 : 3.6 * (1 - t), 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function tag(text, x, y, tx, ty) {
  ctx.font = '600 14px Barlow, sans-serif'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width + 14;
  const left = clamp(x, cam + 6, cam + view.w - w - 6);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(left + w / 2, y); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.fillStyle = INK; ctx.fillRect(left, y - 12, w, 24);
  ctx.fillStyle = WHITE; ctx.fillText(text, left + 7, y + 1);
}

// name-that-effect: point at what is on screen and call it by its real name.
function drawTags(x, y) {
  if (here !== 8) return;
  tag('follow-through', x + 60, y - 74, x + p.dir * 18, y - 32);
  tag('particles', x - 120, y - 96, x + p.dir * 16, y - 52);
  tag('parallax', cam + view.w * 0.12, 150, cam + view.w * 0.16, 260);
  tag('key light', cam + view.w * 0.7 - 120, 60, cam + view.w * 0.7 - 24, 104);
}

function drawReviewer() {
  const r = ROOFS[11], x = r.x + 440, y = r.y;
  const lit = has('visual-vocabulary');
  rect(x - 10, y - 28, 20, 28, lit ? BLUE : PENCIL); rect(x - 8, y - 42, 16, 14, lit ? SKIN : PENCIL); rect(x - 9, y - 46, 18, 7, INK);
  rect(x - 24, y - 26, 12, 16, WHITE);
}

function draw(alpha, cull = has('make-it-smooth')) {
  if (cull && !allShapes) { draw(alpha, false); allShapes = shapes; } // measure the old way once, for an honest comparison
  const x = p.px + (p.x - p.px) * alpha;
  const y = p.py + (p.y - p.py) * alpha;
  shapes = 0;
  ctx.setTransform(view.k, 0, 0, view.k, 0, 0);
  drawSky(view.w); drawTown(view.w, cull);
  const s = shake * shake * 5;
  const t = performance.now() / 1000;
  ctx.translate(-cam + Math.sin(t * 71) * s, Math.sin(t * 93) * s);
  for (const o of SOLIDS) {
    if (cull && (o.x + o.w < cam || o.x > cam + view.w)) continue;
    if (o.kind === 'roof') drawRoof(o, ROOFS.indexOf(o));
    else if (o.kind === 'base') drawBoard(o);
    else if (o.kind === 'crate') { rect(o.x, o.y, o.w, o.h, has('visual-vocabulary') ? YELLOW : WHITE); rect(o.x, o.y, o.w, 5, INK); }
    else rect(o.x, o.y, o.w, o.h, INK);
  }
  drawReviewer(); drawPlayer(x, y); drawBits(); drawTags(x, y);
  el('soup').textContent = has('build-game') ? `${say('Soup', 'Kuah')} ${Math.round(soup)}%` : '';
  el('shapes').textContent = cull ? say(`${shapes} shapes drawn, was ${allShapes}`, `${shapes} bentuk digambar, tadinya ${allShapes}`) : '';
}

function follow(dt) {
  const ahead = has('game-feel') ? p.dir * view.w * 0.1 : 0;
  const target = clamp(p.x - view.w * 0.42 + ahead, 0, Math.max(0, WORLD_W - view.w));
  cam = has('game-feel') ? damp(cam, target, 7, dt) : target;
}

function frame(now) {
  raf = 0;
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  if (mode === 'playing') {
    acc += dt;
    while (acc >= STEP && mode === 'playing') { step(STEP); acc -= STEP; }
  }
  let wet = false;
  for (const r of ROOFS) if (r.paint && r.paint < 1) { r.paint = Math.min(1, r.paint + dt * 2); wet = true; }
  follow(dt); draw(mode === 'playing' ? acc / STEP : 1);
  if (visible && (mode === 'playing' || wet)) queue();
}
function queue() { if (!raf) raf = requestAnimationFrame(frame); }
function wake() { last = performance.now(); queue(); }

// ---- flow ----
// Only claim the finger while a run is on, so the page still scrolls the rest of the time.
function claimTouch() { canvas.style.touchAction = mode === 'playing' && has('touch-interactions') ? 'none' : 'auto'; }
function release() { Object.assign(input, { left: false, right: false, jump: false }); }

function board(text, button) {
  el('board-text').textContent = text;
  el('board-go').textContent = button;
  el('board').hidden = false;
}

function pause() {
  if (mode !== 'playing') return;
  mode = 'paused'; release(); claimTouch();
  board(say('Paused. Your soup is safe.', 'Jeda. Kuahnya aman.'), say('Keep running', 'Lanjut lari'));
}

function finish() {
  mode = 'done'; release(); claimTouch();
  const left = Math.round(soup);
  const trips = falls === 0 ? say('no falls', 'nggak jatuh') : say(`${falls} ${falls === 1 ? 'fall' : 'falls'}`, `jatuh ${falls} kali`);
  board(left > 0
    ? say(`Delivered with ${left}% of the soup, ${trips}. She says the next one should be fuller.`, `Sampai. Kuahnya sisa ${left}%, ${trips}. Katanya lain kali lebih penuh ya.`)
    : say(`Delivered an empty bowl, ${trips}. She noticed.`, `Yang sampai cuma mangkuknya, ${trips}. Dia sadar.`),
  say('Run again from grey', 'Ulang dari abu-abu'));
  if (left > 90) el('board-text').textContent = say(`Delivered with ${left}% of the soup, ${trips}. She has no notes.`, `Sampai. Kuahnya sisa ${left}%, ${trips}. Nggak ada catatan.`);
}

function play() {
  if (mode === 'ready' || mode === 'done') reset();
  mode = 'playing';
  el('board').hidden = true;
  claimTouch();
  canvas.focus({ preventScroll: true });
  wake();
}

function visit(i) {
  if (mode === 'ready' || mode === 'done') reset();
  mode = 'playing';
  for (let k = 0; k < i; k++) ROOFS[k].paint ||= 1;
  reached = Math.max(reached, i);
  checkpoint = { x: ROOFS[i].x + 60, y: ROOFS[i].y };
  place(checkpoint);
  cam = clamp(p.x - view.w * 0.42, 0, Math.max(0, WORLD_W - view.w));
  el('board').hidden = true;
  arrive(i, p.x);
  canvas.focus({ preventScroll: true });
  wake();
}

function resize() {
  const box = canvas.getBoundingClientRect();
  if (!box.width) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(box.width * dpr);
  canvas.height = Math.round(box.height * dpr);
  view = { w: box.width * VIEW_H / box.height, k: canvas.height / VIEW_H };
  wake();
}

// ---- input ----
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
canvas.addEventListener('blur', () => setTimeout(() => { if (!el('play-area').contains(document.activeElement)) pause(); }));
window.addEventListener('blur', pause);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

// touch-interactions: once its roof is painted, drag sideways to run and flick up to jump.
let drag = null;
canvas.addEventListener('pointerdown', (e) => {
  if (mode !== 'playing' || !has('touch-interactions')) return;
  canvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
});
canvas.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  press('right', dx > 12); press('left', dx < -12);
  if (Math.abs(dx) > 50) drag.x = e.clientX - Math.sign(dx) * 50;
  if (drag.y - e.clientY > 24) { press('jump', true); drag.y = e.clientY; }
  else if (e.clientY - drag.y > 10) { press('jump', false); drag.y = e.clientY; }
});
for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { if (drag) { drag = null; release(); } });

for (const b of document.querySelectorAll('[data-touch]')) {
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); if (mode === 'playing') press(b.dataset.touch, true); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(type, () => press(b.dataset.touch, false));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
}
for (const b of document.querySelectorAll('[data-visit]')) {
  b.addEventListener('click', () => {
    el('play-area').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
    visit(ROOFS.findIndex((r) => r.name === b.dataset.visit));
  });
}
el('play').addEventListener('click', play);
el('board-go').addEventListener('click', play);
el('prev').addEventListener('click', () => visit(Math.max(0, here - 1)));
el('next').addEventListener('click', () => visit(Math.min(ROOFS.length - 1, here + 1)));
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); else pause(); }).observe(canvas);
document.addEventListener('langchange', () => {
  if (mode === 'paused') { mode = 'playing'; pause(); } else if (mode === 'done') finish();
  wake();
});
document.fonts?.load('40px Bungee').then(wake);

reset();
resize();
