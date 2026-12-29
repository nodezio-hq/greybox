import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('..', import.meta.url));
const skill = join(root, 'skills', 'game-anti-slop');
const read = (p) => readFileSync(p, 'utf8').replaceAll('\r\n', '\n');
const md = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  ['node_modules', '.git'].includes(e.name) ? [] : e.isDirectory() ? md(join(dir, e.name)) : e.name.endsWith('.md') ? [join(dir, e.name)] : []);

test('frontmatter is valid', () => {
  const fm = read(join(skill, 'SKILL.md')).match(/^---\n([\s\S]*?)\n---\n/)[1];
  assert.match(fm, /^name: game-anti-slop$/m);
  const description = fm.match(/^description: (.+)$/m)[1];
  assert.ok(description.length <= 1024, `description is ${description.length} characters`);
  assert.ok(!description.includes(': '), 'an unquoted ": " breaks YAML');
});

test('relative links resolve', () => {
  for (const file of md(root)) {
    const prose = read(file).replace(/```[\s\S]*?```/g, '');
    for (const [, href] of prose.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(https?:|#)/.test(href)) continue;
      assert.ok(existsSync(join(dirname(file), href.split('#')[0])), `${relative(root, file)} -> ${href}`);
    }
  }
});

test('every guide is reachable from SKILL.md', () => {
  const main = read(join(skill, 'SKILL.md'));
  for (const file of md(skill)) {
    const rel = relative(skill, file).replaceAll('\\', '/');
    if (rel !== 'SKILL.md') assert.ok(main.includes(`(${rel})`), `${rel} is not linked`);
  }
});

test('scanner IDs exist in the catalog', () => {
  const catalog = read(join(skill, 'references', 'anti-patterns.md'));
  const out = spawnSync(process.execPath, [join(skill, 'scripts', 'slopscan.mjs'), '--rules'], { encoding: 'utf8' }).stdout;
  const refs = out.trim().split('\n').map((l) => l.split(/\s+/)[1]);
  assert.ok(refs.length > 20);
  for (const ref of refs) assert.ok(catalog.includes(`| ${ref} |`), ref);
});

test('versions agree', () => {
  const { version } = JSON.parse(read(join(root, '.claude-plugin', 'plugin.json')));
  assert.ok(read(join(root, 'CHANGELOG.md')).includes(`## ${version}`));
});
