---
name: effect-stack
description: Adds rendering effects to a working 3D or 2D scene one at a time, in an order that works, each with an on/off switch and a reason. Covers textures, reflections, bloom, fog, weather, shadows, particles and grading. Use for visual upgrades, "make it look realistic" or atmosphere.
---
# Effect stack

Effects are the last layer. If the scene is dull in plain light, or the game has no goal, stop and fix that first; bloom will only make it a shinier dull thing.

## Contract

- **One effect per step.** Look at the result before the next one.
- **Behavior is frozen.** Speed, rules, hitboxes and controls do not change.
- **Every effect has a switch** in a debug panel, plus an "all off". If nobody can tell on from off during play, delete it.
- **Every effect has a sentence:** what it tells or makes the viewer feel in this scene.
- **Every effect has a cost,** measured, and a cheaper fallback.

## Order

Each step depends on the ones above it. Skip any the scene does not need; most scenes want three to five.

1. **Form and quantity.** Silhouettes, variation, enough objects. See the `procedural-world` skill.
2. **Light direction.** One dominant source, then fill. [Lighting and shadows](references/lighting-and-shadows.md)
3. **Surfaces.** Color, roughness and normal detail at the right scale. [Materials](references/materials-and-textures.md)
4. **Grounding.** Soft shadows and contact darkening, so things stand on the floor.
5. **Reflection.** Only where a surface is wet, polished or metallic. [Reflections](references/reflections.md)
6. **Air.** Distance haze, fog, light beams.
7. **Emission.** Things that glow, and the light they cast. Then bloom, on those things only.
8. **Weather and particles.** With contact: splashes where rain lands, dust where wheels touch. [Particles](references/particles-and-vfx.md)
9. **Grade.** Exposure, contrast, a small color shift. [Post-processing](references/post-processing.md)
10. **Fit the device.** Scale resolution and counts automatically when frame time slips. See `make-it-smooth`.

If a phone is the target, set the frame budget before step 2, not after step 9.

## Starter recipes

| Scene | Steps that carry it | Leave out |
| --- | --- | --- |
| Wet city night | Practical lights, dark rough asphalt with smooth puddles, reflection in puddles, thin fog, bloom on signs | Mirror roads, grain |
| Volcano or fire | Haze that shifts color with distance, light from below, embers with gravity, smoke that hides things | Bloom on rock |
| Hot food close-up | Backlit steam, wet highlights, slight translucency, shallow focus | Vignette, haze |
| Speed | Near objects rushing past, FOV widening, edge blur, dust from the wheels, sound | Constant shake |
| Snow or dust | Ground build-up, softer contrast, muffled palette, slow particles | Lens flare |
| Flat 2D | Layered parallax, one light tint per layer, few well-timed particles | PBR anything |

## When it looks wrong

- **Too much:** switch everything off, then on in order; the first one that hurts is the culprit.
- **Too weak:** double it, look, halve the difference. Small nudges waste rounds.
- **Muddy:** usually fog plus bloom plus grade all lifting the blacks. Keep one.
- **Fake:** light sources and shadows disagree, or an emissive thing lights nothing around it.

## Report

List each effect, its reason, its measured cost and its fallback. Say which device it was measured on, and which were not tested.
