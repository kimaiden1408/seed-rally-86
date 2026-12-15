// (round 92: the physics' triangles nearest a point (2D) - window._pts [x, z]: their kind, road, height there, distance)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const dseg = (px, pz, ax, az, bx, bz) => { const ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-12, t = Math.max(0, Math.min(1, ((px - ax) * ex + (pz - az) * ez) / L2)); return Math.hypot(ax + ex * t - px, az + ez * t - pz); };
const out = [];
for (const [x, z] of window._pts) { const t = EARTH.tileAt(x, z), P = t.ph, G = P.grid, lx = (x - t.px) * t.isc, lz = (z - t.pz) * t.isc, a = Math.floor((lx + G.off) / G.CS), b = Math.floor((lz + G.off) / G.CS), c = b * G.NC + a, T = P.tri, L = [];
  for (let q = G.start[c], e = G.start[c + 1]; q < e; q++) { const i = G.items[q], k = i * 9, ax = T[k], az = T[k + 2], bx = T[k + 3], bz = T[k + 5], cx = T[k + 6], cz = T[k + 8];
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); const w1 = ((bz - cz) * (lx - cx) + (cx - bx) * (lz - cz)) / d, w2 = ((cz - az) * (lx - cx) + (ax - cx) * (lz - cz)) / d, w3 = 1 - w1 - w2, inside = w1 >= -1e-4 && w2 >= -1e-4 && w3 >= -1e-4;
    const dist = inside ? 0 : Math.min(dseg(lx, lz, ax, az, bx, bz), dseg(lx, lz, bx, bz, cx, cz), dseg(lx, lz, cx, cz, ax, az)) / t.isc; if (dist > 0.6) continue;
    const info = P.info[i]; L.push([+dist.toFixed(3), info & 3, info >> 4, +((T[k + 1] + T[k + 4] + T[k + 7]) / 3).toFixed(2), [ax, az, bx, bz, cx, cz].map(v => +((v) / t.isc).toFixed(2))]); }
  L.sort((p, q) => p[0] - q[0]); out.push({ x, z, tris: L.slice(0, 8) }); }
return JSON.stringify(out);
