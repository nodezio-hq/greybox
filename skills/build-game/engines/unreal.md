# Unreal Engine

Follow the project's Blueprint and C++ split, input setup and engine version.

## Common failures

- **Tick without delta.** Multiply by `DeltaSeconds`, and pass it to `FInterpTo`, `VInterpTo` and `RInterpTo`.
- **Everything ticks.** Turn tick off by default; use timers, events or a lower tick interval.
- **Casting to heavy Blueprints.** A cast loads the whole reference chain. Use interfaces, components or soft references.
- **Material instances made every frame.** Create a dynamic instance once and update its parameters.
- **Defaults mistaken for a look.** Auto-exposure, motion blur, bloom, Lumen and temporal upscaling start on. Decide each one; auto-exposure in particular undermines readable lighting.
- **Repeated props as separate actors.** Use instanced static meshes, with HISM when you need per-instance LOD on non-Nanite meshes.
- **Nanite and Lumen by reflex.** Use them where the target hardware and content justify the cost.

## Structure

GameMode for rules, GameState and PlayerState for shared state, PlayerController for input, Pawn for the body, Data Assets for tuning. Use Enhanced Input in new UE5 work.

## Measure

`stat unit` to see whether Game, Draw or GPU time dominates, then `stat gpu`, the GPU profiler or Unreal Insights. Test scalability levels one by one. Watch for shader-compilation hitches on a clean first run.

## Tells

The mannequin on the template's grey grid level, default sky at noon, marketplace assets of mixed styles, photoreal assets with prototype movement.

Test a packaged build. Play In Editor numbers and asset loading do not represent it.
