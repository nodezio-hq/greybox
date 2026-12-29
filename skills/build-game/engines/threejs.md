# Three.js

Keep the installed renderer (WebGL or WebGPU) and version. Check `three` in package.json and match addon imports to it before using an API.

## Common failures

- **Motion tied to refresh rate.** `mesh.rotation.y += 0.01` runs faster at 144 Hz. Use delta seconds; for smoothing use `THREE.MathUtils.damp(x, target, rate, dt)`. Clamp delta after a tab switch.
- **Uncapped pixel ratio.** `setPixelRatio(devicePixelRatio)` can render nine times the pixels on a phone. Use `Math.min(devicePixelRatio, 2)` or lower, and set it on the composer too.
- **Double or missing output conversion.** With EffectComposer, put `OutputPass` last and let it do tone mapping and color conversion. Color textures need `colorSpace = SRGBColorSpace`; normal, roughness and metalness maps must not have it.
- **Bloom on everything.** `UnrealBloomPass(res, strength, radius, threshold)` with threshold 0 blooms the whole frame. With an HDR pipeline, start at threshold 1 and push chosen emissive values above it.
- **Instances vanish or never cull.** After `setMatrixAt`, set `instanceMatrix.needsUpdate = true` and call `computeBoundingSphere()`. One huge InstancedMesh cannot be partly culled; split it by chunk.
- **GPU leaks.** Removing a mesh frees nothing. Dispose the geometries, materials, textures and render targets you own.
- **Allocation per frame.** Keep scratch `Vector3` and `Quaternion` objects outside the loop.
- **Shadow frustum far too large.** Fit the directional light's shadow camera to the play area before raising map size.
- **Black metal.** Metalness needs `scene.environment`.

## Measure

`renderer.info.render.calls` and `renderer.info.memory`. With a composer, set `renderer.info.autoReset = false` and reset once per frame, or you see only the last pass. Memory counts should return to the same values after each restart.

## Tells

Grid helper, OrbitControls as the game camera, `MeshNormalMaterial`, a star-field sphere of points, default fog into black.

Test: resize, context loss, touch, DPR cap, lowest quality tier.
