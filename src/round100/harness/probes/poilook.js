// (round 100) four looks at a place given by window._ll [lat, lon]: from 45 m off at 25 m up each way round, and one
// from 120 m off at 60 m up
const [la, lo] = window._ll, MX = lo * D2R * E89.RE, MY = Math.log(Math.tan(Math.PI / 4 + la * D2R / 2)) * E89.RE, [px, pz] = EARTH.m2w(MX, MY), R = window._r || 45, Hh = window._hh || 25;
window._views = [[px - R, pz - R * 0.3, Hh, px, pz, 8, 'from the west'], [px + R * 0.3, pz - R, Hh, px, pz, 8, 'from the north'], [px + R, pz + R * 0.2, Hh, px, pz, 8, 'from the east'], [px - R * 0.5, pz + R, Hh, px, pz, 8, 'from the south']];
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
