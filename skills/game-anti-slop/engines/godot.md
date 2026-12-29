# Godot

Read `project.godot` for the version and renderer. Godot 3 and 4 APIs differ; the notes below are for 4.

## Common failures

- **`move_and_slide()` with delta multiplied in.** In Godot 4 it applies delta itself. Set `velocity = dir * speed`; multiply by delta only for acceleration and gravity.
- **Physics in `_process`.** Move bodies in `_physics_process`; keep `_process` for visuals.
- **Jitter on high-refresh displays.** Enable physics interpolation where the version supports it, and call `reset_physics_interpolation()` after a teleport.
- **Constant lerp.** Use `lerp(a, b, 1.0 - exp(-rate * delta))`, or `move_toward` with delta.
- **Blurry pixel art.** Set the default canvas texture filter to Nearest and pick a stretch mode with integer scaling.
- **Pause freezes the pause menu.** Give the menu `process_mode = PROCESS_MODE_WHEN_PAUSED` or `ALWAYS`.
- **Hardcoded keys.** Use InputMap actions so controllers and remapping work.
- **Fragile node paths.** Prefer `%UniqueName`, `@export` references and signals to `get_node("../../..")`.
- **One vast MultiMesh.** It is culled as a unit; split by area.
- **Effects missing on export.** The Compatibility renderer, used for web and older devices, lacks some effects. Check in that renderer early.

## Structure

Small scenes with one job, signals up and calls down, `Resource` files for tunable data. Use autoloads for truly global state only.

## Measure

Debugger Profiler and Monitors, Visual Profiler for GPU, and orphan node count after restarts.

## Tells

The icon as the player, default grey environment and sky, default theme buttons.

Test an exported build on the target platform, not just the editor.
