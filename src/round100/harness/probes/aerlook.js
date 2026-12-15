// (round 100) four looks over the start: from 70 m up at 45 degrees each way round, and one from a street's sidewalk
const c = G.car, h = c.psi, f = [Math.sin(h), Math.cos(h)], s = [Math.cos(h), -Math.sin(h)], D = window._D || 90, E = window._E || 70;
window._views = [
  [c.x - f[0] * D, c.z - f[1] * D, E, c.x + f[0] * 10, c.z + f[1] * 10, 0, 'from ' + E + ' m up, ahead'],
  [c.x + f[0] * D, c.z + f[1] * D, E, c.x - f[0] * 10, c.z - f[1] * 10, 0, 'behind'],
  [c.x + s[0] * D, c.z + s[1] * D, E, c.x - s[0] * 10, c.z - s[1] * 10, 0, 'right'],
  [c.x - f[0] * 3 + s[0] * 7, c.z - f[1] * 3 + s[1] * 7, 1.7, c.x + f[0] * 50 + s[0] * 9, c.z + f[1] * 50 + s[1] * 9, 6, 'street, at eye height']];
window._w = 760; window._h = 430; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
// (round 91: pictures at given places - window._views: [x, z, eye over the ground, look-at x, z, its height over the
// ground, label], world metres as the Earth's frame has them at the start; each place settled (its pieces built) first;
// a sheet of window._cols (2) across. window._t: the time of day for the sky)
const W0 = window._w || 640, H0 = window._h || 360, V = window._views || [], cols = window._cols || 2, rows = Math.ceil(V.length / cols);
const sheet = document.createElement('canvas'); sheet.width = W0 * cols; sheet.height = H0 * rows; const sg = sheet.getContext('2d');
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
EARTH.noRebase = true;
const settleAt = async (x, z, ms) => { const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < ms) { const y = EARTH.top(x, z) + 30; EARTH.pump({ x, y, z, cx: x, cz: z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 15)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 40) break; } else quiet = 0; } };
let k = 0;
for (const v of V) {
  const [x, z, eh, lx, lz, lh, label] = v; await settleAt(x, z, 60000);
  G.car.x = x; G.car.z = z; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
  const ey = EARTH.top(x, z) + eh, ly = EARTH.top(lx, lz) + lh;
  camera.position.set(x, ey, z); camera.lookAt(lx, ly, lz); camera.updateMatrixWorld(true);
  for (let q = 0; q < 2; q++) EARTH.tick(1 / 30);
  camera.position.set(x, ey, z); camera.lookAt(lx, ly, lz); camera.updateMatrixWorld(true);
  renderer.info.autoReset = true; R0R(scene, camera); const inf = renderer.info.render;
  sg.drawImage(renderer.domElement, (k % cols) * W0, Math.floor(k / cols) * H0, W0, H0);
  sg.fillStyle = 'rgba(0,0,0,0.55)'; sg.fillRect((k % cols) * W0, Math.floor(k / cols) * H0, W0, 22); sg.fillStyle = '#fff'; sg.font = '14px sans-serif';
  sg.fillText((label || '') + '  (' + Math.round(x) + ', ' + Math.round(z) + ')  ' + (inf.triangles / 1e6).toFixed(2) + 'M tri, ' + inf.calls + ' calls', (k % cols) * W0 + 6, Math.floor(k / cols) * H0 + 16);
  k++;
}
return sheet.toDataURL('image/jpeg', 0.86);
