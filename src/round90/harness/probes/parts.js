// (round 90: the roads' parts seen - views of junctions near the car: one with signals, a town corner with its curb
// returns, a country junction's rounded corners, a give-way or stop junction; and a driver's view. A sheet of pictures)
const c = G.car; EARTH.noRebase = true; const W0 = 640, H0 = 360, sheet = document.createElement('canvas'); sheet.width = W0 * 2; sheet.height = H0 * 3; const sg = sheet.getContext('2d');
const settleAt = async (x, z, ms) => { const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < ms) { const y = EARTH.top(x, z) + 30; EARTH.pump({ x, y, z, cx: x, cz: z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 12) break; } else quiet = 0; } };
const tiles = () => [...EARTH.tiles.values()].filter(t => t.st === 2 && t.r90);
const world = (t, p) => [p[0] / t.isc + t.px, p[1] / t.isc + t.pz];
await settleAt(c.x, c.z, 60000);
const near = key => { let best = null; for (const t of tiles()) for (const p of t.r90[key] || []) { const [x, z] = world(t, p), d = Math.hypot(x - c.x, z - c.z); if (!best || d < best.d) best = { x, z, d, n: p[2], dx: p[3], dz: p[4], av: p[5] }; } return best; };
const views = [], info = { tiles: tiles().map(t => Object.assign({}, t.r90, { js: undefined, jc: undefined, jr: undefined, jg: undefined })) };
for (const [key, name] of [['js', 'signals'], ['jc', 'curb returns'], ['jr', 'rounded corners'], ['jg', 'give way / stop']]) { const J = near(key); info[key] = J ? { d: Math.round(J.d), arms: J.n } : null; if (!J) continue; views.push({ name, x: J.x, z: J.z, dx: J.dx, dz: J.dz, av: J.av }); }
let k = 0;
for (const V of views) { await settleAt(V.x, V.z, 30000); const gy = EARTH.top(V.x, V.z);
  window.__co = { p: [V.x + V.dx * 6 + V.dz * 2, gy + 38, V.z + V.dz * 6 - V.dx * 2], l: [V.x, gy, V.z] }; for (let q = 0; q < 3; q++) { EARTH.tick(1 / 30); renderer.render(scene, camera); await new Promise(r => setTimeout(r, 30)); } renderer.render(scene, camera);
  sg.drawImage(renderer.domElement, (k % 2) * W0, Math.floor(k / 2) * H0, W0, H0); sg.fillStyle = 'rgba(0,0,0,0.55)'; sg.fillRect((k % 2) * W0, Math.floor(k / 2) * H0, 230, 24); sg.fillStyle = '#fff'; sg.font = '15px sans-serif'; sg.fillText(V.name, (k % 2) * W0 + 8, Math.floor(k / 2) * H0 + 17); k++;
  // (and one low, as a driver would see it, from 20 m out along the same line)
  if (k < 6) { const dd = Math.min(28, Math.max(12, V.av * 0.8)), lx = V.x + V.dx * dd, lz = V.z + V.dz * dd, ly = EARTH.top(lx, lz) + 1.3; window.__co = { p: [lx, ly, lz], l: [V.x, EARTH.top(V.x, V.z) + 1.5, V.z] }; for (let q = 0; q < 3; q++) { EARTH.tick(1 / 30); renderer.render(scene, camera); await new Promise(r => setTimeout(r, 30)); } renderer.render(scene, camera);
    sg.drawImage(renderer.domElement, (k % 2) * W0, Math.floor(k / 2) * H0, W0, H0); sg.fillStyle = 'rgba(0,0,0,0.55)'; sg.fillRect((k % 2) * W0, Math.floor(k / 2) * H0, 230, 24); sg.fillStyle = '#fff'; sg.fillText(V.name + ' (eye level)', (k % 2) * W0 + 8, Math.floor(k / 2) * H0 + 17); k++; } if (k >= 6) break; }
window.__co = null; window._info = info; console.log('r90info ' + JSON.stringify(info));
return sheet.toDataURL('image/jpeg', 0.85);
