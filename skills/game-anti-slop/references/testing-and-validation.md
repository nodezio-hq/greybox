# Testing and validation
Use project-native tooling first. Run existing build, lint/type checks and tests as applicable. A successful compilation is not evidence of playability.
- Record a short acceptance scenario: launch → enter play → required actions → result → recovery/restart. Use real input if available. Existing game: reproduce before and after with same seed/save/controls.
- Test timing, collisions, score/resource updates, edge transitions, pause, restart, input focus and resize where relevant. Ensure settings actually change output and persist only if intended.
- Capture representative screenshots at matching camera/time/viewport; inspect readable UI, silhouette, artifacts and contrast. Screenshot quality alone is not gameplay evidence.
- Performance checks: record device/viewport/settings/scene, warm-up, sample duration and frames; compare median/p95 or profiler equivalent. Avoid claiming mobile FPS from desktop simulation.
- Track failures as action, expected, actual, reproduction steps and test status. Preserve user work; fix important regressions before expansion. If tools unavailable, state exactly what remains unverified.
