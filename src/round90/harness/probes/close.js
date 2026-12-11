// (round 90: close views of the junctions near the car - window._keys (default ['js', 'jg']): from 14 m out along the
// widest arm at 1.6 m, and from 7 m out 4 m up; a sheet)
const c = G.car; EARTH.noRebase = true; const W0 = 640, H0 = 360, keys = window._keys || ['js', 'jg', 'jc'], sheet = document.createElement('canvas'); sheet.width = W0 * 2; sheet.height = H0 * keys.length; const sg = sheet.getContext('2d');
const settleAt = async (x, z, ms) => { const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < ms) { const y = EARTH.top(x, z) + 30; EARTH.pump({ x, y, z, cx: x, cz: z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 12) break; } else quiet = 0; } };
const tiles = () => [...EARTH.tiles.values()].filter(t => t.st === 2 && t.r90), world = (t, p) => [p[0] / t.isc + t.px, p[1] / t.isc + t.pz];
await settleAt(c.x, c.z, 60000);
const near = (key, skip) => { let best = null; for (const t of tiles()) for (const p of t.r90[key] || []) { const [x, z] = world(t, p), d = Math.hypot(x - c.x, z - c.z); if ((window._needDs && !p[6]) || d < (window._minD || 0)) continue; if (!best || d < best.d) best = { x, z, d, dx: p[3], dz: p[4], av: p[5], ds: p[6] || 0 }; } return best; };
const shot = (k, P, L, label) => { window.__co = { p: P, l: L }; for (let q = 0; q < 3; q++) { EARTH.tick(1 / 30); renderer.render(scene, camera); } renderer.render(scene, camera); sg.drawImage(renderer.domElement, (k % 2) * W0, Math.floor(k / 2) * H0, W0, H0); sg.fillStyle = 'rgba(0,0,0,0.55)'; sg.fillRect((k % 2) * W0, Math.floor(k / 2) * H0, 260, 24); sg.fillStyle = '#fff'; sg.font = '15px sans-serif'; sg.fillText(label, (k % 2) * W0 + 8, Math.floor(k / 2) * H0 + 17); };
let k = 0;
for (const key of keys) { const J = near(key, window._skip || 0); if (!J) { k += 2; continue; } await settleAt(J.x, J.z, 30000);
  const d1 = J.ds ? J.ds + (window._back || 9) : Math.min(16, Math.max(9, J.av * 0.6)), ax = J.x + J.dx * d1, az = J.z + J.dz * d1, side = window._side || 0;
  for (let q = 0; q < 3; q++) { EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); }
  shot(k++, [ax - J.dz * side, EARTH.top(ax, az) + (window._camH || 1.6), az + J.dx * side], [J.x, EARTH.top(J.x, J.z) + 2.0, J.z], key + ' eye level');
  const bx = J.x + J.dx * 7, bz = J.z + J.dz * 7; shot(k++, [bx + J.dz * 3, EARTH.top(bx, bz) + 4.5, bz - J.dx * 3], [J.x - J.dx * 4, EARTH.top(J.x, J.z), J.z - J.dz * 4], key + ' close'); }
window.__co = null; return sheet.toDataURL('image/jpeg', 0.88);
