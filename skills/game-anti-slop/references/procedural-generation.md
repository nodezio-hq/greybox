# Procedural generation
Begin with authored rules and a seeded layout; use randomization within meaningful constraints.
- Separate structure (paths, spawn, traversal, objectives) from dressing. Construct navigable layout first; reject overlaps, impossible routes, unreachable objectives and unsafe spawn points. Cap retries with a valid fallback.
- Repeated 3D static objects: prototype shared geometry/material, use instancing where it improves measured draw calls, group by chunk and material. Avoid one giant batch when culling becomes ineffective. Vary transforms, color and controlled age/wear; preserve collision geometry and scale.
- For 2D use tilemaps, atlas batches and authored tile adjacency rules. For open worlds stream deterministic chunks; derive seeds from world coordinates, preserve persistent changes, dispose unloaded resources.
- Budget object count, LOD distance, spawn rate and memory. Pool short-lived entities; don't pool permanent assets pointlessly.
- Test repeatability with same seed, variation with another seed, boundaries/chunk seams, backtracking and minimum/maximum density. No effect toggle may silently remove collision-bearing objects.
