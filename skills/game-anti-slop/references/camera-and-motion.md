# Camera and motion
A camera communicates direction and preserves control. Choose view constraints for genre: third-person follow, top-down overview, static framing, side-scrolling dead zones, first-person head motion, or isometric.
- Driving: use spring-damped follow and look-ahead, speed-related FOV with clamped smooth response, slight turn lag and optional surface vibration. Avoid detached player, wildly oscillating FOV and sudden clipping.
- Platformer/action: use dead zone/look-ahead tuned to reveal landing spaces and threats, clamp to level, allow collision recovery where relevant. For fixed cameras, keep objectives in bounds and avoid hiding player.
- Interpolate presentation, not gameplay state; ensure camera switching, teleport and restart reset internal springs. Frame-rate-independent smoothing prevents sluggish or unstable feel.
- Test rapid reversals, tight corners, near walls, small screens, reduced-motion mode and low frame rate. Keep HUD stable. Respect user comfort over cinematic exaggeration.
