// (what is at the places window._pts: the road triangles over each (any height), their kinds, the land, the roads' own
// points near it with their kinds and heights)
const out = []; for (let k = 0; k < 200; k++) { EARTH.pump({ x: camera.position.x, y: camera.position.y, z: camera.position.z, cx: G.car.x, cz: G.car.z }, 1 / 30, true); if (k > 20 && !EARTH.jobs.size && !EARTH.done.length) break; await new Promise(r => setTimeout(r, 30)); }
for (const [x, z] of window._pts) { const t = EARTH.tileAt(x, z); if (!t) { out.push([x, z, 'no tile']); continue; } const P = t.ph, T = P.tri, lx = (x - t.px) * t.isc, lz = (z - t.pz) * t.isc, tris = [];
  for (let i = 0; i < T.length / 9; i++) { const o = i * 9, cx = (T[o] + T[o + 3] + T[o + 6]) / 3, cz = (T[o + 2] + T[o + 5] + T[o + 8]) / 3; if (Math.hypot(cx - lx, cz - lz) < 6) tris.push([+Math.hypot(cx - lx, cz - lz).toFixed(1), P.info[i] & 3, +((T[o + 1] + T[o + 4] + T[o + 7]) / 3).toFixed(2)]); }
  tris.sort((a, b) => a[0] - b[0]); const pts = []; for (const R of t.roads) for (let k = 0; k < R.x.length; k++) { const d = Math.hypot(R.x[k] - lx, R.z[k] - lz); if (d < 8) pts.push([R.i, k, +d.toFixed(1), R.kd[Math.min(k, R.kd.length - 1)], +R.h[k].toFixed(2), +R.hw.toFixed(2)]); }
  out.push({ at: [x, z], local: [+lx.toFixed(1), +lz.toFixed(1)], road: +EARTH.roadAt(t, x, z, 1e9).toFixed(2), rk: EARTH.rk, ground: +EARTH.ground(x, z).toFixed(2), gz: EARTH.gz, tris: tris.slice(0, 6), pts: pts.slice(0, 6) }); }
return out;
