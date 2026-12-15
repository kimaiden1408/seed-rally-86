// ==== ROUND 93: THE EARTH'S FAULTS ROUND 92 LEFT (claude/earth-fixes-2026-12.md) ====
// ---- roads that overlap a road at another height - a flyover's ramp climbing beside the road it leaves, its default
// width wider than the gap between their middles: its deck lay a metre over the road's lanes (Mumbai's Santa
// Cruz-Chembur Link Road, Los Angeles' North Figueroa Street), a car there lifted onto it, its fascia in the lanes.
// Each is narrowed where they run side by side with between 0.3 and 4.5 m of height between them, the room between
// their middles shared by their widths (1.6 m half width at least); a road crossing over another is left to the
// clearance (n92Clear) ----
function n93Apart(M) { const m = M.F.m, step = 3 * m, recs = new Map();
  for (const R of M.roads) { if (R.np < 2) continue; const S1 = R.s[R.np - 1];
    for (let s = R.s[0]; s <= S1 + 1e-6; s = Math.min(S1 + 1, s + step)) { const q = n91At(R, s), A = nearRoads(M, q.x, q.z), hwR = n91Hw(R, s); let best = Infinity;
      if (A) for (const e of A) { const Q = M.roads[Math.floor(e / 65536)], k = e % 65536; if (Q === R || k + 1 >= Q.np) continue;
        const ax = Q.x[k], az = Q.z[k], ex = Q.x[k + 1] - ax, ez = Q.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((q.x - ax) * ex + (q.z - az) * ez) / L2, 0, 1), d = Math.hypot(ax + ex * t - q.x, az + ez * t - q.z);
        const sQ = Q.s[k] + t * (Q.s[k + 1] - Q.s[k]), hwQ = n91Hw(Q, sQ); if (d >= hwR + hwQ || d < 2 * m) continue;
        const gap = Math.abs(q.h - (Q.h[k] + (Q.h[k + 1] - Q.h[k]) * t)); if (gap <= 0.3 || gap >= 4.5) continue;
        if (Math.abs(q.dx * ex + q.dz * ez) / Math.sqrt(L2) < 0.6) continue; // (crossing, not alongside)
        best = Math.min(best, (d - 0.25 * m) * hwR / (hwR + hwQ)); }
      if (best < hwR) { let L = recs.get(R); if (!L) recs.set(R, L = []); L.push([s, Math.max(1.6 * m, best)]); }
      if (s >= S1) break; } }
  for (const [R, L] of recs) { const S1 = R.s[R.np - 1], S = [], W = [];
    for (let s = R.s[0]; s <= S1 + 1e-6; s = Math.min(S1 + 1, s + step)) { let w = n91Hw(R, s); for (const [sr, wr] of L) if (Math.abs(sr - s) <= step * 1.01) w = Math.min(w, wr); S.push(s); W.push(w); if (s >= S1) break; }
    const W2 = W.map((v, i) => Math.min(v, W[Math.max(0, i - 1)] + 0.25 * m, W[Math.min(W.length - 1, i + 1)] + 0.25 * m)); // (eased in at no more than 1 in 12)
    R.hwS = Float32Array.from(W2); R.hwSs = Float32Array.from(S); } }
// ---- road ends that meet with no connector between them: the data's connectors are missing where a square is crowded
// with them (as round 92 found for the bridges' places), and two pieces of a ramp, or the roads of a junction, ending
// at one point stood apart - each piece of Tokyo's Sangenjaya exit ramp held at its own height, a step of 1.5 m where
// one ended and the next began. Ends of roads (not where the square's buffer cut them) within 0.6 m of each other, at
// the same level, are joined by a connector of their own ----
function n93Join(roads, cons, F) { const m = F.m, W = F.W, B = BUFU * F.u, lim = 0.6 * m, cell = 2 * m, H = new Map(), free = []; let n = 0;
  const clip = (x, z) => x <= -B + 0.6 * m || z <= -B + 0.6 * m || x >= W + B - 0.6 * m || z >= W + B - 0.6 * m;
  for (const R of roads) { if (R.np < 2) continue; for (const e of [0, 1]) { if (R.ends[e]) continue; const k = e ? R.np - 1 : 0, x = R.x[k], z = R.z[k]; if (clip(x, z)) continue;
      const o = { R, e, x, z, lv: R.lv[e ? R.np - 2 : 0] }, key = Math.floor(x / cell) + ',' + Math.floor(z / cell); free.push(o); let L = H.get(key); if (!L) H.set(key, L = []); L.push(o); } }
  for (const o of free) { if (o.cid) continue; const gx = Math.floor(o.x / cell), gz = Math.floor(o.z / cell), grp = [o];
    for (let a = gx - 1; a <= gx + 1; a++) for (let b = gz - 1; b <= gz + 1; b++) for (const p of H.get(a + ',' + b) || []) { if (p === o || p.cid || grp.some(q => q.R === p.R) || p.lv !== o.lv) continue; if (Math.hypot(p.x - o.x, p.z - o.z) <= lim) grp.push(p); }
    if (grp.length < 2) continue; const cid = 'v93:' + n++; let x = 0, z = 0; for (const p of grp) { x += p.x; z += p.z; }
    const C = { x: x / grp.length, z: z / grp.length, n: 0, hw: 0, at: [], grade: 0, struct: 0, virt: true }; cons.set(cid, C);
    for (const p of grp) { p.cid = cid; C.n++; C.hw = Math.max(C.hw, p.R.hw); C.at.push([p.R.i, p.e ? p.R.s[p.R.np - 1] : p.R.s[0], p.e]); p.R.ends[p.e] = cid; } }
  return n; }
// ---- land under a surface beside a lower road: a node of the land under the higher of two roads side by side - a ramp
// at grade beside the road it leaves, narrowed apart from it (n93Apart) - took the higher road's height, and the land
// between it and the next node rose over the lower road's edge (by 0.1-0.3 m at Sao Paulo's Viaduto Doutor Manoel): a
// car there was lifted onto the land. Such a node is kept under every road edge within its flat reach, the lower one's
// too; the higher road stands a little over the land at its edge ----
function n93Cap(M, x, z, flat) { const ix = M.net && M.net.ix; if (!ix || !ix.eg) return null; const E = ix.E.a, r = Math.ceil(flat / ix.CS), a0 = Math.floor((x + ix.off) / ix.CS), b0 = Math.floor((z + ix.off) / ix.CS); let hi = null;
  for (let a = a0 - r; a <= a0 + r; a++) for (let b = b0 - r; b <= b0 + r; b++) { if (a < 0 || b < 0 || a >= ix.NC || b >= ix.NC) continue; const L = ix.eg.get(b * ix.NC + a); if (!L) continue;
    for (const o of L) { const q = o * 6, ax = E[q], az = E[q + 2], bx = E[q + 3], bz = E[q + 5], ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-12, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); if (Math.hypot(ax + ex * t - x, az + ez * t - z) > flat) continue;
      const y = E[q + 1] + (E[q + 4] - E[q + 1]) * t - 0.03; if (hi === null || y < hi) hi = y; } }
  return hi; }
