# Materials and textures
Use the simplest material appropriate to the art direction. For PBR, author albedo in the renderer's color space (usually sRGB), normal/roughness/metalness as data; verify normal orientation, map conventions and texture sampling in the engine.
- Procedural look recipe: base color variation at large scale, mid-scale motifs (brick joints, chipped paint, scratches), fine roughness; derive coherent height/normal and roughness where appropriate. Avoid generating unrelated noise maps for every channel. Don't bake arbitrary highlights or shadows into PBR albedo.
- Establish plausible world scale and UV density; blend or vary repeated surfaces at boundaries. Test in neutral light and actual scene light; tune away obvious tiling, stretching, shimmer and wrong metallic response.
- For pixel art/sprites prioritize palette, consistent texel density and atlas filtering instead of PBR. For flat-shaded art, material simplicity may be intentional.
- Budget memory according to visible screen size; use appropriate compression/mips and share textures. Confirm licensed sources or original generated assets.

## Tells

Everything at default roughness and metalness, metal with no environment map (it renders nearly black), the same noise bump on wood, stone and skin, textures at three different texel densities, and labels or signs with garbled generated lettering. Zoom in on generated textures and check seams, baked shadows and text before using them.
