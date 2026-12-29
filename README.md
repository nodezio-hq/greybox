# greybox

Twelve Claude Code skills for games, 3D scenes and other things people play with.

[Website](https://greybox.nodezio.com) · [Bahasa Indonesia](README.id.md)

In game development, a greybox is a level built from plain grey shapes, played and fixed before anyone makes it pretty. These skills make Claude work that way: get it playable, get it feeling right, then decorate with a reason. It is a cure for the usual AI result, which is purple bloom over a game with nothing to do.

## The skills

| Skill | What it does | Try saying |
| --- | --- | --- |
| [build-game](skills/build-game/SKILL.md) | Plans and builds a playable game: one full loop first, looks later. Has guides for 17 genres and 6 engines. | "Make a small Phaser game about a night-shift tram driver." |
| [game-feel](skills/game-feel/SKILL.md) | Tunes jumps, steering, hits, shake and camera, with starting values. | "The jump feels floaty. Fix it without adding effects." |
| [character-motion](skills/character-motion/SKILL.md) | Gives walks, wings, tails and cloth real weight. | "My mascot walks like a robot." |
| [touch-interactions](skills/touch-interactions/SKILL.md) | Builds swipe, hold, drag and pinch that work with a finger. | "Dragging cards fights with scrolling." |
| [visual-vocabulary](skills/visual-vocabulary/SKILL.md) | Turns "make it cooler" into exact terms for light, camera, style and material. | "Make this scene more cinematic." |
| [effect-stack](skills/effect-stack/SKILL.md) | Adds effects one at a time, in order, each with a switch and a reason. | "Add rain and wet asphalt to my street." |
| [build-3d-scene](skills/build-3d-scene/SKILL.md) | Builds cutaways, miniatures and product viewers from an idea or a photo. | "Show how a lever rice cooker works, cut in half." |
| [procedural-world](skills/procedural-world/SKILL.md) | Generates towns, forests and levels that look placed by someone. | "Generate a street of shophouses, all different." |
| [name-that-effect](skills/name-that-effect/SKILL.md) | Names the techniques in a screenshot and marks what is a guess. | "How was this shot made? Do it in my scene." |
| [make-it-smooth](skills/make-it-smooth/SKILL.md) | Finds the bottleneck and speeds things up without changing the look. | "It stutters on my phone." |
| [audit-game](skills/audit-game/SKILL.md) | Reviews a game with evidence. Has a catalog of 40 slop tells and a code scanner. | "Does this game look AI-made?" |
| [fresh-eyes](skills/fresh-eyes/SKILL.md) | Gets a cold second opinion, then checks each note before fixing. | "Review this like someone seeing it for the first time." |

Each skill loads by itself when the work calls for it. They also work alone, so you can copy only the ones you want.

## Install

Inside Claude Code:

```text
/plugin marketplace add nodezio-hq/greybox
/plugin install greybox@greybox
```

Or copy folders from a clone:

```bash
cp -r skills/game-feel ~/.claude/skills/
```

## Three tests they share

- **Swap:** could this drop unchanged into an unrelated project? Then it is a default, not a decision.
- **Mute:** is it still interesting with the effects off?
- **Proof:** has it been seen working? If not, Claude has to say so.

Neon, cubes and purple are allowed. They just need a reason.

## Token cost

Claude always sees the twelve short descriptions, roughly 800 tokens together. A skill's instructions load only when used, usually 400 to 2,000 tokens, and its reference files only when needed. These are estimates at four characters per token.

## Scanner

`audit-game` includes a source scanner. It needs Node 18 or later, has no dependencies, and only reads files.

```bash
node skills/audit-game/scripts/slopscan.mjs path/to/game
```

```text
HIGH   frame-step [F6]  game.js:13
       if (keys.KeyD) player.position.x += 0.1;
       Constant step. If this runs every frame, speed follows the refresh rate; multiply by delta time.
```

`--json` prints JSON, `--fail-on high` returns exit code 1 for CI, and `--rules` lists every rule. Silence a line with `// slop-ignore: frame-step reason`.

It matches patterns; it does not understand the game. Expect some false positives, and do not read a clean scan as a good game. JavaScript and TypeScript have the most rules, Unity C# and GDScript fewer, and Unreal C++ only a handful.

## Limits

The scanner and the packaging are tested. The skills' effect on finished games has not been measured yet.

## Development

```bash
node --test tests/slopscan.test.mjs tests/skill.test.mjs
sh deploy/deploy.sh    # publishes site/ to the server
```

## Credits

Several topics here, such as naming light and camera techniques, layering effects one by one and reviewing in a new chat, were inspired by the prompt collection at [mrcreate.studio](https://mrcreate.studio/perintah/). The text in this repository is our own. For web interfaces rather than games and 3D, see [slopvax](https://github.com/nodezio-hq/slopvax).

## License

[MIT](LICENSE)
