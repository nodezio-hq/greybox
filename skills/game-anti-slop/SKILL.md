---
name: game-anti-slop
description: Stops games from looking, playing and reading like generic AI output. Use when building, designing, auditing, polishing or optimizing a playable game in 2D or 3D with any engine (Three.js, Babylon.js, Phaser, Godot, Unity, Unreal, plain canvas), including gameplay, game feel, levels, art direction, rendering, HUD, audio, game text, accessibility and performance. Also use when a game "feels floaty", "looks AI-made", "looks like a tech demo", "is boring", "has no juice" or "runs slow".
---
# Game Anti-Slop

Game slop is what comes out when nobody made a decision: a capsule on a grid, purple bloom, a score that goes up, "Embark on your journey". It runs, and nobody plays it twice.

The cure is decisions, not effects. A tight pixel platformer beats a photorealistic prototype. Quality is the fit between mechanics, art direction, controls, platform and performance.

## The three tests

Apply these to every feature, asset and line of text before keeping it.

1. **Swap test.** Could this drop unchanged into an unrelated game? Then it is a default, not a decision. Tie it to this game or cut it.
2. **Mute test.** Turn off bloom, particles, shake and music. If the core action stops being interesting, fix the action first.
3. **Proof test.** Have you seen it work in the running game? If not, say "not verified". Code that exists is not a feature that works.

A default chosen on purpose is fine. Minimal cubes, neon and purple are all legitimate when the game's idea calls for them. The catalog flags reflexes, not styles.

## Route the request

- **New game:** inspect the project first; pick an engine only if none exists. Follow the gates below and build one vertical slice before expanding.
- **Existing game:** reproduce actual play. Preserve mechanics, assets, save schema and controls. Change only what the request needs, and compare before and after.
- **Audit ("does this look AI-made?", "review my game"):** follow [audit](references/audit.md). Report findings; do not edit unless asked.
- **Feels bad:** start with [game feel](references/game-feel.md), and measure input-to-response before adding any effect.
- **Visual polish:** leave simulation and rules alone. Judge a representative scene in play, at the real camera distance.
- **Optimization:** measure first, name the bottleneck (CPU, GPU, memory, streaming), then choose the remedy.
- **Design only:** deliver decisions or findings; do not start implementing.

## Work in gates

Do not start a gate while the one before it is failing.

1. **Define.** Write the experience contract (below). If a line could describe a hundred other games, rewrite it.
2. **Make playable.** One full loop with ugly shapes: start, act, succeed or fail, restart. No menus, bloom or lore yet.
3. **Make it feel right.** Tune the core verb until it is satisfying with effects off. This is where most of the time should go.
4. **Make distinctive.** Two or three motifs from the fantasy; then silhouette, palette, scale, motion and sound that follow from them.
5. **Make sustainable.** Measure the worst representative scene. Scale visuals only; never collisions, rules, difficulty or accessibility.
6. **Verify.** Run the build, tests and [scanner](#scanner). Play the loop. Look at screenshots. Report action, expected, actual and what stayed untested.

### Experience contract

```text
Fantasy:      who the player is, in a concrete situation
Core verb:    the one action repeated hundreds of times
Decision:     the choice that verb forces, and what each option costs
Pressure:     what makes waiting or repeating the same choice wrong
Fail/recover: how a run goes wrong, and how fast the player is back in
Look:         one sentence naming a specific reference, place, material or era
Not doing:    three obvious things this game deliberately leaves out
Target:       device, input, frame time
```

Weak: "Explore a mysterious world and defeat enemies in a stylized low-poly look."
Strong: "Night-shift tram driver. Verb: brake. Early braking is safe but loses the timetable; late braking throws standing passengers. Look: wet sodium-lit concrete, 1980s Eastern European signage. No combat, no upgrades, no open world."

If the user gave little direction, propose one contract with your reasoning and continue. Do not send a questionnaire.

## Spend effort where it shows

Most cost comes from rework, not from planning.

- **Plan whole, build in stages.** Settle the contract and the full feature list first, so later stages do not undo earlier ones. Then group the gates into three or four stages: core verb, full loop, look and sound, polish.
- **Stop only for what a person must feel or decide.** The main stop is after the core verb is playable: say how to run it and what to judge. If the user asked for the whole game in one go, continue and list what still needs their hands. Small tasks need no stages.
- **Batch what is checked together.** Rules, scoring and restart can land in one pass. Keep a change separate when the next one depends on how it feels.
- **Edit, don't rewrite.** Change the affected lines. Do not reprint whole files, or re-read ones that have not changed.
- **Cheapest check first.** Tests and scanner, then console errors, then one gameplay screenshot per visual change. Never skip playing the loop to save tokens.
- **Put tunables in one place** with units, so the user can adjust speed or jump height without another prompt.
- **Two failed fixes means stop guessing.** Reproduce it, log the actual values, then change code.
- **Leave a handoff on multi-stage work.** Keep a PROGRESS.md under about 40 lines: contract, done, evidence, blocked, next. A fresh session can then continue without the old chat.

## Read only what the task needs

| Task | Read |
| --- | --- |
| Find or name slop | [anti-patterns](references/anti-patterns.md) |
| Audit a game | [audit](references/audit.md) |
| Core loop, difficulty, levels | [gameplay design](references/gameplay-design.md), [genres](references/genres.md) |
| Controls, impact, timing | [game feel](references/game-feel.md), [camera and motion](references/camera-and-motion.md) |
| Art direction | [visual direction](references/visual-direction.md) |
| 3D rendering | [materials](references/materials-and-textures.md), [lighting and shadows](references/lighting-and-shadows.md), [reflections](references/reflections.md), [post-processing](references/post-processing.md) |
| Effects and weather | [particles and VFX](references/particles-and-vfx.md) |
| Generated worlds | [procedural generation](references/procedural-generation.md) |
| HUD, menus, onboarding | [UI and UX](references/ui-ux.md), [accessibility](references/accessibility.md) |
| Names, dialogue, item text | [writing](references/writing.md) |
| Sound | [audio](references/audio-design.md) |
| Code structure, speed, testing | [architecture](references/architecture.md), [performance](references/performance.md), [testing](references/testing-and-validation.md) |

Read one engine guide, the one the project uses: [Three.js](engines/threejs.md), [Babylon.js](engines/babylonjs.md), [Phaser](engines/phaser.md), [Godot](engines/godot.md), [Unity](engines/unity.md), [Unreal](engines/unreal.md). For any other engine, map the ideas to its API; do not migrate.

Before calling work done, run the matching gate: [gameplay](checklists/gameplay-quality.md), [visual](checklists/visual-quality.md), [performance](checklists/performance-budget.md), [release](checklists/release-readiness.md).

## Scanner

`scripts/slopscan.mjs`, in this skill's folder, finds tells that are visible in source: frame-rate-dependent motion, input read in the wrong loop, fake FPS counters, bloom on everything, stock fantasy text. It needs Node 18 or later and has no dependencies. It only reads files.

```bash
node <skill-dir>/scripts/slopscan.mjs <game-dir>
```

Each hit is a lead, not a verdict: open the line and judge it. A clean scan says nothing about whether the game is fun. If Node is missing, skip it and say so.

## Rules that do not bend

- Never invent FPS numbers, test results, playtests, assets or features. Write "not measured" or "not verified".
- No control, setting or progress bar that does nothing. Wire it up or remove it.
- Label placeholders as placeholders, in the game's notes and in your report.
- Every spawner has a cap, and everything spawned has a way to leave.
- Ship reduced shake and flash options with the effect itself, not later on request.
- Use only assets and audio the project has rights to. Do not copy another game's characters, music or distinctive art.
- Stay in scope. Ask before engine migrations, new dependencies, save-format changes or deploys.
