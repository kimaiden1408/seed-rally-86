// (what is under the start: the road square's triangles round the spot, the land's nodes over it)
const sp = EARTH.spot, c = G.car; for (let k = 0; k < 30; k++) { EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); }
const t = EARTH.tileAt(sp.x, sp.z), out = { spot: sp, tile: t ? [t.tx, t.ty, t.W, +t.isc.toFixed(5), Math.round(t.px), Math.round(t.pz)] : null };
if (t) { const lx = (sp.x - t.px) * t.isc, lz = (sp.z - t.pz) * t.isc; out.local = [lx, lz]; out.road = EARTH.roadAt(t, sp.x, sp.z, 1e9); out.rk = EARTH.rk;
  const T = t.ph.tri; let best = null; for (let i = 0; i < T.length / 9; i++) { const cx = (T[i * 9] + T[i * 9 + 3] + T[i * 9 + 6]) / 3, cz = (T[i * 9 + 2] + T[i * 9 + 5] + T[i * 9 + 8]) / 3, d = Math.hypot(cx - lx, cz - lz); if (!best || d < best[0]) best = [d, i, T.slice(i * 9, i * 9 + 9)]; } out.nearTri = best && [best[0], Array.from(best[2]).map(v => +v.toFixed(2))];
  const R = t.roads.find(R => R.name === sp.name); if (R) { let bd = 1e9, bk = 0; for (let k = 0; k < R.x.length; k++) { const d = Math.hypot(R.x[k] - lx, R.z[k] - lz); if (d < bd) { bd = d; bk = k; } } out.roadPt = [bd, R.x[bk], R.z[bk], R.h[bk], R.hw]; } }
out.ground = EARTH.ground(sp.x, sp.z); out.lastN = EARTH.lastN && [EARTH.lastN.z, EARTH.lastN.x, EARTH.lastN.y]; out.surf = EARTH.surf(sp.x, sp.z, sp.y + 1); out.sk = EARTH.sk; out.car = [c.x, c.yb, c.z];
return out;
