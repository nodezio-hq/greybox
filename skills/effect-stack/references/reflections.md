# Reflections
Select a technique from actual reflective surfaces: probes/environment maps for cheap directional response; planar per-surface for important flat mirrors/wet roads; screen-space reflections only if supported and graceful with off-screen gaps.
- A planar reflection uses reflected view and clipping, with reduced-resolution target and update throttling as needed. Avoid recursive self-render, unnecessary passes and visible clipping. Puddles use masks; distort gently with ripples and vary reflectance/roughness.
- Rough asphalt should not read as a perfect mirror. Metal or wetness changes material behavior; avoid covering everything with the same glossy shader.
- Fallback: reflection probe/environment map plus specular response or stylized highlights; keep the intended wet appearance on mobile without duplicating full scene.
- Compare reflected scene while moving and test at grazing angles, resize, quality changes and no reflections. Measure incremental GPU cost.
