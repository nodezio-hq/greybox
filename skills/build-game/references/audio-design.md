# Audio design
Map each important action to a distinct audio cue; music, ambience and effects have separate roles. Match sound palette to art direction and player fantasy.
- Balance levels, avoid clipping and overlapping repeated loud effects. Vary pitch/sample within controlled bounds for repeated actions; limit concurrent ones.
- Keep critical feedback accessible through visual cues too. Provide independent master/music/SFX controls when audio is a significant part of the game. Persist settings with valid defaults.
- Use permitted original, licensed or user-supplied audio only; do not recreate identifiable protected music. Browser games may need a deliberate user interaction before sound playback.
- Test initial mute/autoplay state, pause, restart, rapid event spam, headphones/speakers where available. Verify mute/volume actually changes the mix.

## Starting points

- Three to five samples for sounds repeated often, pitch varied by about ±5 to 10%. Never the same sample twice in a row.
- Set the mix by priority: danger to the player, player actions, enemy actions, interface, music, ambience. Duck music briefly under important cues.
- Leave headroom on the master bus and put a limiter there if the engine has one. Cap voices per sound at about three to five.
- Loop music and ambience without a click, and avoid loops short enough to notice.
- Map a volume slider to loudness, not raw gain: squaring the 0 to 1 slider value is a simple approximation.

## Tells

Oscillator beeps presented as final sound, one "whoosh" for everything, an epic orchestra under a small puzzle, silence on core actions. Synthesized sound is fine when designed: envelope, filter, noise layer and a pitch curve, not a bare square wave.

On the web, create or resume the `AudioContext` inside the first user gesture and check that its state is `running`.
