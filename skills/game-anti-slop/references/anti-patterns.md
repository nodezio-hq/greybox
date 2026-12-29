# Slop catalog

Each entry is a tell, why it reads as slop, and the fix. Use the IDs in audits. A tell is a prompt to look, not proof: if the game chose it for a reason you can state, keep it.

Fix in this order: **play → feel → honesty → look → text → tech polish**. Effects never repair a broken loop.

## Play

| ID | Tell | Fix |
| --- | --- | --- |
| P1 | **Tech demo.** You can move and look, but nothing is at stake. | Add one goal, one pressure and one way to fail. In a sandbox, add things that respond to each other. |
| P2 | **Collect-a-thon by default.** Glowing orbs, score +10, no choice involved. | Make collecting cost something: risk, time, position or a competing use. |
| P3 | **One right answer.** Holding fire or walking forward always works. | Add a situation where that habit loses. Cut options nobody would pick. |
| P4 | **Difficulty is only bigger numbers.** Enemies gain health and speed forever. | Combine known threats in new ways. Change the space, not just the stats. |
| P5 | **Feature confetti.** Inventory, crafting, XP and skill tree around a dull verb. | Cut back to the contract. Add a system only when the loop asks for it. |
| P6 | **Unfair death.** Offscreen hits, no wind-up, spawns on top of the player. | Telegraph before damage. Never spawn in view or within reaction distance. |
| P7 | **Slow retry.** Death leads to a fade, a menu, a click and a load. | Return control in under about 2 seconds in action games, on one input. |
| P8 | **Upgrade fog.** "+5% damage" choices nobody can feel. | Fewer upgrades, each changing how you play. |

## Feel

| ID | Tell | Fix |
| --- | --- | --- |
| F1 | **Floaty jump.** Symmetric arc, low gravity, long hang. | Higher gravity, stronger on the way down, variable height on release. |
| F2 | **Ice or tank movement.** Constant velocity or endless sliding by accident. | Author acceleration, braking and turn rate separately. |
| F3 | **Eaten inputs.** Jump pressed a frame early or late does nothing. | Buffer inputs; add coyote time. |
| F4 | **Silent hits.** Health drops and nothing else happens. | Use the feedback ladder in [game feel](game-feel.md). |
| F5 | **Shake on everything.** | Reserve shake for a few events a minute; scale it by importance. |
| F6 | **Frame-rate physics.** Runs faster at 144 Hz. | Time-based motion or fixed steps; exponential smoothing with delta time. |
| F7 | **Linear tweens everywhere.** | Ease by meaning: fast out for responses, slow in for anticipation. |

## Honesty

| ID | Tell | Fix |
| --- | --- | --- |
| H1 | **Dead controls.** Settings, Shop or Multiplayer that do nothing. | Implement or remove. |
| H2 | **Theatre.** Random loading bars, fake player counts, hardcoded "60 FPS". | Show real values or nothing. |
| H3 | **Claimed, not checked.** "Fully polished, runs at 60 FPS" with no run behind it. | Report what was run, where, and what was not. |
| H4 | **Quality preset that changes a label.** | Verify each tier changes measured cost and the picture. |
| H5 | **Restart by page reload**, hiding leaked state. | A real reset path; test it ten times in a row. |

## Look

| ID | Tell | Fix |
| --- | --- | --- |
| L1 | **Default neon.** Purple-to-cyan gradient, dark void, grid floor, glow. | Take the palette from a place, material, era or print process in the contract. |
| L2 | **Bloom as art direction.** Threshold near zero, everything smears. | Fix light values first; only named emissive things bloom. |
| L3 | **Primitive soup.** Untouched cubes, capsules and spheres in default grey. | Pick a shape language and break silhouettes, or commit fully to abstraction with strict rules. |
| L4 | **Even scatter.** Same trees and rocks, random rotation, uniform density. | Clusters, clearings, landmarks, and a reason for each group. |
| L5 | **Kitbash clash.** Pixel sprites, smooth gradients, emoji and PBR together. | One texel density, one edge treatment, one light logic. |
| L6 | **No hierarchy.** Everything saturated, moving and outlined. | Player first, threat second, goal third; the background loses contrast. |
| L7 | **Glass-card HUD.** Rounded translucent web cards over the world. | A HUD made of the game's own materials, or a plain one that gets out of the way. |
| L8 | **Stock title screen.** Centered glowing name, floating particles, three pill buttons. | Show the game's world or its verb behind the title; let the player start at once. |
| L9 | **Genre font by reflex.** Orbitron for space, a pixel font for "retro". | Choose type for the setting; check digits and small sizes. |

## Text

See [writing](writing.md).

| ID | Tell | Fix |
| --- | --- | --- |
| T1 | **Stock names.** Elara, Lumina, Aetheria, "Shadow Realm", "Crystal of Power". | Names from this setting's language, trade or geography. |
| T2 | **Trailer voice.** "Embark on an epic journey", "ancient evil awakens". | Say the concrete situation or say nothing. |
| T3 | **Wall-of-text tutorial.** | Teach by the first obstacle; prompt only when the action is needed. |
| T4 | **Flavor with no information.** | Item text states effect first, voice second. |

## Tech

| ID | Tell | Fix |
| --- | --- | --- |
| C1 | **Leaks on restart.** Listeners, timers, buffers and pools survive. | One owner per resource; tear down on scene exit. |
| C2 | **Unbounded spawns.** | Cap, cull and pool. |
| C3 | **Allocation in the hot loop.** | Reuse scratch objects; measure GC spikes. |
| C4 | **God file.** Input, rules, rendering and UI tangled together. | Separate rules from presentation once a second system needs it, not before. |
| C5 | **Speculative architecture.** Event bus, ECS and service locator for Pong. | Delete until each layer has two real users. |
| C6 | **Idle benchmark.** FPS measured on the title screen. | Measure the busiest real scene; see [performance](performance.md). |
| C7 | **Keeps running when hidden**, or loses held keys on focus loss. | Pause and clear input on blur or visibility change. |
