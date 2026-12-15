// (round 95: the roads near window._q (within 30 m), every point's place, height, kind and level, as the page has them)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const out = []; const W = (t, R, i) => [t.px + R.x[i] / t.isc, t.pz + R.z[i] / t.isc]; const [qx, qz] = window._q, nm = window._nm;
for (const t of EARTH.tiles.values()) { if (t.st !== 2 || !t.roads) continue; for (const R of t.roads) { if (nm && (R.name || '') !== nm) continue; let best = 1e9; for (let i = 0; i < R.x.length; i++) { const [x, z] = W(t, R, i); best = Math.min(best, Math.hypot(x - qx, z - qz)); } if (best > (window._r || 30)) continue;
  const pts = []; for (let i = 0; i < R.x.length; i++) { const [x, z] = W(t, R, i); pts.push([+x.toFixed(0), +z.toFixed(0), +R.h[i].toFixed(1), R.kd ? R.kd[i] : 0]); }
  out.push({ tile: String(t.key || [t.x, t.y]), name: R.name || 'r' + R.i, rank: R.rank, n: R.x.length, d: Math.round(best), pts }); } }
return JSON.stringify(out);
