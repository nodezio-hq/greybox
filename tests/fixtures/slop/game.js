// Deliberately bad. Fixture for the scanner tests; not a runnable game.
const keys = {};
window.addEventListener('keydown', (e) => { keys[e.code] = true; });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(innerWidth, innerHeight);
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 1.5, 0.4, 0));
shopButton.onclick = () => {};
fpsLabel.textContent = 'FPS: 60';
title.textContent = 'Embark on an epic journey through Aetheria';

function animate() {
  requestAnimationFrame(animate);
  if (keys.KeyD) player.position.x += 0.1;
  velocity.x *= 0.98;
  camera.position.lerp(player.position.clone(), 0.1);
  const forward = new THREE.Vector3(0, 0, -1);
  if (hit) shake = 1;
  renderer.render(scene, camera);
}
function load() { progress += Math.random() * 10; }
function restart() { location.reload(); }
