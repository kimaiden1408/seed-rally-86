// ==== ROUND 84: DECKS IN THE AIR ====
// The map's other roads on a structure are drawn at their laid heights (rw84Solve; rwBridges), their piers a column under
// a cap where a deck stands high and wide - an urban viaduct's - and never in a road at grade; the map's walls, noise
// barriers and rails that run along such a deck stand on it, not on the ground under it.
// (the decks that stand clear of the ground - 2.5 m or more - in cells of 16 m, each piece with its half width; built once
// a stage)
function rw84Decks(T, gY) {
  const C = T.real; if (!C) return null; if (C._r84d !== undefined) return C._r84d;
  const S = 16, cells = new Map(), segs = [];
  for (const L of C.net || []) { if (!L.y || !L.br || L.tu || L.x.length < 2) continue; const hw = Math.max(1.5, (L.w || 4) / 2) + 0.3;
    for (let k = 0; k + 1 < L.x.length; k++) { const ax = L.x[k], az = L.z[k], bx = L.x[k + 1], bz = L.z[k + 1], ya = L.y[k], yb = L.y[k + 1];
      const ga = gY(ax, az), gb = gY(bx, bz); if (!(ga > -1e8 && gb > -1e8) || Math.max(ya - ga, yb - gb) < 2.5) continue;
      const id = segs.push([ax, az, bx, bz, ya, yb, hw]) - 1, a0 = Math.floor((Math.min(ax, bx) - hw - 2) / S), a1 = Math.floor((Math.max(ax, bx) + hw + 2) / S), b0 = Math.floor((Math.min(az, bz) - hw - 2) / S), b1 = Math.floor((Math.max(az, bz) + hw + 2) / S);
      for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const key = a * 65536 + b; let A = cells.get(key); if (!A) cells.set(key, A = []); A.push(id); } } }
  const D = segs.length ? { S, cells, segs } : null; Object.defineProperty(C, '_r84d', { value: D, enumerable: false, writable: true, configurable: true }); return D;
}
// (the top of a deck a point stands on - within its half width and a metre past its edge - the lowest of any stacked there;
// null on none)
function rw84DeckAt(T, x, z, gY, edge) {
  const D = rw84Decks(T, gY); if (!D) return null; const A = D.cells.get(Math.floor(x / D.S) * 65536 + Math.floor(z / D.S)); if (!A) return null; let y = null;
  for (const id of A) { const s = D.segs[id], ex = s[2] - s[0], ez = s[3] - s[1], L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - s[0]) * ex + (z - s[1]) * ez) / L2, 0, 1), d = Math.hypot(x - s[0] - ex * t, z - s[1] - ez * t);
    if (d <= s[6] + (edge == null ? 1.0 : edge)) { const h = s[4] + (s[5] - s[4]) * t; if (y === null || h < y) y = h; } }
  return y;
}
// (a run of the map's wall, barrier or rail: where it runs along a deck, its points on the deck's top)
function rw84Lift(T, run, gY) { if (!T.real || !rw84Decks(T, gY)) return run; for (const p of run) { const y = rw84DeckAt(T, p.x, p.z, gY); if (y !== null) p.y = y; } return run; }
// (the map's roads at grade - not on a structure - in cells of 16 m: a viaduct's pier is not set in one)
function rw84Grade(T) {
  const C = T.real; if (!C) return null; if (C._r84g !== undefined) return C._r84g; const S = 16, cells = new Map(), segs = [];
  for (const L of C.net || []) { if (L.br || L.tu || L._up || L.foot || L.x.length < 2) continue; const hw = Math.max(1.2, L.w || 3) / 2;
    for (let k = 0; k + 1 < L.x.length; k++) { const ax = L.x[k], az = L.z[k], bx = L.x[k + 1], bz = L.z[k + 1], id = segs.push([ax, az, bx, bz, hw]) - 1;
      const a0 = Math.floor((Math.min(ax, bx) - hw - 3) / S), a1 = Math.floor((Math.max(ax, bx) + hw + 3) / S), b0 = Math.floor((Math.min(az, bz) - hw - 3) / S), b1 = Math.floor((Math.max(az, bz) + hw + 3) / S);
      for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const key = a * 65536 + b; let A = cells.get(key); if (!A) cells.set(key, A = []); A.push(id); } } }
  const G = { S, cells, segs }; Object.defineProperty(C, '_r84g', { value: G, enumerable: false, writable: true, configurable: true }); return G;
}
function rw84OnGrade(T, x, z, r) { const G = rw84Grade(T); if (!G) return false; const A = G.cells.get(Math.floor(x / G.S) * 65536 + Math.floor(z / G.S)); if (!A) return false;
  for (const id of A) { const s = G.segs[id], ex = s[2] - s[0], ez = s[3] - s[1], L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - s[0]) * ex + (z - s[1]) * ez) / L2, 0, 1); if (Math.hypot(x - s[0] - ex * t, z - s[1] - ez * t) < s[4] + r) return true; } return false; }
