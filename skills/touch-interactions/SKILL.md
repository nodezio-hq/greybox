---
name: touch-interactions
description: Builds gestures that feel physical and work with a finger, including hold to confirm, swipe to dismiss, drag to reorder, rubber banding, before/after sliders, pinch, orbit and virtual sticks. Use for mobile games, 3D viewers and apps, or when dragging is janky or fights with scrolling.
---
# Touch interactions

A gesture feels right when the thing sticks to the finger, shows where it will go, and forgives a change of mind.

## Rules for every gesture

- Use pointer events with `setPointerCapture`, and handle `pointercancel` exactly like a release that did not commit.
- Set `touch-action` to the axis you do **not** use: `pan-y` for a horizontal swipe, `none` only on full-screen surfaces.
- Decide the axis after about 8 px of movement, then lock it.
- While the finger is down, the object follows it one to one with no easing. Ease only after release.
- Carry release velocity into the animation. Measure it over the last 50 to 100 ms, not from the last event.
- Targets are at least 44 px. The finger covers the spot, so show feedback above or around it.
- Move things with `transform`, not layout properties.
- Every gesture has a visible button or keyboard equivalent.
- Anything destructive can be undone.

## The set

| Gesture | Behavior | Start at | Common failure |
| --- | --- | --- | --- |
| Hold to confirm | Fills while held, drains when released early | 600 to 1000 ms | Fires on release, or cannot be done by keyboard |
| Swipe to dismiss | Follows, then flies off or springs back | Commit at 35% of width or a fast flick | Steals vertical scroll |
| Drag to reorder | Item lifts, others make room | Long press of 250 ms, or a handle | No auto-scroll at list edges |
| Rubber banding | Resists past the limit, then returns | Offset = `limit * (1 - 1 / (x * 0.55 / limit + 1))` | Hard stop |
| Before/after slider | Divider follows, both images aligned | Starts at 50%; arrow keys move it | Images shift relative to each other |
| Pinch zoom | Zooms about the midpoint of the fingers | Clamp 1x to 4x | Zooms about the center |
| Orbit | Drag turns, release keeps some spin | Damping over about 300 ms | Camera flips over the pole |
| Virtual stick | Appears where the thumb lands | 10% dead zone, 50 to 60 px radius | Fixed place that thumbs miss |
| Squash and stretch | Shortens on impact, keeps volume | 5 to 15% | Turns into jelly |
| Stagger | Items enter one after another | 30 to 50 ms apart, 300 ms in total | Long lists take seconds |

## Reduced motion

Keep the direct following, since the user causes it. Replace flings, bounces and staggers with a short fade or an instant change.

## Test

On a real phone when there is one: slow drag, fast flick, change of mind, second finger landing midway, a drag leaving the screen, scroll starting on a card. Touch emulation on desktop shows the logic but not the feel; say which you used.
