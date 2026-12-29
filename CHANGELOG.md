# Changelog

## 3.0.0

- Renamed from `game-no-slop` to `greybox` and split into twelve skills that install and load separately.
- New: `character-motion`, `visual-vocabulary`, `effect-stack`, `build-3d-scene`, `name-that-effect`, `touch-interactions`, `fresh-eyes`.
- Split out of the old skill: `build-game`, `game-feel`, `procedural-world`, `make-it-smooth`, `audit-game`.
- `make-it-smooth` now locks the look and compares screenshots after each change.
- Added an Indonesian README, a website and the MIT license.
- Rebuilt the website as a level: each skill is a roof, and landing on it switches on what the skill teaches.

## 2.2.0

- Renamed from `game-anti-slop` to `game-no-slop`: repository, plugin, marketplace and skill folder.

## 2.1.0

- `SKILL.md`: added working rules that cut rework and token use: staged builds, batching, small edits, cheapest check first and a short handoff file.

## 2.0.0

- Repackaged as a Claude Code plugin; the skill also works as a plain folder.
- `SKILL.md`: three tests (swap, mute, proof), an experience contract with weak and strong examples, and routing for audits and "feels bad" requests.
- Slop catalog grew from 9 rows to 40 entries with IDs, covering play, feel, honesty, look, text and tech.
- New references: audit, genres, writing, accessibility.
- Starting values for jumps, buffers, hitstop, shake, camera, particles and audio.
- Engine guides now list the failures specific to each engine.
- Checklists ask for observed evidence.
- Added `slopscan.mjs`, a dependency-free source scanner, with tests and CI.

## 1.1

- Original skill: `SKILL.md`, 16 references, 6 engine guides and 4 checklists.
