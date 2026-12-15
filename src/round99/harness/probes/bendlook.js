// (round 99) the tightest banked bends near the start: for each road point within 350 m, its bend radius and the bank
// measured across it (as bank.js); the best two (radius 25-120 m, bank over 5 %) as views: along the road 28 m before
// the apex at a driver's eye, and from the bend's outside, 14 m off, low
await new Promise(r => setTimeout(r, 15000));
const c = G.car, cand = [];
for (const t of EARTH.tiles.values()) if (t.st === 2 && t.ph) for (const R0 of t.roads || []) { const sc = t.isc || 1, n = R0.x.length; if (n < 9) continue;
  const X = Array.from(R0.x, v => t.px + v / sc), Z = Array.from(R0.z, v => t.pz + v / sc), H = Array.from(R0.h);
  for (let k = 4; k < n - 4; k++) { if (R0.kd[k] || R0.kd[k - 1]) continue; const bx = X[k], bz = Z[k]; if (Math.hypot(bx - c.x, bz - c.z) > 350) continue;
    const ax = X[k - 3], az = Z[k - 3], cx = X[k + 3], cz = Z[k + 3], la = Math.hypot(bx - ax, bz - az), lb = Math.hypot(cx - bx, cz - bz), lc = Math.hypot(cx - ax, cz - az); if (la < 3 || lb < 3) continue;
    const cr = (bx - ax) * (cz - bz) - (bz - az) * (cx - bx), rad = la * lb * lc / (2 * Math.abs(cr) + 1e-9); if (rad < 25 || rad > 120) continue;
    let dx = X[k + 1] - X[k - 1], dz = Z[k + 1] - Z[k - 1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const nx = -dz, nz = dx, hw = (R0.hwp ? R0.hwp[k] : R0.hw) / sc, w = hw - 0.4; if (w < 2) continue;
    const yl = EARTH.surf(bx + nx * w, bz + nz * w, H[k] + 1.5), kl = EARTH.sk, yr = EARTH.surf(bx - nx * w, bz - nz * w, H[k] + 1.5), kr = EARTH.sk; if (kl !== 1 || kr !== 1) continue;
    const bank = -(yl - yr) / (2 * w) * Math.sign(cr); if (bank < 0.05) continue;
    // (back along the road 28 m: walk the points)
    let j = k, acc = 0; while (j > 0 && acc < 28) { acc += Math.hypot(X[j] - X[j - 1], Z[j] - Z[j - 1]); j--; }
    cand.push({ bank, rad, x: bx, z: bz, nx: nx * Math.sign(cr), nz: nz * Math.sign(cr), bx: X[j], bz: Z[j], name: R0.name || '', key: t.key + ':' + R0.i }); } }
cand.sort((p, q) => (q.bank - p.bank) || (p.rad - q.rad)); const pick = []; for (const p of cand) { if (pick.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 80)) continue; pick.push(p); if (pick.length >= 2) break; }
window._views = []; for (const p of pick) { // (nx, nz: toward the bend's inside)
  window._views.push([p.bx, p.bz, 1.3, p.x, p.z, 0.6, (p.name || 'bend') + ' r' + Math.round(p.rad) + ' m, bank ' + (p.bank * 100).toFixed(1) + ' %']);
  window._views.push([p.x - p.nx * 16, p.z - p.nz * 16, 1.0, p.x + p.nx * 2, p.z + p.nz * 2, 0.2, 'from its outside']); }
window._picked = pick.map(p => [Math.round(p.x), Math.round(p.z), Math.round(p.rad), +p.bank.toFixed(3), p.name]);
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
  G.car.x = x; G.car.z = z;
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
