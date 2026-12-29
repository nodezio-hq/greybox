# Anti-pattern triage
Distinguish deliberate design from accidental slop. Fix root causes in priority order, not by adding effects:
| Symptom | Diagnose and improve |
| --- | --- |
| Beautiful but not playable | Verify loop and state transitions; repair controls and feedback first. |
| Repetitive empty world | Measure traversal and goals; use authored anchors plus constrained variation, not random clutter. |
| Generic gray cubes or neon | Establish silhouette, palette and material/shape motifs; keep intentional minimalist art. |
| Jitter, floaty motion | Inspect timing, input and collision, tune simulation before shake or animation. |
| Bloom everywhere | Rebalance lighting and restrict bloom to meaningful highlights. |
| Fake buttons | Connect real handlers and validate; remove or clearly label unsupported features. |
| FPS claim from idle scene | Profile representative gameplay and identify device/settings; no invented numbers. |
| Memory grows after restart | Verify lifecycle; release listeners, buffers, pooled objects and render targets. |
| Feature overload | Return to experience contract; cut features that do not improve player verbs, decisions or clarity. |
