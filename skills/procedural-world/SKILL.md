---
name: procedural-world
description: Generates terrain, streets, towns, forests and levels from rules so they look placed by someone, and stay navigable and fast. Use for city or landscape scenes, random levels, or thousands of repeated objects.
---
# Procedural world
Begin with authored rules and a seeded layout; use randomization within meaningful constraints.
- Separate structure (paths, spawn, traversal, objectives) from dressing. Construct navigable layout first; reject overlaps, impossible routes, unreachable objectives and unsafe spawn points. Cap retries with a valid fallback.
- Repeated 3D static objects: prototype shared geometry/material, use instancing where it improves measured draw calls, group by chunk and material. Avoid one giant batch when culling becomes ineffective. Vary transforms, color and controlled age/wear; preserve collision geometry and scale.
- For 2D use tilemaps, atlas batches and authored tile adjacency rules. For open worlds stream deterministic chunks; derive seeds from world coordinates, preserve persistent changes, dispose unloaded resources.
- Budget object count, LOD distance, spawn rate and memory. Pool short-lived entities; don't pool permanent assets pointlessly.
- Test repeatability with same seed, variation with another seed, boundaries/chunk seams, backtracking and minimum/maximum density. No effect toggle may silently remove collision-bearing objects.

## Making it feel authored

- Same noise, same density, everywhere equals nowhere. Give regions identity through a dominant feature, a palette shift and a rule only they break.
- Place landmarks first, then paths between them, then clusters, then scatter. Leave clearings.
- Use minimum-distance sampling (Poisson disk) instead of plain random positions for scatter.
- Prefer a shuffled bag or weighted draw without replacement to independent rolls, which produce streaks.
- Use separate random streams for layout, loot and visuals, so adding a decorative tree does not change the level for a given seed.
- Generate 100 or more seeds in a test and assert that spawn is clear, the goal is reachable and counts are in range. Keep failing seeds as regression tests.

## Thousands of copies, not thousands of clones

1. Build a small kit: three to six base shapes per type (shophouse, window, pole, cart).
2. Vary each copy by height, color, age and small rotation, from its own seed. Keep the ranges narrow; age should follow location (grimier near the road).
3. Draw them with instancing, split into chunks.
4. Hide the repeat: never put the same variant twice in a row, and break long rows with a gap, an alley or a landmark.

## Real places

- Start with three things only: two landmarks and the street between them. Get those recognisable before adding traffic, trees and houses.
- Recognition comes from silhouette and one signature detail each, not from polygon count. List that detail for every landmark before modelling.
- Without map data the layout is a guess, so tell the user. With OpenStreetMap data, show the required attribution.
