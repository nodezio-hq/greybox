# Accessibility

Build these in with the feature. Retrofitting costs more and usually ships broken.

**Always, in any game:**

- No information carried by color alone; add shape, icon, position, pattern or sound.
- Critical sounds have a visual cue and critical visuals have a sound.
- No more than three large flashes in any one second, and avoid saturated red flashes. This applies with default settings.
- Shake, flash, camera bob and FOV kick each scale down to zero from settings. On the web, take the default from `prefers-reduced-motion`.
- Pause works at any time in single-player, cutscenes included.
- Text is readable at the real viewing distance. Start near 16 CSS px for browser games and 28 px at 1080p for a TV.
- Text contrast of at least 4.5:1 against its actual background; put a plate or outline behind text over the world.

**When the game has them:**

- **Held or mashed buttons:** offer toggle or hold alternatives.
- **Keyboard or controller:** rebindable actions; no action that needs a chord without an alternative.
- **Touch:** targets of about 48 dp, clear of the edges and notches, and not under the thumb that hides the action.
- **Speech:** subtitles with speaker names, on by default, with a size option.
- **Reaction-critical play:** consider game speed or a wider timing window. Describe assists neutrally and do not punish their use.

**Check by doing:** play one loop in greyscale, one muted, one with every motion setting at zero, and one without a mouse. Each should still be finishable; report any that is not.
