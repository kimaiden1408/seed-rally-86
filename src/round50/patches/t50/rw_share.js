// ==== ROUND 50: EACH REAL ROAD LAID ONCE, THE COURSE A PATH OVER THEM ====
// A course on real roads is the path the player picks over the map's roads; the roads are there once whatever the path
// does. Where the course runs again over a road it has laid already (a stretch driven twice or three times, either way;
// a point-to-point course that goes out along a road and comes back), the later pass is the same road: it is not laid
// again but drives the first one - its surface, heights, crossfall, bumps and what stands by it - as a there-and-back's
// way back and a circuit's later laps already do. Where the course crosses a road it laid earlier, or comes back onto
// one at a junction, it drives onto that road's surface there and its own is laid only up to that road's edge, its
// heights eased over 24 m to meet it. Each later point that lies on an earlier stretch's surface (its middle within that
// road's half width less 0.3 m, the earlier stretch at least RW_SH_GAP points back along the course, the two on the same
// level - not one over the other on a bridge) is marked: rwsh the earlier point it lies on, rwshk 1 the same road driven
// along again (the two lines within 35 degrees of each other, either way, for 16 m or more) or 2 a road it crosses or
// meets, and rwhide (it is not drawn: the earlier road is drawn there). A car on such a point is found on the earlier
// road (rwShareLoc, in locate): on a stretch driven again always, on a crossing only while it is on that road's surface.
const RW_SH_GAP = 40;
function rwShare(K, cN, loop) {
  const P = K.pts, n = cN, sh = new Int32Array(n).fill(-1), kd = new Uint8Array(n), M = loop ? n - 1 : 0;
  const back = (i, j) => { const d = i - j; return loop ? Math.min(d, M - d) : d; }, lvl = p => (p.rwly | 0) * 4 + (p.tag === 'bridge' ? 2 : 0) + (p.rwtu ? 1 : 0);
  for (let i = 0; i < n; i++) { const p = P[i]; if (p.rwturn || (loop && i === n - 1)) continue; let best = -1, bd = 1e9;
    K.grid.query(p.x, p.z, 18, o => { const j = o.i; if (j == null || o.r || j >= i || j + 1 >= n || back(i, j) < RW_SH_GAP) return; const q = P[j]; if (q.rwturn || q.rwhide || lvl(q) !== lvl(p)) return;
      for (const a of [j - 1, j]) { if (a < 0 || a + 1 >= n || back(i, a + 1) < RW_SH_GAP) continue; const A = P[a], B = P[a + 1]; if (A.rwhide && B.rwhide) continue;
        const ex = B.x - A.x, ez = B.z - A.z, L2 = ex * ex + ez * ez || 1e-9, u = clamp(((p.x - A.x) * ex + (p.z - A.z) * ez) / L2, 0, 1), d = Math.hypot(p.x - A.x - ex * u, p.z - A.z - ez * u), hw = (A.w + (B.w - A.w) * u) / 2;
        if (d < hw - 0.3 && d < bd) { bd = d; best = u < 0.5 ? a : a + 1; } } });
    if (best >= 0) { sh[i] = best; const da = Math.abs(wrapAngle(p.h - P[best].h)); kd[i] = da < 35 * D2R || da > 145 * D2R ? 1 : 2; p.rwsh = best; p.rwhide = 1; } }
  // (a stretch along the earlier road shorter than 16 m is where the two meet or part at a junction: there, only where it
  // lies on that road's surface)
  for (let i = 0; i < n;) { if (kd[i] !== 1) { i++; continue; } let j = i; while (j < n && kd[j] === 1) j++; if (j - i < 8) for (let k = i; k < j; k++) kd[k] = 2; i = j; }
  let nAl = 0, nX = 0; for (let i = 0; i < n; i++) if (sh[i] >= 0) { P[i].rwshk = kd[i]; if (kd[i] === 1) nAl++; else nX++; }
  return { sh, kd, nAl, nX };
}
// The later pass's heights: on the earlier road, that road's own (its middle line's, where the point lies along it); for
// 12 points (24 m) out from where it leaves or meets it, eased from that to its own (smoothstep). y: the heights by point
function rwShareY(P, y, N, S) {
  if (!S || !(S.nAl + S.nX)) return; const sh = S.sh, off = new Float64Array(N), has = new Uint8Array(N);
  const at = (i, j) => { const p = P[i]; let bd = 1e18, by = y[j]; for (const a of [j - 1, j]) { if (a < 0 || a + 1 >= N) continue; const A = P[a], B = P[a + 1], ex = B.x - A.x, ez = B.z - A.z, L2 = ex * ex + ez * ez || 1e-9, u = clamp(((p.x - A.x) * ex + (p.z - A.z) * ez) / L2, 0, 1), d = (p.x - A.x - ex * u) ** 2 + (p.z - A.z - ez * u) ** 2; if (d < bd) { bd = d; by = y[a] + (y[a + 1] - y[a]) * u; } } return by; };
  for (let i = 0; i < N; i++) if (sh[i] >= 0) { const t = at(i, sh[i]); off[i] = t - y[i]; has[i] = 1; }
  const add = new Float64Array(N), wt = new Float64Array(N);
  for (let i = 0; i < N; i++) { if (!has[i]) continue; for (const dir of [-1, 1]) { const k1 = i + dir; if (k1 < 0 || k1 >= N || has[k1]) continue;
      for (let d = 1; d <= 12; d++) { const k = i + dir * d; if (k < 0 || k >= N || has[k]) break; const w = smooth(12.5, 0.5, d); if (w > wt[k]) { wt[k] = w; add[k] = off[i] * w; } } } }
  for (let i = 0; i < N; i++) { if (has[i]) y[i] += off[i]; else if (wt[i] > 0) y[i] += add[i]; }
}
// (a car on a later pass's point: on the earlier road it lies on, within six of that road's points of where the mark says;
// on a crossing only while it is on that road's surface, the road's own as it was laid either side of it)
function rwShareLoc(T, res, x, z) {
  const P = T.pts, cN = T.cN || P.length; if (res.s < 0 || res.s + 1 >= cN) return; const A = P[res.s], B = P[res.s + 1], a = A.rwhide ? A : B.rwhide ? B : null; if (!a) return;
  let best = null; for (let k = Math.max(0, a.rwsh - 6); k <= Math.min(cN - 2, a.rwsh + 6); k++) { const Q = P[k], R = P[k + 1]; if (Q.rwhide && R.rwhide) continue;
    const ex = R.x - Q.x, ez = R.z - Q.z, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - Q.x) * ex + (z - Q.z) * ez) / L2, 0, 1), px = Q.x + ex * t, pz = Q.z + ez * t, d = (x - px) ** 2 + (z - pz) ** 2; if (!best || d < best.d) best = { s: k, t, px, pz, d, ex, ez }; }
  if (!best) return; const hw = (P[best.s].w + (P[best.s + 1].w - P[best.s].w) * best.t) / 2;
  if (a.rwshk !== 1 && best.d > (hw + 0.3) * (hw + 0.3)) return;
  res.s = best.s; res.t = best.t; res.px = best.px; res.pz = best.pz; res.d = best.d; res.ex = best.ex; res.ez = best.ez;
}
// (the side roads at the course's junctions: one each however often the course passes it - met at the road laid first -
// and none down a road the course itself runs along: it is the course's own road, not a side road to close)
function rwSpurKeep(C, pts) {
  const R = C.r, K = new Set(), key = (ax, az, bx, bz) => { const a = Math.round(ax * 2) + ',' + Math.round(az * 2), b = Math.round(bx * 2) + ',' + Math.round(bz * 2); return a < b ? a + '|' + b : b + '|' + a; };
  for (let k = 1; k < R.x.length; k++) K.add(key(R.x[k - 1], R.z[k - 1], R.x[k], R.z[k]));
  const seen = new Set();
  return (J, a) => { const W = C.ways[J.way]; if (!W) return false; const k2 = J.at + J.dir; if (k2 < 0 || k2 >= W.x.length) return false;
    const id = J.way + ':' + J.at + ':' + J.dir; if (seen.has(id)) return false; seen.add(id);
    if (K.has(key(W.x[J.at], W.z[J.at], W.x[k2], W.z[k2]))) return false; return true; };
}
