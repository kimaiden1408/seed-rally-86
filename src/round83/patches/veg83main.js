// ==== ROUND 83: NOTHING GROWS ON A ROAD ====
// Round 82 hid the woods' and the scrub's test of the course's own road (a comment ran on over it), so trees and bushes
// stood on the road of every stage; that test is back (plantStage's clearOf). And on a real course nothing grows on the
// map's other roads either - its streets, lanes, tracks, paths and railways as they are drawn (each road's ribbon, max(1.2,
// width) wide; a railway's ballast, 3.2 m), nor under a bridge of one: the woods by the road and its scrub, the map's own
// trees, rows, orchards and vineyards, the fields' bounds and crops, the map's hedges, the far woods' stands and lone trees,
// each kept off them by its own reach.
// (the map's other roads, paths and railways as drawn, in cells of 16 m, each piece with its half width, every piece
// within 10 m of a cell listed in it; built once a course)
function rw83NetIndex(C) {
  if (C._r83n !== undefined) return C._r83n; const S = 16, M = 10, cells = new Map(), segs = [];
  const add = (X, Z, hw) => { for (let k = 0; k + 1 < X.length; k++) { const ax = X[k], az = Z[k], bx = X[k + 1], bz = Z[k + 1]; if (!(isFinite(ax) && isFinite(az) && isFinite(bx) && isFinite(bz))) continue; const id = segs.length; segs.push([ax, az, bx, bz, hw]);
      const a0 = Math.floor((Math.min(ax, bx) - hw - M) / S), a1 = Math.floor((Math.max(ax, bx) + hw + M) / S), b0 = Math.floor((Math.min(az, bz) - hw - M) / S), b1 = Math.floor((Math.max(az, bz) + hw + M) / S);
      for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const key = a * 65536 + b; let L = cells.get(key); if (!L) cells.set(key, L = []); L.push(id); } } };
  for (const L of C.net || []) if (!L.tu && L.x && L.x.length > 1) add(L.x, L.z, Math.max(1.2, L.w || 0) / 2);
  for (const L of C.rail || []) if (!L.tu && L.x && L.x.length > 1) add(L.x, L.z, 1.6);
  const I = segs.length ? { S, cells, segs } : null;
  Object.defineProperty(C, '_r83n', { value: I, enumerable: false, writable: true, configurable: true }); return I;
}
// how far a point is from the edge of the nearest of them (m; less than 0 on one), 99 with none within 10 m; on a real
// course only
function rw83Gap(T, x, z) {
  const C = T.real; if (!C) return 99; const I = rw83NetIndex(C); if (!I) return 99; const L = I.cells.get(Math.floor(x / I.S) * 65536 + Math.floor(z / I.S)); if (!L) return 99;
  let g = 99; for (const id of L) { const s = I.segs[id], dx = s[2] - s[0], dz = s[3] - s[1], l2 = dx * dx + dz * dz, t = l2 > 0 ? clamp(((x - s[0]) * dx + (z - s[1]) * dz) / l2, 0, 1) : 0, d = Math.hypot(x - s[0] - dx * t, z - s[1] - dz * t) - s[4]; if (d < g) g = d; }
  return g;
}
// (a line from a to b clear of them by r all along - looked at every 1.5 m - and of the course's road too where clear is given)
function rw83SegClear(T, ax, az, bx, bz, r, clear) {
  const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 1.5));
  for (let k = 0; k <= n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; if (rw83Gap(T, x, z) < r || (clear && !clear(x, z, r))) return false; }
  return true;
}
// (lines of points cut where a point, or the way on to the next, comes within r of one of them: a hedge or a row of vines
// stops at the road; unchanged off a real course)
function rw83Cut(T, runs, r) {
  if (!T.real || !rw83NetIndex(T.real)) return runs; const out = [];
  for (const run of runs) { let cur = [];
    for (const p of run) { if (rw83Gap(T, p.x, p.z) < r) { if (cur.length > 1) out.push(cur); cur = []; continue; }
      if (cur.length) { const q = cur[cur.length - 1]; if (!rw83SegClear(T, q.x, q.z, p.x, p.z, r)) { if (cur.length > 1) out.push(cur); cur = []; } } cur.push(p); }
    if (cur.length > 1) out.push(cur); }
  return out;
}
// (one of the map's trees where it stands: set back to the verge off the course's road (rw82Verge) and off the map's other
// roads as well, by no more than 2.6 m from where the map has it; null if it cannot stand there)
function rw83Verge(T, x, z, clear, r) {
  const at = rw82Verge(T, x, z, clear, r); if (!at || !T.real) return at; const I = rw83NetIndex(T.real); if (!I) return at;
  for (let pass = 0; pass < 2; pass++) { const px = at[0], pz = at[1], L = I.cells.get(Math.floor(px / I.S) * 65536 + Math.floor(pz / I.S)); if (!L) return at; let b = null;
    for (const id of L) { const s = I.segs[id], dx = s[2] - s[0], dz = s[3] - s[1], l2 = dx * dx + dz * dz, t = l2 > 0 ? clamp(((px - s[0]) * dx + (pz - s[1]) * dz) / l2, 0, 1) : 0, cx = s[0] + dx * t, cz = s[1] + dz * t, d = Math.hypot(px - cx, pz - cz);
      if (d - s[4] < r && (!b || d - s[4] < b.g)) b = { g: d - s[4], cx, cz, d, hw: s[4], dx, dz, l2 }; }
    if (!b) return at; const need = b.hw + r + 0.15; if (need - b.d > 2.6) return null;
    let ux, uz; if (b.d > 0.05) { ux = (px - b.cx) / b.d; uz = (pz - b.cz) / b.d; } else { const l = Math.sqrt(b.l2) || 1; ux = -b.dz / l; uz = b.dx / l; if (((px * 7.31 + pz * 3.17) % 2 + 2) % 2 < 1) { ux = -ux; uz = -uz; } }
    at[0] = b.cx + ux * need; at[1] = b.cz + uz * need; if (!clear(at[0], at[1], r)) return null; }
  return rw83Gap(T, at[0], at[1]) >= r - 0.01 ? at : null;
}
// (whether a point is within r of what the scenery keeps clear - a building, a pit, the old oval - as the woods' keepAt asks)
function rw83Kept(H, x, z, r) { let hit = false; if (H && H.keep) H.keep.query(x, z, r + 15, o => { if (!hit && Math.hypot(o.x - x, o.z - z) < o.r + r) hit = true; }); return hit; }
