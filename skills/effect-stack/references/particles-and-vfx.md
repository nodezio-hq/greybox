# Particles and VFX
Design event cues with a beginning, peak, decay, clear origin, and tight lifetime. Effects reinforce player feedback or atmosphere; they must not conceal game state.
- Weather recipe: bounded camera-local rain volume or batched GPU particles; streak orientation follows wind/relative motion; ground splashes where surfaces are relevant; wheel spray tied to contact and speed; puddle ripples avoid unbounded emitters. Keep weather separate from simulation unless weather changes rules intentionally.
- Impact recipe: directional burst, short readable silhouette, impact sound and optional restrained shake. Avoid excessive effects on repeated minor hits.
- Pool bursts and reuse buffers; cap particles, emission, lifespan and transparent overdraw. Distinguish low tiers using density/resolution, not changing collision or hazard signaling.
- Test repeated triggers, pause/resume, scene reload and worst-case simultaneous events. Confirm no particle accumulation or visible leaks over sustained play.

## Starting points

- Impact: 6 to 12 particles lasting 150 to 400 ms, thrown along the hit direction. Shape and direction matter more than count.
- Layer one clear shape (flash or ring, 50 to 100 ms), then debris, then residue. Drop the last layers first on low tiers.
- Size and opacity should ease to nothing. Particles that pop out of existence look broken.
- Give each effect one color from the palette's role list, so a red burst always means the same thing.

**Tells:** round soft dots for every event, permanent ambient sparkles with no source, confetti for minor actions, additive blending on a bright scene.
