import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('..', import.meta.url));
const skills = join(root, 'skills');
const names = readdirSync(skills);
const read = (p) => readFileSync(p, 'utf8').replaceAll('\r\n', '\n');
const md = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  ['node_modules', '.git'].includes(e.name) ? [] : e.isDirectory() ? md(join(dir, e.name)) : e.name.endsWith('.md') ? [join(dir, e.name)] : []);

test('frontmatter is valid and matches the folder', () => {
  let total = 0;
  for (const name of names) {
    const fm = read(join(skills, name, 'SKILL.md')).match(/^---\n([\s\S]*?)\n---\n/)[1];
    assert.ok(fm.includes(`name: ${name}\n`), name);
    const description = fm.match(/^description: (.+)$/m)[1];
    assert.ok(description.length <= 300, `${name}: description is ${description.length} characters`);
    assert.ok(!description.includes(': '), `${name}: an unquoted ": " breaks YAML`);
    total += description.length;
  }
  assert.ok(total <= 3600, `descriptions are always loaded; ${total} characters in total`);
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

test('skills stand alone: links stay inside, files are reachable, named siblings exist', () => {
  for (const name of names) {
    const dir = join(skills, name);
    const main = read(join(dir, 'SKILL.md'));
    for (const file of md(dir)) {
      const text = read(file);
      const rel = relative(dir, file).replaceAll('\\', '/');
      if (rel !== 'SKILL.md') assert.ok(main.includes(`(${rel})`), `${name}/${rel} is not linked`);
      for (const [, href] of text.matchAll(/\]\(([^)#]+)\)/g)) {
        if (!/^https?:/.test(href)) assert.ok(!relative(dir, join(dirname(file), href)).startsWith('..'), `${name}/${rel} links outside: ${href}`);
      }
      for (const [, ref] of text.matchAll(/`([a-z0-9-]+)` (?:skill|scanner)/g)) assert.ok(names.includes(ref), `${name}/${rel} names unknown skill ${ref}`);
    }
  }
});

test('both READMEs list every skill', () => {
  for (const file of ['README.md', 'README.id.md']) {
    const text = read(join(root, file));
    for (const name of names) assert.ok(text.includes(`(skills/${name}/SKILL.md)`), `${file}: ${name}`);
  }
});

test('scanner IDs exist in the catalog', () => {
  const catalog = read(join(skills, 'audit-game', 'references', 'slop-catalog.md'));
  const out = spawnSync(process.execPath, [join(skills, 'audit-game', 'scripts', 'slopscan.mjs'), '--rules'], { encoding: 'utf8' }).stdout;
  const refs = out.trim().split('\n').map((l) => l.split(/\s+/)[1]);
  assert.ok(refs.length > 20);
  for (const ref of refs) assert.ok(catalog.includes(`| ${ref} |`), ref);
});

test('versions agree', () => {
  const { version } = JSON.parse(read(join(root, '.claude-plugin', 'plugin.json')));
  assert.ok(read(join(root, 'CHANGELOG.md')).includes(`## ${version}`));
});
