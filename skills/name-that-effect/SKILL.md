---
name: name-that-effect
description: Identifies the visual techniques in a screenshot, video frame or reference image, separates evidence from guesses, and turns them into a buildable brief for another scene. Use when someone shows a reference and asks "how was this made?" or "do this in mine".
---
# Name that effect

The aim is a correct list, not an impressive one.

## What to ask for

- **Still effect** (light, material, style): one clear frame is enough.
- **Moving effect** (camera, motion, particles, transitions): three frames in order, from the start, middle and end. From one frame, movement can only be guessed; say so and ask.

## Read the image

Go through these in turn and note only what is visible:

1. **Light:** direction, number of sources, hardness, color
2. **Surface:** roughness, reflection, translucency, relief
3. **Air:** haze, beams, steam, depth
4. **Lens:** focus, blur direction, distortion, grain, glow
5. **Camera across frames:** did it move, turn, or only zoom? Compare how near and far objects shift. If they shift by different amounts, the camera moved. If everything scales together, it zoomed.
6. **Objects across frames:** speed, lag, repetition

## Answer

| Technique | Where it shows | Confidence |
| --- | --- | --- |
| Rim light | Bright line along the left ear and shoulder | Clear |
| Volumetric fog | Beam visible under the lamp | Clear |
| Screen-space reflections | Puddle loses the sign at the frame edge | Likely |
| Baked lighting | No moving shadow in three frames | Guess |

- **Clear:** you can point at it. **Likely:** fits, but something else could cause it. **Guess:** say what would settle it.
- Use the standard name, then a plain explanation. Never invent a term.
- Rendered film, game engine, edited footage and generated video can look alike. Do not claim which tool was used unless it is shown.

## Turn it into a brief

Keep only the two to four techniques that create the impression; the rest is incidental.

```text
Scene:     <the user's subject and place>
Technique: <name>, so that <visible result in this scene>
Keep:      <what must not change>
Check:     <what to look for to know it worked>
```

Transfer the technique, not the work: use the user's own subject, layout and characters.
