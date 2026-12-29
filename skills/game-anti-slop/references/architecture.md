# Architecture
Preserve existing structure and scope. Start with a small modular project organized around responsibility, not an invented enterprise architecture.
- Separate input mapping, simulation/game rules, rendering/presentation, audio, persistence and UI when it makes ownership clearer. Avoid ambiguous updates and two competing sources of truth.
- Use deterministic/time-based steps when required; make spawn/despawn, restart, pause, resize and scene loading explicit. Dispose listeners, textures and render targets according to ownership. Do not recreate shared assets per object.
- Keep tunable values and reusable content definitions in one clear place; document units and defaults. Introduce systems only when concrete features warrant them.
- For existing projects, make a baseline build and core scenario, isolate changes, test regressions, preserve existing saves and settings. Do not modify unrelated engine configuration or deploy without request.

## Size it to the game

- One verb and a few hundred lines can live in one or two files. Split when a second feature has to touch the same state.
- A plain state machine (`menu`, `playing`, `paused`, `dead`) with explicit enter and exit prevents most restart and pause bugs. Avoid a pile of booleans.
- Restart builds state from the same function as first start. If a separate reset lists fields one by one, one will be missed.
- Presentation reads simulation and never writes to it.
- Version save data from the first release, validate on load, and fall back safely when it is corrupt.
