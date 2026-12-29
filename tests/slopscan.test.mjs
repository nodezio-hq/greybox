import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { scanSource, scanPath, mask } from '../skills/game-anti-slop/scripts/slopscan.mjs';

const path = (p) => fileURLToPath(new URL(p, import.meta.url));
const script = path('../skills/game-anti-slop/scripts/slopscan.mjs');
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const ids = (src, lang) => scanSource(src, lang).map((f) => f.id);

test('slop fixture triggers the expected rules at the right lines', () => {
  const { files, findings } = scanPath(path('fixtures/slop'));
  assert.equal(files, 3);
  const at = (file, line, id) => assert.ok(findings.some((f) => f.file === file && f.line === line && f.id === id), `${id} at ${file}:${line}`);
  at('game.js', 4, 'raw-dpr');
  at('game.js', 6, 'bloom-all');
  at('game.js', 7, 'dead-control');
  at('game.js', 8, 'fake-fps');
  at('game.js', 9, 'stock-text');
  at('game.js', 9, 'stock-name');
  at('game.js', 13, 'frame-step');
  at('game.js', 14, 'frame-drag');
  at('game.js', 15, 'frame-lerp');
  at('game.js', 16, 'loop-alloc');
  at('game.js', 20, 'fake-progress');
  at('game.js', 21, 'reload-restart');
  at('Player.cs', 3, 'update-lookup');
  at('Player.cs', 4, 'mouse-delta');
  at('Player.cs', 7, 'fixed-input');
  at('player.gd', 4, 'slide-delta');
  for (const id of ['no-focus-loss', 'no-resize', 'no-motion-option']) assert.ok(findings.some((f) => f.id === id && f.file === null), id);
});

test('clean fixture is silent', () => {
  const { files, findings } = scanPath(path('fixtures/clean'));
  assert.equal(files, 3);
  assert.deepEqual(findings, []);
});

test('remaining rules: each has a hit and a near miss', () => {
  const cases = [
    ['timer-loop', 'js', 'setInterval(gameLoop, 16);', 'setInterval(saveGame, 30000);'],
    ['timer-loop', 'js', 'setInterval(() => { step(); }, 1000 / 60);', 'setInterval(() => { step(); }, 1000);'],
    ['loop-listener', 'js', 'function update() { window.addEventListener("x", f); }', 'function create() { window.addEventListener("x", f); }'],
    ['loop-listener', 'js', 'class S { update(t, d) { this.k = this.input.keyboard.createCursorKeys(); } }', 'class S { create() { this.k = this.input.keyboard.createCursorKeys(); } }'],
    ['loop-alloc', 'js', 'const animate = () => { a(new Vector3()); };', 'const setup = () => { a(new Vector3()); };'],
    ['coming-soon', 'js', 'label("Multiplayer - Coming Soon")', 'const soon = 1;'],
    ['default-palette', 'css', 'a { color: #667eea; }', 'a { color: #667eeb; }'],
    ['reflex-font', 'css', 'a { font-family: "Orbitron"; }', 'a { font-family: "Inter"; }'],
    ['emoji-sprite', 'js', "ctx.fillText('🚀', x, y);", "ctx.fillText('Lap 3', x, y);"],
    ['glass-hud', 'css', 'a { backdrop-filter: blur(8px); }', 'a { filter: none; }'],
    ['frame-lerp', 'cs', 'p = Vector3.Lerp(p, Get(t), 0.1f);', 'p = Vector3.Lerp(p, Get(t), k * Time.deltaTime);'],
    ['slide-delta', 'gd', '\tvelocity = Vector2(1, 0) * SPEED * delta', '\tvelocity = velocity.move_toward(target, ACCEL * delta)'],
    ['timer-loop', 'js', 'setInterval(draw, 16);', 'setInterval(save, 5000); foo(a, 1000 / 60);'],
    ['frame-step', 'gd', '\tposition.x += 5', '\tposition.x += 5 * delta'],
  ];
  for (const [id, lang, bad, good] of cases) {
    assert.ok(ids(bad, lang).includes(id), `${id} should fire on: ${bad}`);
    assert.ok(!ids(good, lang).includes(id), `${id} should not fire on: ${good}`);
  }
});

test('comments and strings do not trigger code rules', () => {
  assert.deepEqual(ids('/* a.position.x += 0.1; */ // location.reload()', 'js'), []);
  assert.deepEqual(ids('const s = "position.x += 0.1;";', 'js'), []);
  assert.deepEqual(ids('# position.x += 5', 'gd'), []);
});

test('hostile input finishes quickly', () => {
  const start = Date.now();
  for (const src of ['function update() {'.repeat(8000), 'velocity = ' + ' '.repeat(100000) + 'x', 'lerp('.repeat(40000)]) {
    for (const lang of ['js', 'cs', 'gd']) scanSource(src, lang);
  }
  assert.ok(Date.now() - start < 5000);
});

test('mask keeps length and newlines', () => {
  for (const src of ['a // b\nc /* d\ne */ f', '"x\\"y" + `m\nn`', "don't\nstop", '"open', 'a\\', "'\\"]) {
    for (const strings of [true, false]) {
      const out = mask(src, 'js', { strings });
      assert.equal(out.length, src.length, JSON.stringify(src));
      assert.equal(out.split('\n').length, src.split('\n').length);
    }
  }
});

test('slop-ignore silences only the named rule', () => {
  assert.deepEqual(ids('// slop-ignore: frame-lerp fixed step\nx = lerp(x, y, 0.1);', 'js'), []);
  assert.deepEqual(ids('x = lerp(x, y, 0.1); // slop-ignore: raw-dpr', 'js'), ['frame-lerp']);
});

test('command line: exit codes and output', () => {
  assert.equal(run(path('fixtures/slop')).status, 0);
  assert.equal(run('--fail-on', 'high', path('fixtures/slop')).status, 1);
  assert.equal(run('--fail-on', 'low', path('fixtures/clean')).status, 0);
  assert.equal(run().status, 2);
  assert.equal(run('--nope').status, 2);
  assert.equal(run('--fail-on', 'huge', '.').status, 2);
  assert.equal(run(path('does-not-exist')).status, 2);
  assert.ok(JSON.parse(run('--json', path('fixtures/slop')).stdout).findings.length > 10);
});
