// (round 102) close looks at the right-hand kerb of the road the car starts on
const c = G.car, h = c.psi, f = [Math.sin(h), Math.cos(h)], s = [Math.cos(h), -Math.sin(h)], K = window._k || 4;
window._views = [
  [c.x - f[0] * 2 + s[0] * (K - 2.5), c.z - f[1] * 2 + s[1] * (K - 2.5), 1.0, c.x + f[0] * 20 + s[0] * K, c.z + f[1] * 20 + s[1] * K, 0, 'kerb from the lane, 1 m up'],
  [c.x - f[0] * 2 + s[0] * (K - 1), c.z - f[1] * 2 + s[1] * (K - 1), 0.5, c.x + f[0] * 8 + s[0] * K, c.z + f[1] * 8 + s[1] * K, 0, 'kerb close, 0.5 m up'],
  [c.x + s[0] * (K + 4), c.z + s[1] * (K + 4), 1.6, c.x + s[0] * (K - 3) + f[0] * 6, c.z + s[1] * (K - 3) + f[1] * 6, 0, 'from the sidewalk back'],
  [c.x + s[0] * (K - 1) - f[0] * 6, c.z + s[1] * (K - 1) - f[1] * 6, 6, c.x + s[0] * K + f[0] * 4, c.z + s[1] * K + f[1] * 4, 0, '6 m up over the kerb']];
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
