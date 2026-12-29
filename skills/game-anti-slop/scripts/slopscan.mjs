#!/usr/bin/env node
// Finds source-visible game slop. Read-only, no dependencies, Node 18+.
// Hits are leads for a person or agent to judge, not verdicts.
import { readFileSync, readdirSync, statSync, realpathSync } from 'node:fs';
import { join, relative, extname, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const JS = ['.js', '.mjs', '.cjs', '.jsx', '.ts', '.tsx', '.html', '.vue', '.svelte'];
const LANG = Object.fromEntries([
  ...JS.map((e) => [e, 'js']),
  ['.cs', 'cs'], ['.gd', 'gd'], ['.cpp', 'cpp'], ['.h', 'cpp'], ['.css', 'css'], ['.scss', 'css'],
]);
const SKIP_DIRS = new Set([
  'node_modules', 'dist', 'build', 'out', 'coverage', 'vendor', 'addons', 'library', 'temp', 'obj', 'bin',
  'intermediate', 'saved', 'deriveddatacache', 'binaries', 'thirdparty', 'plugins', 'packagecache',
  '__tests__', 'test', 'tests',
]);
const MAX_BYTES = 1_000_000;
const LEVELS = ['low', 'medium', 'high'];

const FRAME_JS = /\b(?:function\s+|(?:const|let|var)\s+)?(animate|update|tick|gameLoop|mainLoop|loop|render|onFrame)\b\s*(?:=\s*(?:async\s*)?(?:function\s*)?)?\([^()]*\)\s*(?::\s*\w+\s*)?(?:=>\s*)?\{/g;
const UNITY_UPDATE = /\bvoid\s+(?:Update|LateUpdate|FixedUpdate)\s*\(\s*\)\s*\{/g;
const UNITY_FIXED = /\bvoid\s+FixedUpdate\s*\(\s*\)\s*\{/g;
const NUM = String.raw`(?:\d+\.?\d*|\.\d+)f?`;

// scope: 'code' (default) matches with comments and strings blanked, 'text' keeps strings.
// within: only match inside function bodies that start at this pattern.
const RULES = [
  { id: 'frame-step', ref: 'F6', level: 'high', langs: ['js', 'cs', 'gd'],
    re: new RegExp(String.raw`\b(?:position|rotation)\.[xyz]\s*[+-]=\s*${NUM}\s*(?:;|$)`, 'gm'),
    msg: 'Constant step. If this runs every frame, speed follows the refresh rate; multiply by delta time.' },
  { id: 'frame-lerp', ref: 'F6', level: 'medium', langs: ['js', 'cs', 'gd', 'cpp'],
    re: new RegExp(String.raw`\b(?:lerp|Lerp|lerpVectors|Slerp|slerp|linear_interpolate|lerp_angle|LerpAngle)\s*\((?:[^();]|\([^()]*\))*,\s*0?\.\d+f?\s*\)`, 'g'),
    msg: 'Constant smoothing factor. If this runs every frame, use 1 - exp(-rate * dt).' },
  { id: 'frame-drag', ref: 'F6', level: 'medium', langs: ['js', 'cs', 'gd'],
    re: /\b(?:vel|velocity|speed|v[xyz])(?:\.[xyz])?\s*\*=\s*0?\.\d+f?\b/gi,
    msg: 'Drag applied per frame. Use v *= exp(-drag * dt) unless this runs in a fixed step.' },
  { id: 'timer-loop', ref: 'F6', level: 'high', langs: ['js'],
    re: /\bsetInterval\s*\(\s*(?:(?:this\.)?(?:\w*[lL]oop|update|tick|animate|render|draw)\b|(?:[^;{}]|\{[^{}]*\}){0,200}?,\s*1000\s*\/\s*\d+)/g,
    msg: 'Game loop on setInterval. Use requestAnimationFrame with delta time.' },
  { id: 'loop-listener', ref: 'C1', level: 'high', langs: ['js'], within: FRAME_JS,
    re: /\.addEventListener\s*\(|\bcreateCursorKeys\s*\(|\binput\.(?:keyboard\.)?on\s*\(/g,
    msg: 'Input set up inside the frame loop; it piles up every frame. Move it to setup.' },
  { id: 'loop-alloc', ref: 'C3', level: 'medium', langs: ['js'], within: FRAME_JS,
    re: /\bnew\s+(?:(?:THREE|BABYLON)\.)?(?:Vector[234]|Quaternion|Matrix[34]|Euler|Raycaster|Color[34]?|\w+Geometry|Mesh\w*Material)\s*\(/g,
    msg: 'Allocation in the frame loop. Reuse a scratch object or shared resource.' },
  { id: 'raw-dpr', ref: 'C6', level: 'medium', langs: ['js'],
    re: /setPixelRatio\s*\(\s*(?:window\.)?devicePixelRatio\s*\)/g,
    msg: 'Uncapped pixel ratio. Use Math.min(devicePixelRatio, 2) or lower.' },
  { id: 'bloom-all', ref: 'L2', level: 'medium', langs: ['js'],
    re: /new\s+(?:THREE\.)?UnrealBloomPass\s*\((?:[^()]|\([^()]*\))*,\s*(?:0|0?\.[0-4]\d*|0\.0+)\s*\)/g,
    msg: 'Bloom threshold is so low that ordinary surfaces glow. Raise it and pick what blooms.' },
  { id: 'reload-restart', ref: 'H5', level: 'medium', langs: ['js'],
    re: /\blocation\.reload\s*\(/g,
    msg: 'Page reload, probably used as restart. Build a real reset path.' },
  { id: 'fake-fps', ref: 'H2', level: 'high', langs: ['js', 'cs', 'gd'], scope: 'text',
    re: /\bfps\w*\s*=\s*[^;\n]*Math\.random|(?:=|\()\s*(["'`])\s*FPS\s*:?\s*\d+\s*\1|\d+\s*[+-]\s*Math\.random\(\)[^;\n]*\bfps\b/gi,
    msg: 'FPS value looks invented. Measure it or remove the readout.' },
  { id: 'fake-progress', ref: 'H2', level: 'high', langs: ['js', 'cs', 'gd'],
    re: /\b(?:\w*progress|loaded|percent\w*)\s*\+=\s*[^;\n]*(?:Math\.random|Random\.(?:Range|value)|\brandf(?:_range)?\s*\()/gi,
    msg: 'Loading progress driven by random numbers. Report real progress or show none.' },
  { id: 'dead-control', ref: 'H1', level: 'high', langs: ['js'],
    re: /\bon(?:[cC]lick|[pP]ointer[dD]own|[cC]hange)\s*=\s*\{?\s*(?:\(\s*\w*\s*\)|\w+)\s*=>\s*\{\s*\}|addEventListener\s*\([^,()]*,\s*\(\s*\w*\s*\)\s*=>\s*\{\s*\}/g,
    msg: 'Control with an empty handler. Implement it or remove it.' },
  { id: 'coming-soon', ref: 'H1', level: 'medium', langs: ['js', 'cs', 'gd', 'cpp'], scope: 'text',
    re: /\bcoming soon\b/gi,
    msg: 'Player-facing stub. Remove the entry until it exists.' },
  { id: 'fixed-input', ref: 'F3', level: 'high', langs: ['cs'], within: UNITY_FIXED,
    re: /\bInput\.Get(?:Key|Button|MouseButton)(?:Down|Up)\s*\(/g,
    msg: 'One-shot input read in FixedUpdate; presses get lost or doubled. Capture in Update.' },
  { id: 'mouse-delta', ref: 'F6', level: 'high', langs: ['cs'], scope: 'text',
    re: /GetAxis(?:Raw)?\s*\(\s*"Mouse [XY]"\s*\)[^;\n]*Time\.deltaTime/g,
    msg: 'Mouse movement is already per frame. Drop deltaTime or sensitivity follows frame rate.' },
  { id: 'update-lookup', ref: 'C3', level: 'medium', langs: ['cs'], within: UNITY_UPDATE,
    re: /\bGetComponent(?:InChildren|InParent)?\s*<|\bGameObject\.Find\w*\s*\(|\bFind(?:Any|First)?Object(?:s)?(?:Of|By)Type\b/g,
    msg: 'Lookup every frame. Cache it in Awake or Start.' },
  { id: 'slide-delta', ref: 'F6', level: 'high', langs: ['gd'],
    re: /^[ \t]*velocity(?:\.[xy])? ?=(?!=)(?![^\n]*\bvelocity\b)[^\n+]*\* ?delta$/gm,
    msg: 'Velocity set with delta included. In Godot 4, move_and_slide() already applies delta.' },
  { id: 'default-palette', ref: 'L1', level: 'low', langs: ['js', 'css'], scope: 'text',
    re: /(?:#|0x)(?:667eea|764ba2|8b5cf6|a855f7|7c3aed|6366f1|00ffff|ff00ff|0ff\b|f0f\b)(?![0-9a-f])/gi, once: true,
    msg: 'Stock purple, cyan or magenta. Keep it only if the art direction asks for it.' },
  { id: 'reflex-font', ref: 'L9', level: 'low', langs: ['js', 'css'], scope: 'text',
    re: /\b(?:Orbitron|Press Start 2P|Audiowide)\b/gi, once: true,
    msg: 'Genre font by reflex. Check that it fits this setting and reads at small sizes.' },
  { id: 'emoji-sprite', ref: 'L5', level: 'low', langs: ['js'], scope: 'text',
    re: /(?:fillText|\badd\.text)\s*\([^;\n]*\p{Extended_Pictographic}/gu,
    msg: 'Emoji used as game art. It renders differently on each platform.' },
  { id: 'glass-hud', ref: 'L7', level: 'low', langs: ['js', 'css'], scope: 'text',
    re: /backdrop-filter\s*:\s*blur/gi, once: true,
    msg: 'Glass-card UI. Consider a HUD that belongs to the game world.' },
  { id: 'stock-text', ref: 'T2', level: 'medium', langs: ['js', 'cs', 'gd', 'cpp'], scope: 'text',
    re: /\b(?:embark on|epic (?:journey|adventure|quest)|ancient evil|fate of the (?:world|realm|universe)|unleash your|(?:mystical|enchanted|shadow) realm)\b/gi,
    msg: 'Trailer-voice text. Say something concrete about this game.' },
  { id: 'stock-name', ref: 'T1', level: 'low', langs: ['js', 'cs', 'gd', 'cpp'], scope: 'text',
    re: /\b(?:Elara|Aetheria|Eldoria|Lumina|Lyra|Kaelen|Zephyria|Aethelgard)\b/g,
    msg: 'Stock fantasy name. Name things from this setting.' },
];

// Whole-project absences. Only for browser games, where source shows them reliably.
const WEB_CHECKS = [
  { id: 'no-focus-loss', ref: 'C7', level: 'medium', when: /['"`]keydown['"`]/, need: /['"`](?:blur|visibilitychange)['"`]|\bonblur\b|\bonvisibilitychange\b/,
    msg: 'Reads held keys but never handles blur or visibilitychange; keys can stick.' },
  { id: 'no-resize', ref: 'C7', level: 'low', when: /\binner(?:Width|Height)\b/, need: /['"`]resize['"`]|\bonresize\b|ResizeObserver/,
    msg: 'Sizes itself from the window but never handles resize.' },
  { id: 'no-motion-option', ref: 'F5', level: 'medium', when: /\b(?:camera|screen)?shake\w*\s*(?:\(|=|\+=)/i, need: /prefers-reduced-motion|reduced?_?motion|shake_?(?:scale|enabled|intensity|setting|amount)/i,
    msg: 'Has shake but no visible way to reduce it.' },
  { id: 'no-volume', ref: 'H1', level: 'medium', when: /\bAudioContext\b|\bnew Audio\s*\(|\bnew Howl\s*\(/, need: /\bmute\w*|\bvolume\b/i,
    msg: 'Plays audio but has no visible mute or volume control.' },
];

const blank = (s) => s.replace(/[^\n]/g, ' ');

/** Blanks comments, and optionally string contents, keeping every offset and newline. */
export function mask(src, lang, { strings = false } = {}) {
  const line = lang === 'gd' ? '#' : lang === 'css' ? null : '//';
  const quotes = lang === 'js' ? `"'\`` : `"'`;
  let out = '';
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    let end = -1;
    if (line && src.startsWith(line, i)) {
      end = src.indexOf('\n', i);
    } else if (lang !== 'gd' && src.startsWith('/*', i)) {
      end = src.indexOf('*/', i + 2);
      if (end >= 0) end += 2;
    } else if (lang === 'js' && src.startsWith('<!--', i)) {
      end = src.indexOf('-->', i + 4);
      if (end >= 0) end += 3;
    } else if (quotes.includes(c)) {
      let j = i + 1;
      while (j < src.length && src[j] !== c) {
        if (src[j] === '\n' && c !== '`') break;
        j += src[j] === '\\' ? 2 : 1;
      }
      const closed = src[j] === c;
      const body = src.slice(i + 1, Math.min(j, src.length));
      out += c + (strings && closed ? blank(body) : body) + (closed ? c : '');
      i = closed ? j + 1 : Math.min(j, src.length);
      continue;
    } else {
      out += c;
      i += 1;
      continue;
    }
    if (end < 0) end = src.length;
    out += blank(src.slice(i, end));
    i = end;
  }
  return out;
}

/** Offset of each closing brace, keyed by its opening brace. `code` must have strings masked. */
function matchBraces(code) {
  const pairs = new Map();
  const stack = [];
  for (let i = 0; i < code.length; i++) {
    if (code[i] === '{') stack.push(i);
    else if (code[i] === '}' && stack.length) pairs.set(stack.pop(), i);
  }
  return pairs;
}

/** Ranges of the function bodies whose header matches `header`. */
function bodies(code, header, pairs) {
  return [...code.matchAll(header)]
    .map((m) => m.index + m[0].length - 1)
    .filter((open) => pairs.has(open))
    .map((open) => [open, pairs.get(open)]);
}

function suppressed(lines, n, id) {
  return [lines[n - 1], lines[n - 2]].some((l) => {
    const m = l && l.match(/slop-ignore:\s*([\w-]+(?:\s*,\s*[\w-]+)*)/);
    return m && m[1].split(/\s*,\s*/).some((x) => x === id || x === 'all');
  });
}

export function scanSource(src, lang, file = '') {
  const code = mask(src, lang, { strings: true });
  const text = mask(src, lang);
  const pairs = matchBraces(code);
  const lines = src.split('\n');
  const starts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') starts.push(i + 1);
  const lineAt = (offset) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= offset) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };
  const found = [];
  for (const rule of RULES) {
    if (!rule.langs.includes(lang)) continue;
    const ranges = rule.within && bodies(code, rule.within, pairs);
    const seen = new Set();
    for (const m of (rule.scope === 'text' ? text : code).matchAll(rule.re)) {
      if (ranges && !ranges.some(([a, b]) => m.index > a && m.index < b)) continue;
      const n = lineAt(m.index + m[0].search(/\S/));
      if (seen.has(n) || suppressed(lines, n, rule.id)) continue;
      seen.add(n);
      found.push({ id: rule.id, ref: rule.ref, level: rule.level, file, line: n, message: rule.msg, source: lines[n - 1].trim().slice(0, 140) });
      if (rule.once) break;
    }
  }
  return found;
}

function* walk(dir, onError) {
  let entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch (e) { onError(dir, e); return; }
  for (const e of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (e.name.startsWith('.')) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name.toLowerCase())) yield* walk(p, onError); }
    else if (e.isFile() && LANG[extname(e.name).toLowerCase()] && !/\.min\./.test(e.name)) yield p;
  }
}

export function scanPath(target) {
  const isFile = statSync(target).isFile();
  const root = isFile ? dirname(target) : target;
  const skipped = [];
  const note = (p, reason) => skipped.push({ file: relative(root, p).replaceAll('\\', '/') || '.', reason });
  const findings = [];
  const web = [];
  let files = 0;
  for (const p of isFile ? [target] : walk(target, (d, e) => note(d, e.code || 'unreadable'))) {
    const lang = LANG[extname(p).toLowerCase()];
    if (!lang) { note(p, 'unsupported file type'); continue; }
    let src;
    try {
      if (statSync(p).size > MAX_BYTES) { note(p, 'larger than 1 MB'); continue; }
      src = readFileSync(p, 'utf8').replaceAll('\r\n', '\n');
    } catch (e) { note(p, e.code || 'unreadable'); continue; }
    files++;
    findings.push(...scanSource(src, lang, relative(root, p).replaceAll('\\', '/')));
    if (lang === 'js') web.push(src);
  }
  if (!isFile && web.length) {
    // `need` reads unmasked source on purpose: any mention counts, so absences are reported conservatively.
    const raw = web.join('\n');
    const live = web.map((s) => mask(s, 'js')).join('\n');
    for (const c of WEB_CHECKS) {
      if (c.when.test(live) && !c.need.test(raw)) findings.push({ id: c.id, ref: c.ref, level: c.level, file: null, line: null, message: c.msg, source: null });
    }
  }
  findings.sort((a, b) => LEVELS.indexOf(b.level) - LEVELS.indexOf(a.level));
  return { files, findings, skipped };
}

const HELP = `Usage: node slopscan.mjs [options] <file-or-directory>

  --json                 print JSON
  --fail-on <level>      exit 1 when a finding is at least low, medium or high
  --rules                list the rules
  -h, --help             show this help

Silence one line with a comment on it or on the line above:
  // slop-ignore: frame-lerp runs in the fixed step

Exit codes: 0 done, 1 threshold met, 2 usage or read error.`;

function main(argv) {
  let json = false, failOn = null, target = null;
  const usage = (msg) => { console.error(`${msg}\n\n${HELP}`); return 2; };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') { console.log(HELP); return 0; }
    else if (a === '--rules') {
      for (const r of [...RULES, ...WEB_CHECKS]) console.log(`${r.id.padEnd(17)} ${r.ref.padEnd(3)} ${r.level.padEnd(7)} ${r.msg}`);
      return 0;
    } else if (a === '--json') json = true;
    else if (a === '--fail-on') { failOn = argv[++i]; if (!LEVELS.includes(failOn)) return usage('--fail-on needs low, medium or high'); }
    else if (a.startsWith('-')) return usage(`Unknown option: ${a}`);
    else if (target) return usage('Give one path');
    else target = a;
  }
  if (!target) return usage('Give a file or directory to scan');
  let result;
  try { result = scanPath(resolve(target)); } catch (e) { console.error(`Cannot read ${target}: ${e.message}`); return 2; }

  const { files, findings, skipped } = result;
  if (json) console.log(JSON.stringify(result, null, 2));
  else {
    for (const f of findings) {
      console.log(`${f.level.toUpperCase().padEnd(6)} ${f.id} [${f.ref}]  ${f.file ? `${f.file}:${f.line}` : '(whole project)'}`);
      if (f.source) console.log(`       ${f.source}`);
      console.log(`       ${f.message}\n`);
    }
    const count = (l) => findings.filter((f) => f.level === l).length;
    console.log(`${files} file(s) scanned: ${count('high')} high, ${count('medium')} medium, ${count('low')} low.`);
    for (const s of skipped) console.log(`Skipped ${s.file}: ${s.reason}`);
    if (!files) console.log('Nothing to scan here. This does not mean the project is clean.');
    else if (!findings.length) console.log('No source-level tells. Whether it is fun still has to be played.');
    else console.log('Leads, not verdicts. IDs in brackets refer to references/anti-patterns.md.');
  }
  return failOn && findings.some((f) => LEVELS.indexOf(f.level) >= LEVELS.indexOf(failOn)) ? 1 : 0;
}

const real = (p) => { try { return realpathSync(p); } catch { return resolve(p); } };
if (process.argv[1] && real(process.argv[1]) === real(fileURLToPath(import.meta.url))) process.exitCode = main(process.argv.slice(2));
