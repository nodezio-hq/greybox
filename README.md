# game-anti-slop

A skill for Claude Code that keeps games from coming out as generic AI output: the capsule on a grid, the purple bloom, the floaty jump, "Embark on your journey through Aetheria".

It works for 2D and 3D, with guides for Three.js, Babylon.js, Phaser, Godot, Unity and Unreal. It pushes the agent to make decisions about the game before adding effects to it.

## What it does

Every feature, asset and line of text has to pass three tests:

- **Swap:** could this drop unchanged into an unrelated game? Then it is a default, not a decision.
- **Mute:** is the core action still interesting with bloom, shake and music off?
- **Proof:** has it been seen working in the running game? If not, the agent has to say so.

Neon, cubes and purple are allowed. They just need a reason.

| Included | |
| --- | --- |
| [Slop catalog](skills/game-anti-slop/references/anti-patterns.md) | 40 tells with fixes: play, feel, honesty, look, text, tech |
| [Starting values](skills/game-anti-slop/references/game-feel.md) | Coyote time, jump buffer, hitstop, shake and more, with what too low and too high feel like |
| [Genres](skills/game-anti-slop/references/genres.md) | What 17 genres must get right first |
| [Audit format](skills/game-anti-slop/references/audit.md) | At most seven findings, with evidence and what to keep |
| [Engine guides](skills/game-anti-slop/engines/) | The mistakes specific to each engine |
| [Scanner](skills/game-anti-slop/scripts/slopscan.mjs) | Finds tells in source code |

## Install

As a plugin, inside Claude Code:

```text
/plugin marketplace add lexyerresta/game-anti-slop
/plugin install game-anti-slop@game-anti-slop
```

From a local clone, use the path to the clone in the first command instead.

Or copy only the skill folder:

```bash
cp -r skills/game-anti-slop ~/.claude/skills/
```

## Use

The skill loads by itself when you work on a game. You can also ask directly:

- "Audit this game. Does it look AI-made?"
- "The jump feels floaty, fix it without adding effects."
- "Make a small Phaser game about a night-shift tram driver."

## Scanner

It needs Node 18 or later, has no dependencies, and only reads files.

```bash
node skills/game-anti-slop/scripts/slopscan.mjs path/to/game
```

```text
HIGH   frame-step [F6]  game.js:13
       if (keys.KeyD) player.position.x += 0.1;
       Constant step. If this runs every frame, speed follows the refresh rate; multiply by delta time.
```

`--json` prints JSON, `--fail-on high` returns exit code 1 for CI, and `--rules` lists every rule. Silence a line with `// slop-ignore: frame-step reason`.

It matches patterns; it does not understand the game. Expect some false positives, and do not read a clean scan as a good game. JavaScript and TypeScript have the most rules, Unity C# and GDScript have fewer, and Unreal C++ has only a handful. Blueprints, scenes and shaders are not scanned.

## Development

```bash
node --test tests/slopscan.test.mjs tests/skill.test.mjs
```

The tests cover the scanner, links between guides, and whether each scanner rule points at a real catalog entry. Changes are in the [changelog](CHANGELOG.md).
