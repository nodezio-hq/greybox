# Post-processing
First fix light and exposure; then add post-processing with a visible purpose.
- Bloom: restrict to designated emissive highlights or luminance threshold according to renderer. Keep bright white UI and ordinary surfaces from smearing. Use lower-resolution passes and verify contrast against bright backgrounds.
- Filmic grade: establish neutral reference; choose intentional shadow/highlight colors, exposure and contrast aligned with the world. Use mild vignette or grain only if reinforcing style, not to hide bland assets.
- Preserve HUD readability, avoid crushed shadows and clipped highlights. Prefer reduced motion/flash options, disable nonessential blur/shake when requested. Do not force chromatic aberration, film grain or realistic grading on pixel art.
- Test standard and fallback tiers, toggle effects from settings, and compare GPU time plus visible result at actual display resolution.
