---
name: character-motion
description: Makes characters, creatures and mascots move with weight instead of sliding or moving stiffly, covering walk cycles, weight shift, overlap, cloth, wing flaps, jumps and idles. Use when animating anything with a body in code or an engine, or when a walk looks robotic.
---
# Character motion

Stiff motion has one cause: every part starts, moves and stops together. Weight comes from parts disagreeing in time.

## Build in this order

Finish each layer before the next. A later layer cannot hide a broken earlier one.

1. **Walk cycle.** Feet alternate and a planted foot stays put. Drive the cycle by distance travelled, not by time: `phase += distance / strideLength`. That alone removes foot sliding. Add two-bone IK if the ground is uneven.
2. **Weight shift.** Hips move over the planted foot and drop slightly on contact, highest as the legs pass. The body bobs twice per full cycle and sways once.
3. **Counter-rotation.** Shoulders turn against the hips; arms swing opposite the legs. The head stays steadier than the chest.
4. **Secondary motion.** Hair, tail, ears, straps and sleeves lag the body, overshoot, then settle. Use a damped spring for each part, looser toward the tip.
5. **Anticipation and settle.** Crouch before a jump, squash on landing, recover. For player-controlled jumps keep the crouch under about 50 ms or play it after take-off, or the controls feel late.
6. **Cloth.** Try bones on springs first. Simulate only when cloth is the subject, with body colliders and a fixed time step.
7. **Idle.** Breathing, weight changes and glances at uneven intervals. A perfect loop reads as a machine.

## Starting values

| Part | Start at |
| --- | --- |
| Walk, steps per second | 1.6 to 2 for an adult; faster for small bodies, slower for giants |
| Vertical bob | 2 to 4% of height |
| Hip sway | 2 to 5 degrees |
| Follow-through delay per link | 40 to 90 ms |
| Spring damping ratio | 0.3 loose tail, 0.6 sleeve, 1 no overshoot |
| Jump anticipation, not player-controlled | 100 to 250 ms |

## By body

- **Big or heavy:** slower steps, longer settle, the ground reacts (dust, camera, sound).
- **Small:** quick steps, little sway, sudden stops.
- **Wings:** fast downstroke, slower upstroke; tips trail the shoulder; the membrane fills on the way down; the body rises on the downstroke.
- **Four legs:** pick a gait and look up its footfall order. A walk is not two people in a suit.
- **Vehicles:** lean into turns on two wheels and roll outward on four; pitch under braking; springs settle after bumps.
- **Mascots and robots:** choose one exaggerated trait, such as a delayed antenna or a rolling belly.

## Tells

Feet skating, arms and legs mirrored exactly, everything on the same sine wave, constant speed between poses, cloth passing through legs, a character facing backwards along its path.

## Check

Watch at quarter speed from the side: does a planted foot move? Watch in silhouette: can you read the action? Change walking speed mid-step and stop suddenly. Try turning and slopes. Report which of these you actually watched.
