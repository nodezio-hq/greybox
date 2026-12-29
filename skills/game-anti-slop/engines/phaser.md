# Phaser

Check the major version first; Phaser 2, 3 and 4 differ. Notes below are for the scene-based API of 3 and later.

## Common failures

- **State survives restart.** `scene.restart()` reuses the same scene object, so constructor and class-field values stay. Set run state in `init()`.
- **Listeners pile up.** Clean up listeners on the game, registry, window or other scenes with `this.events.once('shutdown', ...)`. The scene's own timers, tweens and input are cleared for you.
- **Delta misuse.** `update(time, delta)` is in milliseconds. Arcade velocity is already pixels per second; do not multiply it by delta.
- **Blurry pixel art.** Set `pixelArt: true`, use whole-number zoom, and keep one texel size.
- **Endless bullets.** Use a group with `maxSize`, `get()` and `killAndHide()`, and disable the body when recycling.
- **Input setup inside `update`.** Create cursors and keys once in `create()`.
- **Wrong physics.** Arcade for platformers and shooters; Matter only when rotation and stacking are the game.

## Feel

Arcade bodies are full sprite size by default. Shrink the player's hurtbox slightly and be generous with pickups. `body.blocked.down` or `body.onFloor()` plus a timestamp gives coyote time.

## Tells

The sky, star and dude tutorial layout; the `0x000000` stage with `Arial` score text at 16,16; single-frame sprites sliding about.

Test: restart ten times, resize with the Scale Manager, orientation change, touch cancel, tab switch.
