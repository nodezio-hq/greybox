---
name: game-anti-slop
description: Build, audit, polish, and optimize playable games across genres and engines. Use when designing or implementing gameplay, game feel, world generation, cohesive art, rendering, UI, audio, accessibility, or measured performance in 2D or 3D games.
---
# Game Anti-Slop

Ship an intentionally designed playable experience, not a generic technical demo. Quality is the fit between mechanics, art direction, controls, platform, and performance. A well-made pixel platformer can be better than a photorealistic prototype.

## Route the request

- **New game:** inspect the project first; select the engine only if none exists. Establish player verbs, target audience/device, camera, art direction, and smallest playable loop. Build a vertical slice before expanding.
- **Existing game:** reproduce actual play and preserve established mechanics, assets, save schema and controls. Audit the specific problem; change only what helps it. Record baseline and compare before/after.
- **Visual polish:** preserve simulation and game rules. Inspect a representative scene in play, establish a target look, choose techniques with visible benefit, validate on relevant quality tiers.
- **Optimization:** measure a baseline before changing anything. Identify CPU/GPU bottleneck before choosing remedies; verify gameplay remains equivalent.
- **Design-only request:** provide design decisions or review findings; do not silently start implementation.

## Work in gates

1. **Define:** write a concise experience contract: goal, repeated action, meaningful decision, challenge/reward, success/failure, one sentence art direction, platform, input and target frame time.
2. **Make playable:** implement one complete gameplay loop, including relevant state transitions, feedback and restart. Use temporary assets only deliberately while tuning.
3. **Make distinctive:** choose two or three motifs tied to the game fantasy; establish silhouette, palette, scale, hierarchy and motion language. Do not substitute bloom, gradients, or procedural clutter for design.
4. **Make responsive:** tune timing and control by playing. Add effects only when they communicate events or support the world. Test pause/resume, resize, device controls and settings as applicable.
5. **Make sustainable:** measure representative scenes. Scale visual quality without changing collisions, game rules, accessibility, or difficulty. Avoid speculative optimization.
6. **Verify:** run existing build, static checks, tests and playable scenario(s). Inspect gameplay screenshots or runtime when available. Record action, expected result, actual result, and limitations. Fix important regressions first.

For implementation requests, work through phases autonomously within the requested scope; pause for genuine blockers or required authorization. Prefer small reversible increments and preserve unrelated work. For long projects append a concise PROGRESS.md with baseline, completed changes, test evidence, blockers and next step. Do not fabricate passing tests, FPS, assets, or playable features.

## Read only relevant references

- Core loop and pacing: [gameplay design](references/gameplay-design.md); input, timing and feedback: [game feel](references/game-feel.md).
- Mood, composition, texture and stylization: [visual direction](references/visual-direction.md); world generation: [procedural generation](references/procedural-generation.md).
- 3D rendering: [materials](references/materials-and-textures.md), [lighting/shadows](references/lighting-and-shadows.md), [reflections](references/reflections.md). Grading, bloom and tone mapping: [post-processing](references/post-processing.md).
- Motion, weather, impact and effects: [particles/VFX](references/particles-and-vfx.md), [camera/motion](references/camera-and-motion.md).
- Sound and HUD: [audio](references/audio-design.md), [UI/UX](references/ui-ux.md).
- Execution and repair: [architecture](references/architecture.md), [performance](references/performance.md), [testing](references/testing-and-validation.md), [anti-patterns](references/anti-patterns.md).
- Read one matching engine guide: [Three.js](engines/threejs.md), [Babylon.js](engines/babylonjs.md), [Godot](engines/godot.md), [Unity](engines/unity.md), [Unreal](engines/unreal.md), [Phaser](engines/phaser.md). Other engines are valid; map concepts to installed APIs instead of migrating.
- Final gates: [gameplay](checklists/gameplay-quality.md), [visual](checklists/visual-quality.md), [performance](checklists/performance-budget.md), [release](checklists/release-readiness.md). Use the subset relevant to the task.

## Non-negotiable quality

Never claim an effect or feature works merely because code exists. No fake settings, unlabeled placeholders presented as finished work, fabricated benchmarks, unbounded spawning or needless dependencies. Gameplay-first does not mean ignoring accessibility: preserve readability, input options and reduce intense motion/flashing on request. Use assets you have rights to use; never require copying another game's distinctive assets or music. Match each technique to the intended style, not to a mandatory effects checklist.
