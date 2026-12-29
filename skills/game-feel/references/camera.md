# Camera and motion
A camera communicates direction and preserves control. Choose view constraints for genre: third-person follow, top-down overview, static framing, side-scrolling dead zones, first-person head motion, or isometric.
- Driving: use spring-damped follow and look-ahead, speed-related FOV with clamped smooth response, slight turn lag and optional surface vibration. Avoid detached player, wildly oscillating FOV and sudden clipping.
- Platformer/action: use dead zone/look-ahead tuned to reveal landing spaces and threats, clamp to level, allow collision recovery where relevant. For fixed cameras, keep objectives in bounds and avoid hiding player.
- Interpolate presentation, not gameplay state; ensure camera switching, teleport and restart reset internal springs. Frame-rate-independent smoothing prevents sluggish or unstable feel.
- Test rapid reversals, tight corners, near walls, small screens, reduced-motion mode and low frame rate. Keep HUD stable. Respect user comfort over cinematic exaggeration.

## Starting points

- Smooth with `1 - exp(-rate * dt)`, never a constant per-frame factor. See the formulas in [game feel](../SKILL.md).
- Look-ahead: roughly 10 to 20% of screen width in the direction of travel, eased when direction flips.
- FOV kick with speed: up to about 10 degrees, slower to return than to rise.
- Shake: store one trauma value from 0 to 1, offset by trauma squared times smooth noise, and decay over time. This stops stacked events from adding up without limit. Prefer slight rotation in 2D and small positional shake in 3D.
- Apply shake as an offset after follow is solved, so it never feeds back into the follow position. Multiply by the player's shake setting.
- Move the camera in the same phase as the interpolated target (late update or after physics interpolation). A mismatch is the usual cause of "the player jitters".
