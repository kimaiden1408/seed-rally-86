// (round 90: a country road's parts: views along the car's road from points window._at (m along its course: default
// several) - at eye level and from 10 m up behind; a sheet)
const c = G.car; EARTH.noRebase = true; const W0 = 640, H0 = 360, at = window._at || [0, 60, 150, 260], sheet = document.createElement('canvas'); sheet.width = W0 * 2; sheet.height = H0 * at.length; const sg = sheet.getContext('2d');
const settleAt = async (x, z, ms) => { const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < ms) { const y = EARTH.top(x, z) + 30; EARTH.pump({ x, y, z, cx: x, cz: z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 12) break; } else quiet = 0; } };
const shot = (k, P, L, label) => { window.__co = { p: P, l: L }; for (let q = 0; q < 3; q++) { EARTH.tick(1 / 30); renderer.render(scene, camera); } renderer.render(scene, camera); sg.drawImage(renderer.domElement, (k % 2) * W0, Math.floor(k / 2) * H0, W0, H0); sg.fillStyle = 'rgba(0,0,0,0.55)'; sg.fillRect((k % 2) * W0, Math.floor(k / 2) * H0, 300, 24); sg.fillStyle = '#fff'; sg.font = '15px sans-serif'; sg.fillText(label, (k % 2) * W0 + 8, Math.floor(k / 2) * H0 + 17); };
// (the road ahead of the car: followed by its own heading, the surface found under each step)
let x = c.x, z = c.z, h = c.psi; const path = [[x, z, h]]; for (let s = 0; s < Math.max(...at) + 60; s += 3) { EARTH.surf(x, z, EARTH.top(x, z) + 1); const t = EARTH.st; let best = null;
  if (t && t.roads) for (const R of t.roads) { for (let k = 0; k + 1 < R.x.length; k++) { const ax = R.x[k] / t.isc + t.px, az = R.z[k] / t.isc + t.pz, bx = R.x[k + 1] / t.isc + t.px, bz = R.z[k + 1] / t.isc + t.pz, ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-9, u = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / L2)), d = Math.hypot(ax + ex * u - x, az + ez * u - z); if (!best || d < best.d) { let hh = Math.atan2(ex, ez); if (Math.cos(hh - h) < 0) hh += Math.PI; best = { d, h: hh }; } } }
  if (best) h = best.h; x += Math.sin(h) * 3; z += Math.cos(h) * 3; path.push([x, z, h]); if (s % 30 === 0) await settleAt(x, z, 4000); }
let k = 0;
for (const a of at) { const p = path[Math.min(path.length - 1, Math.round(a / 3))], q = path[Math.min(path.length - 1, Math.round(a / 3) + 12)]; await settleAt(p[0], p[1], 20000);
  shot(k++, [p[0], EARTH.top(p[0], p[1]) + 1.3, p[1]], [q[0], EARTH.top(q[0], q[1]) + 1.0, q[1]], 'eye level, ' + a + ' m');
  const b = path[Math.max(0, Math.round(a / 3) - 4)]; shot(k++, [b[0], EARTH.top(b[0], b[1]) + 10, b[1]], [q[0], EARTH.top(q[0], q[1]), q[1]], 'from above, ' + a + ' m'); }
window.__co = null; return sheet.toDataURL('image/jpeg', 0.86);
