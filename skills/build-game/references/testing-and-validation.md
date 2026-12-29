# Testing and validation
Use project-native tooling first. Run existing build, lint/type checks and tests as applicable. A successful compilation is not evidence of playability.
- Record a short acceptance scenario: launch → enter play → required actions → result → recovery/restart. Use real input if available. Existing game: reproduce before and after with same seed/save/controls.
- Test timing, collisions, score/resource updates, edge transitions, pause, restart, input focus and resize where relevant. Ensure settings actually change output and persist only if intended.
- Capture representative screenshots at matching camera/time/viewport; inspect readable UI, silhouette, artifacts and contrast. Screenshot quality alone is not gameplay evidence.
- Performance checks: record device/viewport/settings/scene, warm-up, sample duration and frames; compare median/p95 or profiler equivalent. Avoid claiming mobile FPS from desktop simulation.
- Track failures as action, expected, actual, reproduction steps and test status. Preserve user work; fix important regressions before expansion. If tools unavailable, state exactly what remains unverified.

## Make a game testable

- Keep rules callable without a renderer, so tests can step the simulation with scripted input and a fixed seed.
- Add a development-only hook for seed, skip to state, time scale and current state. Exclude it from release builds.
- Worth automating: jump height at 30, 60 and 144 FPS within tolerance; same seed gives the same layout; restart ten times leaves entity and listener counts unchanged; save, load and save gives identical data; an old save still loads.

## Driving it as an agent

For a browser game, start the dev server, open it, focus the canvas, send real key events, and take screenshots during play rather than on the menu. Check the console for errors. A throttled background tab changes timing, so do not take performance numbers from it.

Report what you did literally: "started, jumped 5 times, died to a spike, restarted; no console errors". Do not turn that into "gameplay is polished".
