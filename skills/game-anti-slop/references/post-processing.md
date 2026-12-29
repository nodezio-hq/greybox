# Post-processing
First fix light and exposure; then add post-processing with a visible purpose.
- Bloom: restrict to designated emissive highlights or luminance threshold according to renderer. Keep bright white UI and ordinary surfaces from smearing. Use lower-resolution passes and verify contrast against bright backgrounds.
- Filmic grade: establish neutral reference; choose intentional shadow/highlight colors, exposure and contrast aligned with the world. Use mild vignette or grain only if reinforcing style, not to hide bland assets.
- Preserve HUD readability, avoid crushed shadows and clipped highlights. Ship reduced motion and flash options; see [accessibility](accessibility.md). Do not force chromatic aberration, film grain or realistic grading on pixel art.
- Test standard and fallback tiers, toggle effects from settings, and compare GPU time plus visible result at actual display resolution.

## Order of work

1. Turn all post effects off and make the scene read.
2. Set exposure and tone mapping. Check that a mid-grey object looks mid-grey.
3. Bloom: threshold at or above the brightness of ordinary lit surfaces, so only values you made emissive pass. If turning bloom off loses more than glow, the lighting was wrong.
4. Grade last, and lightly.

**Tells:** bloom, vignette, chromatic aberration and film grain all present at default strengths; depth of field during play; motion blur nobody can turn off.
