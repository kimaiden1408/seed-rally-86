// (round 93: decks low over a road - each bridge triangle's middle over a road at grade or a junction less than 4.5 m
// below it (0.3 m at least): counted by 10 m cell, the worst gaps, within window._R of the car)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const c = G.car, R0 = window._R || 400, cells = new Map(); let n = 0, tot = 0;
for (const t of EARTH.tiles.values()) { if (t.st !== 2 || !t.ph) continue; const P = t.ph, G2 = P.grid, T = P.tri, I = P.info, nt = T.length / 9;
  for (let i = 0; i < nt; i++) { if ((I[i] & 3) !== 1) continue; tot++; const k = i * 9, mx = (T[k] + T[k + 3] + T[k + 6]) / 3, my = (T[k + 1] + T[k + 4] + T[k + 7]) / 3, mz = (T[k + 2] + T[k + 5] + T[k + 8]) / 3;
    const wx = t.px + mx / t.isc, wz = t.pz + mz / t.isc; if (Math.hypot(wx - c.x, wz - c.z) > R0) continue;
    const a = Math.floor((mx + G2.off) / G2.CS), b = Math.floor((mz + G2.off) / G2.CS); if (a < 0 || b < 0 || a >= G2.NC || b >= G2.NC) continue; const cc = b * G2.NC + a; let gap = null;
    for (let q = G2.start[cc], e = G2.start[cc + 1]; q < e; q++) { const j = G2.items[q]; if (j === i) continue; const kind = I[j] & 3; if (kind !== 0 && kind !== 3) continue; const o = j * 9, ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;
      const w1 = ((bz - cz) * (mx - cx) + (cx - bx) * (mz - cz)) / d, w2 = ((cz - az) * (mx - cx) + (ax - cx) * (mz - cz)) / d, w3 = 1 - w1 - w2; if (w1 < 0 || w2 < 0 || w3 < 0) continue;
      const h = w1 * T[o + 1] + w2 * T[o + 4] + w3 * T[o + 7], g = (my - h) / t.isc; if (g > 0.3 && g < 4.5 && (gap === null || g < gap)) gap = g; }
    if (gap === null) continue; n++; const key = Math.round(wx / 10) * 10 + ',' + Math.round(wz / 10) * 10; const o = cells.get(key) || { n: 0, min: 99, road: I[i] >> 4 }; o.n++; o.min = Math.min(o.min, gap); cells.set(key, o); } }
const top = [...cells.entries()].sort((p, q) => q[1].n - p[1].n).slice(0, 12).map(([k, o]) => k + ' n' + o.n + ' gap' + o.min.toFixed(2) + ' r' + o.road);
return JSON.stringify({ bridgeTris: tot, low: n, cells: cells.size, top });
