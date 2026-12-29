---
name: audit-game
description: Audits a game for generic, dishonest or broken parts and reports at most seven findings with evidence. Includes a catalog of 40 slop tells and a source scanner. Use for "review my game", "does this look AI-made?", "why is this boring?" or before a release.
---
# Audit a game

Goal: tell the user the few things that most hold this game back, with evidence, in the order they should fix them.

## Steps

1. **Play it.** Run the game and complete or fail one loop. If you cannot run it, say so at the top and mark every play or feel judgement as "from code, not played".
2. **Time the opening.** Seconds from launch to first control, first meaningful decision and first failure; seconds from failure back to control.
3. **Mute it.** With effects off or ignored, is the core verb still interesting?
4. **Look at a gameplay frame**, not the title screen. Shrink it to thumbnail size: can you still find the player, the threat and the goal?
5. **Break it.** Mash inputs, hold opposite directions, lose focus mid-press, resize, pause during an effect, restart ten times.
6. **Scan the source** (below), then open each hit and drop the false ones.
7. **Match findings** to IDs in the [slop catalog](references/slop-catalog.md). Something wrong without an ID is still a finding.

## Scanner

`scripts/slopscan.mjs`, in this skill's folder, finds tells visible in source: motion tied to frame rate, input read in the wrong loop, fake FPS counters, bloom on everything, stock fantasy text. It needs Node 18 or later, has no dependencies and only reads files.

```bash
node <skill-dir>/scripts/slopscan.mjs <game-dir>
```

Each hit is a lead, not a verdict. A clean scan says nothing about whether the game is fun. If Node is missing, skip it and say so.

## Severity

- **Blocker:** loop cannot be completed, input lost, crash, progress lost, or a false claim shown to players.
- **Major:** a typical player would notice in the first five minutes and enjoy the game less.
- **Minor:** noticeable only when looking for it.
- **Taste:** you would choose differently, but the current choice is coherent. Label it as taste.

## Report

Lead with a two-sentence verdict. Then at most seven findings; group or drop the rest. A list of forty small notes is slop as well.

```markdown
**Verdict:** The dash is good and the arena isn't: every fight plays the same because
nothing in the room matters. Played 3 runs in Chrome on desktop; touch not tested.

| # | Severity | ID | Finding | Evidence | Fix |
|---|----------|----|---------|----------|-----|
| 1 | Major | P3 | Circling the wall beats every wave | Won 3/3 runs without dashing | Add a threat that covers the wall |
| 2 | Major | F6 | Enemies are faster on high-refresh screens | enemy.js:41 adds a constant each frame | Multiply by delta |

**Keep:** dash timing, the two-color palette, instant restart.
**Not checked:** audio (no output device), mobile.
**Fix first:** 2, then 1, because tuning the arena is pointless while speed varies.
```

Always include **Keep**. It stops the next pass from sanding off what works.

Do not give a numeric score unless asked; it suggests a precision the audit does not have.
