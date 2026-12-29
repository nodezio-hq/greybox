---
name: game-feel
description: Tunes how a game responds, including jumps, acceleration, input buffering, hitstop, screen shake and follow camera, with starting values and frame-rate-safe formulas. Use when controls feel floaty, stiff, laggy or weightless, or hits have no impact.
---
# Game feel

Tune with effects off, on the core verb, one parameter at a time. Expose constants wherever the project keeps its tunables and write the units beside them.

## Starting values

These are places to begin tuning, not targets. The game's weight and genre decide the final number.

| Parameter | Start at | Too low / too high |
| --- | --- | --- |
| Input to first visible response | Same or next frame | n/a / feels laggy |
| Coyote time | 80 to 120 ms | Missed ledge jumps / jumping on air |
| Jump buffer | 100 to 150 ms | Eaten inputs / jumps you did not mean |
| Fall gravity versus rise gravity | 1.5 to 2.5 times | Floaty / slams down |
| Ground acceleration to full speed (snappy) | 50 to 120 ms | Robotic / slippery |
| Air control versus ground | 50 to 80% | Committed jumps / weightless |
| Hitstop, light / heavy | 30 to 60 / 80 to 150 ms | Weak hits / stutter |
| Attack telegraph, common enemy | 300 to 600 ms | Unfair / trivial |
| Invulnerability after damage | 500 to 1000 ms | Chain deaths / damage ignored |
| Shake duration, light / heavy | 80 to 150 / 200 to 400 ms | Unnoticed / nauseating |
| UI transition | 100 to 200 ms | Abrupt / sluggish |

Design jumps from what the designer wants, not from a gravity constant. For apex height `h` and time to apex `t`: `gravity = 2h / t²`, `jumpVelocity = 2h / t`.

## Frame-rate independence

`x = lerp(x, target, 0.1)` every frame gives a different game at 144 Hz. Use the time-based form:

```text
x = lerp(x, target, 1 - exp(-rate * dt))     rate in 1/s; 5 is loose, 15 is tight
v = v * exp(-drag * dt)                      instead of v *= 0.98
```

For physics or anything that must be repeatable, step at a fixed rate and interpolate only what is drawn:

```js
accumulator += Math.min(frameDt, 0.1);       // clamp, or a hitch causes a spiral
while (accumulator >= STEP) {
  previous.copy(current);
  simulate(STEP);
  accumulator -= STEP;
}
render(mix(previous, current, accumulator / STEP));
```

Capture one-shot presses when they happen and consume them in the simulation step. Reading "just pressed" only inside a fixed step can miss or repeat it, depending on the engine.

## Feedback ladder

Input acknowledged → anticipation → action → contact (hitstop, flash, sound) → consequence (knockback, number, state) → settle.

- Every action gets the first step. Only important ones climb the whole ladder.
- Sound does more for impact than particles do. Add it earlier than feels natural.
- Keep dealing damage, taking damage and success distinguishable with the picture blurred, and again with the sound off.
- Rank the events. If a coin pickup and a boss kill get the same shake, neither means anything.

## Camera

Follow, look-ahead, speed FOV and shake are in [camera](references/camera.md).

## Test

Rapid taps, opposite directions together, press during hitstop or pause, focus loss with a key held, touch cancel, and the same action at 30, 60 and 144 FPS. Compare distances and timings; they should match closely.
