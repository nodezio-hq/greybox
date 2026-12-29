# Unity

Identify the version, the pipeline (Built-in, URP or HDRP) and the active input system before writing code. Do not mix shaders or effects between pipelines.

## Common failures

- **Presses missed or doubled.** Read `GetKeyDown` and `GetButtonDown` in `Update` and consume them in `FixedUpdate`.
- **Mouse look scaled by delta time.** Mouse movement is already per frame. Multiplying by `Time.deltaTime` makes sensitivity depend on frame rate. Stick input does need it.
- **Rigidbody jitter.** Turn on interpolation, move the body through physics rather than `transform`, and follow with the camera in `LateUpdate` or Cinemachine.
- **Lookups every frame.** Cache `GetComponent`, and avoid `Find` and `FindObjectOfType` in `Update`.
- **Material leaks.** `renderer.material` clones the material. Use `sharedMaterial` to read, and destroy clones you create. Under SRP Batcher, material variants usually batch better than `MaterialPropertyBlock`.
- **Pause breaks menus.** With `timeScale = 0`, use unscaled time for menu animation and `WaitForSecondsRealtime` for hitstop.
- **State survives play sessions.** Static fields persist if domain reload is off. Reset them explicitly.
- **Version drift.** Unity 6 uses `Rigidbody.linearVelocity`; earlier versions use `velocity`.

## Structure

Prefabs for things, ScriptableObjects for tuning data, one owner per piece of state. A `GameManager` singleton that knows everything is C4 in the catalog.

## Measure

Profiler attached to a development build on the device, Frame Debugger for batches, GC Alloc column at or near zero during play. The editor is not a benchmark.

## Tells

Default skybox, default grey Lit material, LiberationSans text, the untouched starter character, stock post-processing profile.

Test: a device build, scene reload, domain-reload setting, controller and touch if supported.
