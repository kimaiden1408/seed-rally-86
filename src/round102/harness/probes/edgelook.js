// (round 102) four looks at the road the car starts on: the driver's eye along it, from its edge across it, from 6 m off its
// side along it, and from 25 m up at 45 degrees
const c = G.car, h = c.psi, f = [Math.sin(h), Math.cos(h)], s = [Math.cos(h), -Math.sin(h)];
window._views = [
  [c.x - f[0] * 4, c.z - f[1] * 4, 1.3, c.x + f[0] * 60, c.z + f[1] * 60, 0.5, 'driver eye'],
  [c.x + s[0] * 9 - f[0] * 14, c.z + s[1] * 9 - f[1] * 14, 1.6, c.x + f[0] * 25 + s[0] * 3, c.z + f[1] * 25 + s[1] * 3, 0, 'off the right side, along'],
  [c.x - s[0] * 9 - f[0] * 14, c.z - s[1] * 9 - f[1] * 14, 1.6, c.x + f[0] * 25 - s[0] * 3, c.z + f[1] * 25 - s[1] * 3, 0, 'off the left side, along'],
  [c.x - f[0] * 30 + s[0] * 12, c.z - f[1] * 30 + s[1] * 12, 22, c.x + f[0] * 10, c.z + f[1] * 10, 0, '22 m up']];
window._w = 760; window._h = 430; window._cols = 2; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
const W0 = window._w || 640, H0 = window._h || 360, V = window._views || [], cols = window._cols || 2, rows = Math.ceil(V.length / cols);
const sheet = document.createElement('canvas'); sheet.width = W0 * cols; sheet.height = H0 * rows; const sg = sheet.getContext('2d');
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
EARTH.noRebase = true;
const settleAt = async (x, z, ms) => { const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < ms) { const y = EARTH.top(x, z) + 30; EARTH.pump({ x, y, z, cx: x, cz: z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 15)); if (!EARTH.jobs.size && !EARTH.done.length && !(EARTH.e103Q || []).length) { if (++quiet > 40) break; } else quiet = 0; } };
let k = 0;
for (const v of V) {
  const [x, z, eh, lx, lz, lh, label] = v; await settleAt(x, z, 60000);
  G.car.x = x; G.car.z = z; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
  const ey = EARTH.top(x, z) + eh, ly = EARTH.top(lx, lz) + lh;
  camera.position.set(x, ey, z); camera.lookAt(lx, ly, lz); camera.updateMatrixWorld(true);
  for (let q = 0; q < 2; q++) EARTH.tick(1 / 30);
  camera.position.set(x, ey, z); camera.lookAt(lx, ly, lz); camera.updateMatrixWorld(true);
  if (typeof cullChunks === "function") cullChunks(); renderer.info.autoReset = true; R0R(scene, camera); const inf = renderer.info.render;
  sg.drawImage(renderer.domElement, (k % cols) * W0, Math.floor(k / cols) * H0, W0, H0);
  sg.fillStyle = 'rgba(0,0,0,0.55)'; sg.fillRect((k % cols) * W0, Math.floor(k / cols) * H0, W0, 22); sg.fillStyle = '#fff'; sg.font = '14px sans-serif';
  sg.fillText((label || '') + '  (' + Math.round(x) + ', ' + Math.round(z) + ')  ' + (inf.triangles / 1e6).toFixed(2) + 'M tri, ' + inf.calls + ' calls', (k % cols) * W0 + 6, Math.floor(k / cols) * H0 + 16);
  k++;
}
return sheet.toDataURL('image/jpeg', 0.86);
