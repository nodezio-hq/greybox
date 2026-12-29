// Same ideas done properly. The scanner must stay quiet here.
// Not flagged in comments: position.x += 0.1, location.reload(), "Embark on".
const keys = new Set();
window.addEventListener('keydown', (e) => keys.add(e.code));
window.addEventListener('blur', () => keys.clear());
window.addEventListener('resize', resize);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const forward = new THREE.Vector3();
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.4, 0.3, 1));

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  if (keys.has('KeyD')) player.position.x += SPEED * dt;
  velocity.x *= Math.exp(-DRAG * dt);
  camera.position.lerp(player.position, 1 - Math.exp(-8 * dt));
  if (hit) shake = reducedMotion ? 0 : 1;
  renderer.render(scene, camera);
}
