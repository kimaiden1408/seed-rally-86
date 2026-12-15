// (round 92: what the physics has at given points - window._pts [x, z, y?]: every road triangle over each point (its
// height, kind, road index), the land's height and the finest node there, the surface found for y)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const out = [];
for (const p of window._pts) { const [x, z, y] = p, t = EARTH.tileAt(x, z), o = { x, z, tris: [] };
  if (t) { const P = t.ph, G = P.grid, lx = (x - t.px) * t.isc, lz = (z - t.pz) * t.isc, a = Math.floor((lx + G.off) / G.CS), b = Math.floor((lz + G.off) / G.CS);
    if (a >= 0 && b >= 0 && a < G.NC && b < G.NC) { const c = b * G.NC + a, T = P.tri;
      for (let q = G.start[c], e = G.start[c + 1]; q < e; q++) { const i = G.items[q], k = i * 9, ax = T[k], az = T[k + 2], bx = T[k + 3], bz = T[k + 5], cx = T[k + 6], cz = T[k + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;
        const w1 = ((bz - cz) * (lx - cx) + (cx - bx) * (lz - cz)) / d, w2 = ((cz - az) * (lx - cx) + (ax - cx) * (lz - cz)) / d, w3 = 1 - w1 - w2; if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) continue;
        const info = P.info[i]; o.tris.push([+(w1 * T[k + 1] + w2 * T[k + 4] + w3 * T[k + 7]).toFixed(2), info & 3, info >> 4]); } } o.tile = t.key || [t.x, t.y]; }
  o.ground = +EARTH.ground(x, z).toFixed(2); o.gz = EARTH.gz; if (y != null) { o.surf = +EARTH.surf(x, z, y).toFixed(2); o.sk = EARTH.sk; }
  out.push(o); }
return JSON.stringify(out);
