---
name: build-3d-scene
description: Builds a 3D scene or object for the web that is not a game, such as a cutaway of a machine, a miniature house, shop or town, a product viewer or a small diorama, from an idea or a photo. Use for "make this in 3D", exploded or cross-section views, and interactive showpieces.
---
# Build a 3D scene

A showpiece needs one thing worth touching. A model that only spins is a screensaver.

## Brief

Settle these from the request, filling gaps with sensible choices that you state:

```text
Subject:      the exact type ("lever rice cooker", not "rice cooker")
One look:     what the viewer will inspect up close; most effort goes here
One touch:    what happens when they press, drag or open something
Truth:        real mechanism or place, likeness from a photo, or invented
Device:       phone first unless told otherwise
```

## Steps

1. **Gather facts.** For a real object or place, list its parts, proportions and signature details before modelling. Mark guesses.
2. **Block out** in plain shapes at correct proportions. Check the silhouette from four sides.
3. **Make the one touch work.** Before materials.
4. **Detail by distance.** The part under inspection gets bevels, seams and wear. The rest stays simple.
5. **Light it.** One main direction; see `visual-vocabulary`.
6. **Test with a finger.** Rotate, zoom, tap and scroll past it on a small screen.

## By type

**Cutaway or how-it-works.** Cut along the plane that shows the mechanism, and cap the cut faces with a flat color so they read as solid. Let real controls work. Run the process in steps with play, pause and back. Tapping a part shows its name and job in one line. State what was simplified. Do not present it as a repair guide, and warn about mains power, gas or springs where relevant.

**From a photo.** Match in this order: overall proportions, roof or top shape, main colors, openings, then two or three personal details. Ask what the photo cannot show, such as the back or a side yard. Say it is a likeness. Crop out people, house numbers and plates, and do not reproduce them.

**Miniature town.** Three elements first, then grow. See `procedural-world` for landmarks and streets.

**Product viewer.** True colors under neutral light come first. Parts separate along the direction they are really assembled. Prices and orders must compute correctly, and never fake a checkout.

**Memory or timeline object.** Give each entry its own small object that fits the story, not twelve identical cards. An empty entry should look intentionally empty.

## Interaction basics

- Orbit with damping, limits that keep the camera out of the floor, and zoom bounds.
- Slow auto-rotate only until the first touch, and never with reduced motion.
- Tell a tap from a drag by distance (about 8 px).
- Let the page scroll: do not trap a vertical swipe unless the scene fills the screen.
- Keep labels as real text at readable size, facing the viewer.
- Show something at once. Give real loading progress if assets are heavy.

## Finish

Dispose resources, handle resize, cap pixel ratio, and offer a still image or text when WebGL is missing. Report what is accurate, what is approximate, and what you could not test.
