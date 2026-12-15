// (round 95: the road ends near window._q (within window._r m) as the page has them: square, road, end, height, kind)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const out = []; const W = (t, R, i) => [t.px + R.x[i] / t.isc, t.pz + R.z[i] / t.isc]; const [qx, qz] = window._q;
for (const t of EARTH.tiles.values()) { if (t.st !== 2 || !t.roads) continue; for (const R of t.roads) { const n = R.x.length; for (const i of [0, n - 1]) { const [x, z] = W(t, R, i); const d = Math.hypot(x - qx, z - qz); if (d > (window._r || 30)) continue;
  const j = i === 0 ? 1 : n - 2, [x2, z2] = W(t, R, j); out.push([String(t.key || [t.x, t.y]), (R.name || 'r' + R.i).slice(0, 20), R.rank, i ? 'end' : 'start', +x.toFixed(1), +z.toFixed(1), +R.h[i].toFixed(2), R.kd ? R.kd[Math.min(i, n - 2)] & 3 : 0, +R.h[j].toFixed(2), Math.round(Math.atan2(x2 - x, z2 - z) * 180 / Math.PI), t === EARTH.tileAt(x, z) ? 'own' : 'copy']); } } }
out.sort((a, b) => a[4] - b[4] || a[5] - b[5]); return JSON.stringify(out);
