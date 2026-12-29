# Lighting and shadows
Choose key, fill and accent lighting around a gameplay focal point. Use baked lights or static approximations when the world does not require dynamic lighting; limit expensive shadow casters and shadow distance.
- Soft shadows: select shadow map resolution and bias through inspection of acne, peter-panning and contact; use area-light approximations or filtered shadows supported by the renderer. Add contact shadow or restrained AO below characters and furniture when grounding helps.
- Volumetric light: use actual volumetric effects only if meaningful and affordable. Humid/night scenes can use fog, masked light cones or depth-aware scattering; avoid beams visible through opaque walls. Low tier can use simple fog or remove volumetrics.
- Verify player silhouette, hazard readability in darkest area, flicker, shadow stability in motion and no exaggerated AO. Never make an effect essential to understand a hazard without a fallback.

## Tells

One white directional light plus strong ambient, so nothing has form; pitch-black areas presented as mood; every lamp casting shadows; colored lights with no visible source.

Try this first: one warm or cool key, a weaker fill of the opposite temperature, and ambient low enough that shapes turn. Then compare the player's brightness with the floor behind them in five places along the route.
