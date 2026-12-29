# UI and UX
Show immediate state, next action, and meaningful feedback. Prioritize information needed while playing; avoid dashboard clutter, decorative cards and gratuitous neon glass.
- Define UI typography, spacing, palette and icon family consistent with the world. Use clear focus, readable contrast and touch targets suitable for the platform.
- Show contextual input prompts for keyboard, controller or touch. Use forgiving onboarding, avoid walls of text. Test mobile safe areas, orientation, small viewport, pointer capture and keyboard focus.
- Settings must map to actual properties; disable unavailable options with a reason. Persist valid values if appropriate, support sensible defaults and reset. A graphics preset must change visual costs, not simulation rules.
- Verify menus, start/pause/resume, failure/restart, settings and transitions using actual input. No visible dead buttons or false progress indicators.

## HUD rules

- List what the player needs to decide in the next five seconds. That is the HUD; the rest goes behind pause or appears only when it changes.
- Put information near where the eyes already are. Ammo on the weapon or reticle beats ammo in a corner.
- Use tabular digits so counters do not jitter. Animate the change, not the idle state.
- Build the frame from the game's world (ticket stub, dashboard, stencil paint) or keep it plain. Rounded translucent cards with a blur are a web page, not a HUD.

## Menus and flow

- First launch: reach play in one or two inputs. Do not open on a settings wall.
- Every menu works with the input that opened it, has visible focus, and Back always goes back.
- Pause offers resume, restart, settings and quit. Confirm only when progress would be lost.
- After failure: cause, result, one-input retry.
- On the web, stop arrow keys and space from scrolling the page while playing, and leave normal browser keys alone otherwise.
