---
name: make-it-smooth
description: Speeds up a slow or stuttering game or 3D page without changing how it looks or plays, by measuring first, finding the bottleneck and proving the gain. Use for "it lags", "patah-patah", low FPS, hot phones, long loads or growing memory.
---
# Make it smooth

**The look is locked.** Before touching anything, save screenshots from three fixed camera positions. After each change, compare. If a change is visible at normal distance, revert it or ask. Game speed, rules and hitboxes never change.

## Order

1. Show frame time, draw calls and triangle count on screen, behind a debug flag.
2. Measure the busiest scene, on the slowest device available.
3. Find the bottleneck with the table below.
4. Apply one remedy, measure, compare the picture, then go to the next.
5. Report before and after. Remove or hide the debug display.

## Remedies that usually keep the picture

| Remedy | What it does | Watch for |
| --- | --- | --- |
| Frustum culling by chunk | Skips what the camera cannot see | One giant mesh cannot be culled |
| Level of detail | Simpler shapes far away | Popping; add distance hysteresis |
| Instancing | One draw call for many copies | Split by area so culling still works |
| Object pooling | Reuses bullets, cars, particles | Reset every field on reuse |
| Baked light | Precomputes shadows of still things | Moving things still need a shadow |
| Pixel ratio cap | Fewer pixels on dense screens | Text and thin lines soften first |

## Background
Choose target device, renderer, viewport/resolution and frame budget first (60 FPS ≈16.7 ms; 30 FPS ≈33.3 ms). Use representative play, not an idle menu. Record baseline and after-change using comparable scene, camera, device, duration, warm-up and graphics tier.
- Observe frame-time distribution (median plus p95 or equivalent), spikes, CPU/GPU time when available, draw calls, object/particle counts and memory. Diagnose the bottleneck: simulation/allocations versus fill rate/shadows/post effects versus streaming.
- Use batching/instancing, chunk culling and LOD when draw count/scene work is the problem. Reuse frequently allocated objects; tune texture sizes, render targets, shadow casters and transparent overdraw for bandwidth/fill. Avoid blindly adding abstraction.
- Quality settings: Auto, Low/Medium/High when helpful, with meaningful controls. Scale resolution, reflection targets, visual-only instance density/LOD, shadow quality, volumetrics and weather density without affecting collisions, difficulty or gameplay signals.
- Adaptive example: use a rolling frame-time average and distinct high/low thresholds, require sustained samples before switching tier, and enforce cooldown. Downshift on persistent misses; recover after stable headroom. Clamp settings and respect manual override. Tune on actual hardware; no universal thresholds.
- Test worst scene, repeated restart and sustained play. Report target versus measured results independently; mark unavailable target devices honestly.

## Bottleneck first

| Quick experiment | If frame time drops | Likely remedy |
| --- | --- | --- |
| Halve render resolution | GPU fill or bandwidth | Fewer full-screen passes, less overdraw, DPR cap, smaller shadow maps |
| Hide most objects, keep the simulation | Draw submission or geometry | Instancing, atlases, culling, LOD |
| Freeze AI and physics, keep rendering | CPU simulation | Spatial hashing, staggered updates, sleep distant agents |
| Nothing changes average, but spikes persist | GC, streaming or shader compilation | Pool, reuse scratch objects, preload, warm up shaders |

Browsers cap at the display refresh rate, so "60 FPS" says nothing about headroom. Report frame CPU time as well.

## Reporting format

```text
Scene: wave 12, 180 enemies, rain on    Device: <actual device and browser>
1920x1080, DPR 1, High, 60 s after 10 s warm-up
Before: median 21.4 ms, p95 34.0 ms     After: median 12.1 ms, p95 15.8 ms
Not measured: phone, integrated GPU
```

The figures above only illustrate the format. Never copy them into a report.
