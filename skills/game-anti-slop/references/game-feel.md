# Game feel
Start from the target responsiveness and weight. Tune one parameter at a time in a representative scenario; expose constants in the project's normal tuning system.
- Input sampling, simulation and rendering have separate responsibilities. Use time-based motion and fixed simulation steps where physics consistency matters. Handle released keys, focus loss and touch cancellation.
- Match acceleration, braking, friction, turn rate and animation transitions to the fantasy. Platformers may benefit from coyote time and buffered jumps; driving games may use traction, tuned steering response and weight transfer; turn-based games need clear immediate acknowledgement, not artificial twitch.
- Feedback ladder: input acknowledgement → action animation → event sound/VFX → consequence. Avoid redundant shake on every input. Keep damage/success signals distinguishable.
- Test rapid input, opposite direction, collision, idle, paused input and low frame rate. Compare actual response rather than adding delays to hide issues.
