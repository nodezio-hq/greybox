# Babylon.js

Confirm the installed version and whether the project uses the WebGL or WebGPU engine.

## Common failures

- **Motion tied to frames.** `engine.getDeltaTime()` returns milliseconds. Divide by 1000, or multiply per-frame values by `scene.getAnimationRatio()`.
- **Too many draw calls.** Use `createInstance` for objects needing their own picking or collision, and thin instances for scenery. Thin instances are culled as one object, so split by area.
- **Static world recalculated each frame.** Call `freezeWorldMatrix()` on static meshes and `freeze()` on unchanging materials.
- **Observers pile up.** Keep the value returned by `onBeforeRenderObservable.add` and remove it, or dispose the scene.
- **Picking on every pointer move.** Set `scene.skipPointerMovePicking = true` when hover is not needed.
- **Default pipeline untouched.** Enable effects in `DefaultRenderingPipeline` one at a time, each with a reason.

## Measure

`SceneInstrumentation` for CPU phases and draw calls, `EngineInstrumentation` with `captureGPUFrameTime` where supported, and the Inspector. Scale quality with `engine.setHardwareScalingLevel` (larger is cheaper) and shadow map size.

## Tells

`createDefaultCameraOrLight`, the default blue-grey clear color, an ArcRotateCamera used as a game camera with no limits.

Test: resize, touch, quality toggles, scene dispose and re-create, and the browsers you claim to support.
