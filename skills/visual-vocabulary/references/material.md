# Material

| Term | Gives | In 3D | Tell when wrong |
| --- | --- | --- | --- |
| Displacement | Real bumps in the outline | Displace vertices; needs enough geometry | Smooth silhouette under a rough surface |
| Normal map | Small relief without geometry | Tangent-space map, linear color | Lighting inverted; flip the green channel |
| Roughness variation | Wear, fingerprints, damp patches | Roughness map with large and small detail | Whole object equally shiny |
| Subsurface scattering | Skin, wax, meat, leaves | Wrap lighting or a thickness term; true SSS where available | Edges glow in the dark |
| Refraction | Water, glass, broth | Transmission with IOR (water 1.33, glass about 1.5) | Background not bent |
| Specular highlights | Wet, oily, polished | Low roughness, clear coat, something bright to reflect | Shine with no light source |
| Fresnel | Edges reflect more than the center | Built into PBR; add for stylized looks | Strong rim on matte things |
| Emissive | A thing that gives light | Emissive color plus a real light nearby | Bright sign, dark wall beside it |
| Parallax or interior mapping | Depth inside windows and cracks | Shader trick on flat faces | Slides at steep angles |
| Anisotropy | Brushed metal, hair, silk | Stretched highlight along the grain | Round highlight on hair |

**Food** needs three at once: slight translucency, uneven wet highlights, and steam or condensation that matches its temperature. **Wet streets** need darker albedo and lower roughness in the puddles, not a mirror everywhere.
