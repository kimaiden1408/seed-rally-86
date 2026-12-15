// ==== ROUND 91: THE ROADS AS ONE SURFACE ====
// A square's roads were ribbons laid over each other at every junction, a disc over them all, each at a height of its
// own: the car met steps, holes and walls where they crossed. Now the road model's roads are cut at the connectors where
// others meet them into edges; connectors joined by an edge shorter than the roads are wide (a divided road's two
// carriageways, a crossing's two halves) are gathered into one junction; each junction's area is a polygon - its arms
// cut back to where their edges clear the corners between them, each corner a curb's arc - its heights a plane through
// its arms' ends, each arm eased to that plane along its way in. Every arm's ribbon meets its junction's area along one
// line of shared points: the road is one surface, nothing laid over anything else, and the physics drives on the very
// triangles drawn. n91Y: the surface's height at a place (for the paint, the land's grading, the props).

// (a point s along road R: its place, its direction and its left-hand normal (+90 degrees in the frame's angles), its
// height as the model has it)
function n91At(R, s) {
  const n = R.np; s = clamp(s, R.s[0], R.s[n - 1]); let lo = 0, hi = n - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (R.s[mid] <= s) lo = mid; else hi = mid; }
  const k = Math.min(lo, n - 2), L = R.s[k + 1] - R.s[k] || 1e-9, t = clamp((s - R.s[k]) / L, 0, 1), ex = R.x[k + 1] - R.x[k], ez = R.z[k + 1] - R.z[k], el = Math.hypot(ex, ez) || 1;
  return { k, t, x: R.x[k] + ex * t, z: R.z[k] + ez * t, dx: ex / el, dz: ez / el, h: R.h[k] + (R.h[k + 1] - R.h[k]) * t, kd: R.kd[k] };
}
// (its half width at s: the road's, or where buildings stand closer, as n91Widths narrowed it)
function n91Hw(R, s) { const W = R.hwS; if (!W) return R.hw; const n = W.length, S = R.hwSs; if (s <= S[0]) return W[0]; if (s >= S[n - 1]) return W[n - 1]; let lo = 0, hi = n - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (S[mid] <= s) lo = mid; else hi = mid; } const t = (s - S[lo]) / (S[hi] - S[lo] || 1); return W[lo] + (W[hi] - W[lo]) * t; }

// ---- each road's width where buildings stand on both sides of it closer than its width: the street as it really is
// between its houses (a ray to the nearest wall each side from its middle every 5 m; the width the nearer of the two
// allows, 0.35 m from it, never under 1.4 m; the middle of three, smoothed) ----
function n91Widths(M) {
  const B = M.bld, m = M.F.m; if (!B) return;
  for (const R of M.roads) { R.hwS = null; if (R.np < 2 || R.kd.some(k => k !== 0)) continue; const L = R.s[R.np - 1] - R.s[0]; if (L < 2 * m) continue;
    const step = 5 * m, S = [], W = []; let narrowed = false;
    for (let s = R.s[0]; s <= R.s[R.np - 1] + 1e-6; s += Math.min(step, Math.max(1e-3, R.s[R.np - 1] - s) || step)) { const q = n91At(R, s), nx = -q.dz, nz = q.dx;
      const dl = r90Ray(B, q.x, q.z, nx, nz, R.hw + 6 * m), dr = r90Ray(B, q.x, q.z, -nx, -nz, R.hw + 6 * m), free = Math.min(dl, dr) - 0.35 * m;
      let w = R.hw; if (dl < R.hw + 6 * m && dr < R.hw + 6 * m && free < R.hw) { w = Math.max(1.4 * m, free); narrowed = true; } S.push(s); W.push(w); if (s >= R.s[R.np - 1]) break; }
    if (!narrowed) continue;
    const W2 = W.map((v, i) => { const a = W[Math.max(0, i - 1)], b = v, c = W[Math.min(W.length - 1, i + 1)]; return Math.max(Math.min(a, b), Math.min(Math.max(a, b), c)); });
    const W3 = W2.map((v, i) => (W2[Math.max(0, i - 1)] + 2 * v + W2[Math.min(W2.length - 1, i + 1)]) / 4);
    R.hwS = Float32Array.from(W3); R.hwSs = Float32Array.from(S); }
}

// ---- the network: edges, junctions, their polygons and heights ----
const N91 = { tMin: 0.6, merge: 1.25, mergeMax: 42, ease: 22, slope: 0.12, straight: 165 * Math.PI / 180 };
function n91Net(M) {
  const F = M.F, m = F.m, roads = M.roads, nodes = new Map(), edges = [];
  // (the places along each road where others meet it: its ends' connectors and the ones along it that others share)
  const along = roads.map(() => []);
  for (const [cid, C] of M.cons) { if (C.n < 2) continue; const own = new Set(C.at.map(a => a[0])); if (own.size < 2 && C.at.every(a => a[2] < 0)) continue; // (a road's own point only)
    for (const [ri, s, end] of C.at) along[ri].push({ s, cid, end }); }
  for (const R of roads) { if (R.np < 2) continue; const n = R.np, P = [{ s: R.s[0], cid: R.ends[0] || null }], Q = along[R.i].filter(p => p.end < 0 && p.s > R.s[0] + 0.3 * m && p.s < R.s[n - 1] - 0.3 * m).sort((a, b) => a.s - b.s);
    for (const p of Q) if (p.s - P[P.length - 1].s > 0.3 * m) P.push({ s: p.s, cid: p.cid }); P.push({ s: R.s[n - 1], cid: R.ends[1] || null });
    for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1]; if (b.s - a.s < 0.05 * m) continue; const e = { i: edges.length, R, sa: a.s, sb: b.s, L: b.s - a.s, a: a.cid, b: b.cid, t: [0, 0], J: [null, null], arm: [null, null] }; edges.push(e);
      for (const [cid, end] of [[a.cid, 0], [b.cid, 1]]) { if (!cid) continue; let N = nodes.get(cid); if (!N) { const C = M.cons.get(cid); nodes.set(cid, N = { cid, x: C.x, z: C.z, ends: [], cl: -1 }); } N.ends.push({ e, end }); } } }
  // (an edge's point d along it from one end, facing away from that end)
  const ptE = (e, end, d) => { const s = end ? e.sb - d : e.sa + d, q = n91At(e.R, s); if (end) { q.dx = -q.dx; q.dz = -q.dz; } q.s = s; return q; };
  const hwE = (e, end, d) => n91Hw(e.R, end ? e.sb - d : e.sa + d);
  // (which connectors need an area of their own: three or more ends, or two that turn or change width; the rest, joints)
  const dirOf = (e, end) => { const d = Math.min(8 * m, e.L / 2), a = ptE(e, end, 0), b = ptE(e, end, d); const L = Math.hypot(b.x - a.x, b.z - a.z) || 1; return [(b.x - a.x) / L, (b.z - a.z) / L]; };
  for (const N of nodes.values()) { N.jn = N.ends.length >= 3;
    if (N.ends.length === 2) { const [p, q] = N.ends, d1 = dirOf(p.e, p.end), d2 = dirOf(q.e, q.end), dot = -(d1[0] * d2[0] + d1[1] * d2[1]), w1 = hwE(p.e, p.end, 0), w2 = hwE(q.e, q.end, 0);
      N.jn = dot < Math.cos(30 * D2R) || Math.abs(w1 - w2) > 0.25 * m || (p.e.R.kd[0] !== q.e.R.kd[0] && false); } }
  // (junctions joined by a short edge, gathered)
  const par = new Map(), find = c => { let r = c; while (par.get(r) !== r) r = par.get(r); let q = c; while (par.get(q) !== r) { const nx = par.get(q); par.set(q, r); q = nx; } return r; };
  for (const N of nodes.values()) par.set(N.cid, N.cid);
  const maxHw = N => { let w = 0; for (const { e, end } of N.ends) w = Math.max(w, hwE(e, end, 0)); return w; };
  for (const e of edges) { if (!e.a || !e.b || e.a === e.b) continue; const A = nodes.get(e.a), B = nodes.get(e.b); if (!A.jn || !B.jn) continue; const lim = Math.min(N91.mergeMax * m, N91.merge * (maxHw(A) + maxHw(B)) + 4 * m); if (e.L < lim) par.set(find(e.a), find(e.b)); }
  const clusters = new Map(); for (const N of nodes.values()) { if (!N.jn) continue; const r = find(N.cid); let C = clusters.get(r); if (!C) clusters.set(r, C = { nodes: [], arms: [], inner: [] }); C.nodes.push(N); N.cl = r; }
  const J = [];
  for (const C of clusters.values()) { C.i = J.length; J.push(C); let sx = 0, sz = 0; for (const N of C.nodes) { sx += N.x; sz += N.z; } C.x = sx / C.nodes.length; C.z = sz / C.nodes.length;
    const inC = new Set(C.nodes.map(N => N.cid));
    for (const N of C.nodes) for (const { e, end } of N.ends) { const other = end ? e.a : e.b; if (other && inC.has(other) && e.L < N91.mergeMax * m && (C.nodes.length > 1 || e.L < 2 * maxHw(N))) { if (!C.inner.includes(e)) C.inner.push(e); continue; } C.arms.push({ e, end, N }); } }
  for (const C of J) for (const e of C.inner) e.inner = C;
  // ---- each junction's area ----
  for (const C of J) n91Area(M, C, ptE, hwE);
  // ---- the joints: two edges meeting straight on, one cross-section shared ----
  for (const N of nodes.values()) { if (N.jn || N.ends.length !== 2) continue; const [p, q] = N.ends; if (p.e.inner || q.e.inner) continue; const a = ptE(p.e, p.end, 0), b = ptE(q.e, q.end, 0), d1 = [a.dx, a.dz], d2 = [-b.dx, -b.dz];
    let tx = d1[0] + d2[0], tz = d1[1] + d2[1]; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl; // (the joint's direction: along p's way out)
    const nx = -tz, nz = tx, hw = Math.max(hwE(p.e, p.end, 0), hwE(q.e, q.end, 0)), x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, h = (a.h + b.h) / 2;
    const xs = { x, z, nx, nz, hw, h, joint: true }; for (const [o, sgn] of [[p, 1], [q, -1]]) { o.e.xs = o.e.xs || [null, null]; o.e.xs[o.end] = { ...xs, sgn }; } }
  M.net = { edges, nodes, J, m };
  n91Index(M);
  return M.net;
}

// (a junction's area: its arms by angle round it, each corner between two of them - where their edges meet - rounded by a
// curb's arc, each arm cut back to clear its corners; the outline round it all; a plane through the arms' ends)
const N91R = { trunk: 8, primary: 7.5, secondary: 7, tertiary: 6.5, unclassified: 6, residential: 5.5, living_street: 5, service: 3, motorway: 9, track: 3 };
function n91Area(M, C, ptE, hwE) {
  const m = M.F.m, A = C.arms; if (!A.length) return;
  for (const a of A) { const e = a.e, d = Math.min(9 * m, e.L * 0.5), p0 = ptE(e, a.end, 0), p1 = ptE(e, a.end, d), L = Math.hypot(p1.x - p0.x, p1.z - p0.z) || 1;
    a.o = [p0.x, p0.z]; a.d = [(p1.x - p0.x) / L, (p1.z - p0.z) / L]; a.n = [-a.d[1], a.d[0]]; a.hw = hwE(e, a.end, 0); const ref = ptE(e, a.end, Math.min(14 * m, e.L * 0.6)); a.ang = Math.atan2(ref.z - C.z, ref.x - C.x); a.need = N91.tMin * m; a.cn = [null, null]; }
  A.sort((p, q) => p.ang - q.ang);
  const urb = A.some(a => a.e.R.p90 && a.e.R.p90.sw) || M.town;
  // (the corners: arm i's left side (+n) against arm i+1's right (-n))
  const k = A.length;
  for (let i = 0; i < k; i++) { const a = A[i], b = A[(i + 1) % k]; if (k === 1) break;
    let dl = Math.atan2(b.d[1], b.d[0]) - Math.atan2(a.d[1], a.d[0]); while (dl <= 0) dl += 2 * Math.PI; while (dl > 2 * Math.PI) dl -= 2 * Math.PI;
    if (k === 2 && i === 1) { /* (two arms: the other side's corner, the long way round) */ }
    const cor = { a, b, dl, straight: dl >= N91.straight };
    if (!cor.straight) {
      const pax = a.o[0] + a.n[0] * a.hw, paz = a.o[1] + a.n[1] * a.hw, pbx = b.o[0] - b.n[0] * b.hw, pbz = b.o[1] - b.n[1] * b.hw;
      const det = a.d[0] * (-b.d[1]) - (-b.d[0]) * a.d[1], rx = pbx - pax, rz = pbz - paz; let t, u;
      if (Math.abs(det) < 1e-6) { t = u = 1e9; } else { t = (rx * (-b.d[1]) - (-b.d[0]) * rz) / det; u = (a.d[0] * rz - a.d[1] * rx) / det; }
      // (kerbs that meet only far out - two carriageways side by side, a median between - no corner: a chord across)
      if (!(t < 20 * m && u < 20 * m) || t < -3 * m || u < -3 * m) { cor.straight = true; a.cn[1] = cor; b.cn[0] = cor; continue; }
      const big = Math.max(a.e.R.rank <= b.e.R.rank ? 0 : 1, 0), cls = (a.e.R.rank <= b.e.R.rank ? a : b).e.R.cls.replace('_link', '');
      let r = (urb ? (N91R[cls] || 5.5) : ((a.e.R.rank <= 3 || b.e.R.rank <= 3) ? 12 : 6)) * m; void big;
      if (a.e.R.link || b.e.R.link) r = Math.min(r, 4 * m); if (dl < 25 * D2R) r = 0.4 * m;
      const tn = Math.tan(dl / 2); r = Math.min(r, 9 * m * tn); const dt = r / Math.max(tn, 1e-3);
      Object.assign(cor, { t, u, r, dt, px: pax + a.d[0] * t, pz: paz + a.d[1] * t });
      a.need = Math.max(a.need, t + dt); b.need = Math.max(b.need, u + dt); }
    a.cn[1] = cor; b.cn[0] = cor; }
  // (each arm cut back that far - no further than its edge allows, its other end's junction's share kept)
  for (const a of A) { const e = a.e, other = a.end ? e.a : e.b, otherJ = other && e.J[1 - a.end] !== undefined; void otherJ; a.trim = Math.max(N91.tMin * m, a.need); }
  for (const a of A) { const e = a.e; e.J[a.end] = C; e.arm[a.end] = a; e.t[a.end] = a.trim; }
  for (const a of A) { const e = a.e, t0 = e.t[0], t1 = e.t[1], room = e.L - 0.1 * m; if (t0 + t1 > room) { const f = room / (t0 + t1); e.t[0] = t0 * f; e.t[1] = t1 * f; } a.trim = e.t[a.end]; }
}

// (once every junction has cut its arms: the cross-sections where arms meet their areas, the outlines, the planes, and
// each edge's easing to its junctions' planes)
function n91Finish(M) {
  const net = M.net, m = M.F.m;
  const xsAt = (e, end) => { const a = e.arm[end], d = e.t[end], s = end ? e.sb - d : e.sa + d, q = n91At(e.R, s); let dx = q.dx, dz = q.dz; if (end) { dx = -dx; dz = -dz; } const hw = n91Hw(e.R, s); return { x: q.x, z: q.z, nx: -dz, nz: dx, hw, h: q.h, s, a }; };
  for (const e of net.edges) { if (e.inner) continue; e.xs = e.xs || [null, null]; for (const end of [0, 1]) if (e.arm[end]) e.xs[end] = xsAt(e, end); }
  for (const e of net.edges) { let w = e.R.hw; if (e.R.hwS) for (const v of e.R.hwS) w = Math.max(w, v); e.cols = w >= 4.5 * m ? N91COL : N91COL3; }
  for (const N of net.nodes.values()) if (!N.jn && N.ends.length === 2) { const [p, q] = N.ends; if (p.e.cols !== q.e.cols) p.e.cols = q.e.cols = N91COL; }
  for (const C of net.J) {
    const A = C.arms; if (!A.length) continue;
    // (the plane: least squares through the arms' cut ends, no steeper than N91.slope)
    let P = null; const pts = A.map(a => { const x = a.e.xs[a.end]; return [x.x, x.z, x.h, Math.max(1, x.hw)]; });
    if (pts.length >= 3) { let sw = 0, sx = 0, sz = 0, sh = 0; for (const [x, z, h, w] of pts) { sw += w; sx += w * x; sz += w * z; sh += w * h; } const cx = sx / sw, cz = sz / sw, ch = sh / sw; let a11 = 0, a12 = 0, a22 = 0, b1 = 0, b2 = 0; for (const [x, z, h, w] of pts) { const dx = x - cx, dz = z - cz, dh = h - ch; a11 += w * dx * dx; a12 += w * dx * dz; a22 += w * dz * dz; b1 += w * dx * dh; b2 += w * dz * dh; } const det = a11 * a22 - a12 * a12; if (Math.abs(det) > 1e-6 * (a11 + a22 + 1e-9) ** 2) P = { cx, cz, ch, gx: (b1 * a22 - b2 * a12) / det, gz: (a11 * b2 - a12 * b1) / det }; }
    if (!P) { // (two ends, or all in a line: the slope along the farthest pair only)
      let bi = 0, bj = Math.min(1, pts.length - 1), bd = -1; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]); if (d > bd) { bd = d; bi = i; bj = j; } }
      const p = pts[bi], q = pts[bj], L = Math.max(bd, 1e-3), g = (q[2] - p[2]) / L; let sh = 0, sw = 0; for (const [, , h, w] of pts) { sh += h * w; sw += w; } P = { cx: (p[0] + q[0]) / 2, cz: (p[1] + q[1]) / 2, ch: (p[2] + q[2]) / 2, gx: g * (q[0] - p[0]) / L, gz: g * (q[1] - p[1]) / L }; void sh; void sw; }
    const gm = Math.hypot(P.gx, P.gz) / m; if (gm > N91.slope) { P.gx *= N91.slope / gm; P.gz *= N91.slope / gm; }
    C.P = P; C.y = (x, z) => P.ch + P.gx * (x - P.cx) + P.gz * (z - P.cz);
    // (each corner's curb arc: its tangent points no further out than either arm's cut)
    for (const a of A) { const c = a.cn[1]; if (!c || c.straight || A.length < 2) continue; const b = c.b, da = Math.min(c.t + c.dt, a.trim), db = Math.min(c.u + c.dt, b.trim), dt2 = Math.max(0, Math.min(da - c.t, db - c.u));
      if (c.r > 0.3 * m && dt2 > 0.2 * m) { const r = dt2 * Math.tan(c.dl / 2), ta = [c.px + a.d[0] * dt2, c.pz + a.d[1] * dt2], tb = [c.px + b.d[0] * dt2, c.pz + b.d[1] * dt2];
        let bx = a.d[0] + b.d[0], bz = a.d[1] + b.d[1]; const bl = Math.hypot(bx, bz) || 1; bx /= bl; bz /= bl; const cd = r / Math.max(Math.sin(c.dl / 2), 1e-3), ccx = c.px + bx * cd, ccz = c.pz + bz * cd;
        const a0 = Math.atan2(ta[1] - ccz, ta[0] - ccx), a1 = Math.atan2(tb[1] - ccz, tb[0] - ccx); let sw = a1 - a0; while (sw > Math.PI) sw -= 2 * Math.PI; while (sw < -Math.PI) sw += 2 * Math.PI;
        c.arc = { ccx, ccz, r, a0, sw, ta, tb }; } else c.arc = null; }
    try { n91Outline(M, C); } catch (er) { r90Err(er); C.out = null; }
  }
  // (each edge's heights eased to its junctions' planes: the correction at its cut end, faded over its way in)
  for (const e of net.edges) { if (e.inner) continue; e.ease = [null, null];
    for (const end of [0, 1]) { const C = e.J[end]; if (!C || !C.y) continue; const x = e.xs[end], d0 = C.y(x.x, x.z) - x.h, room = Math.max(0, e.L - e.t[0] - e.t[1]), Lt = clamp(e.J[1 - end] ? room / 2 : room - 0.5 * m, 0, N91.ease * m);
      e.ease[end] = { C, d0, Lt, s0: x.s }; } }
}
// ---- a junction's outline: the road it covers drawn into a grid of 20 cm cells - each arm from its node to its cut,
// the short edges within it, each corner's fillet out to its curb's arc (or, on a bend's outer side, to where the kerbs
// meet) - the cells' edge traced round, simplified within 8 cm, and each arm's cut laid in exactly (its five points, the
// ones its ribbon ends with). Any arrangement of roads gives one simple outline this way, islands within it as holes. ----
function n91Outline(M, C) {
  const m = M.F.m, A = C.arms, cs = 0.2 * m, shapes = [], cuts = [];
  const along = (e, s0, s1, flip) => { // (a stretch of an edge, full width, as a polygon)
    const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / (2 * m))), L = [], R = [];
    for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n, q = n91At(e.R, s), hw = n91Hw(e.R, s); L.push([q.x - q.dz * hw, q.z + q.dx * hw]); R.push([q.x + q.dz * hw, q.z - q.dx * hw]); }
    void flip; return L.concat(R.reverse()); };
  for (const a of A) { const e = a.e, x = e.xs[a.end]; if (!x) continue; const sN = a.end ? e.sb : e.sa; if (Math.abs(x.s - sN) > 1e-3) shapes.push(along(e, sN, x.s));
    cuts.push({ a, x, p0: [x.x - x.nx * x.hw, x.z - x.nz * x.hw], p1: [x.x + x.nx * x.hw, x.z + x.nz * x.hw] }); }
  for (const e of C.inner) shapes.push(along(e, e.sa, e.sb));
  // (the fillets, each kept behind both arms' cuts)
  const behind = (P, cu) => { const nx = cu.a.d[0], nz = cu.a.d[1], d0 = cu.x.x * nx + cu.x.z * nz; const out = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], dp = p[0] * nx + p[1] * nz - d0, dq = q[0] * nx + q[1] * nz - d0; if (dp <= 0) out.push(p); if ((dp < 0) !== (dq < 0) && dp !== dq) { const t = dp / (dp - dq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return out; };
  const cutOf = a => cuts.find(c => c.a === a);
  for (let i = 0; i < A.length && A.length > 1; i++) { const a = A[i], c = a.cn[1]; if (!c) continue; const b = c.b, ka = [a.o[0] + a.n[0] * a.hw, a.o[1] + a.n[1] * a.hw], kb = [b.o[0] - b.n[0] * b.hw, b.o[1] - b.n[1] * b.hw]; let P = null;
    if (!c.straight && c.arc) { const r = c.arc; P = [a.o, ka, r.ta]; const ns = Math.max(2, Math.ceil(Math.abs(r.sw) / (10 * D2R))); for (let q = 1; q < ns; q++) { const an = r.a0 + r.sw * q / ns; P.push([r.ccx + Math.cos(an) * r.r, r.ccz + Math.sin(an) * r.r]); } P.push(r.tb, kb, b.o); }
    else if (!c.straight) P = [a.o, ka, [c.px, c.pz], kb, b.o];
    else { const det = a.d[0] * (-b.d[1]) - (-b.d[0]) * a.d[1], rx = kb[0] - ka[0], rz = kb[1] - ka[1]; let po = null;
      if (c.dl > 195 * D2R && Math.abs(det) > 1e-6) { const t = (rx * (-b.d[1]) - (-b.d[0]) * rz) / det, u = (a.d[0] * rz - a.d[1] * rx) / det; if (t > -30 * m && u > -30 * m && t < 1 * m && u < 1 * m) po = [ka[0] + a.d[0] * t, ka[1] + a.d[1] * t]; }
      P = po ? [a.o, ka, po, kb, b.o] : [a.o, ka, kb, b.o]; }
    const ca = cutOf(a), cb = cutOf(b); if (ca) P = behind(P, ca); if (cb && P.length >= 3) P = behind(P, cb); if (P.length >= 3) shapes.push(P); }
  // (the grid over it all)
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const P of shapes) for (const [x, z] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  if (!(x1 > x0)) { C.out = null; return; } x0 -= 3 * cs; z0 -= 3 * cs; const NX = Math.ceil((x1 - x0) / cs) + 4, NZ = Math.ceil((z1 - z0) / cs) + 4; if (NX * NZ > 4e6) { C.out = null; return; }
  const G = new Uint8Array(NX * NZ);
  for (const P of shapes) { let pz0 = 1e9, pz1 = -1e9; for (const p of P) { pz0 = Math.min(pz0, p[1]); pz1 = Math.max(pz1, p[1]); }
    for (let j = Math.max(0, Math.floor((pz0 - z0) / cs)); j <= Math.min(NZ - 1, Math.ceil((pz1 - z0) / cs)); j++) { const zc = z0 + (j + 0.5) * cs, xs = [];
      for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if ((p[1] <= zc) !== (q[1] <= zc)) xs.push(p[0] + (zc - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); }
      xs.sort((u, v) => u - v); for (let k = 0; k + 1 < xs.length; k += 2) { const ia = Math.max(0, Math.ceil((xs[k] - x0) / cs - 0.5)), ib = Math.min(NX - 1, Math.floor((xs[k + 1] - x0) / cs - 0.5)); for (let i = ia; i <= ib; i++) G[j * NX + i] = 1; } } }
  // (the cells' edges traced: each boundary between a filled cell and an empty one, joined into loops - filled on the left)
  const nxt = new Map(), key = (i, j) => j * (NX + 1) + i, cell = (i, j) => i >= 0 && j >= 0 && i < NX && j < NZ ? G[j * NX + i] : 0, add = (a, b) => { let L = nxt.get(a); if (!L) nxt.set(a, L = []); L.push(b); };
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { if (!cell(i, j)) continue;
    if (!cell(i, j - 1)) add(key(i + 1, j), key(i, j)); if (!cell(i, j + 1)) add(key(i, j + 1), key(i + 1, j + 1)); if (!cell(i - 1, j)) add(key(i, j), key(i, j + 1)); if (!cell(i + 1, j)) add(key(i + 1, j + 1), key(i + 1, j)); }
  const loops = [], XY = k => [k % (NX + 1), Math.floor(k / (NX + 1))];
  for (const [k0, L0] of nxt) { while (L0.length) { const L = []; let prev = k0, k = L0.shift(), g = 0; L.push(XY(k0)); while (k !== k0 && g++ < 1e6) { L.push(XY(k)); const Ls = nxt.get(k); if (!Ls || !Ls.length) break; let pick = 0;
        if (Ls.length > 1) { const [pi, pj] = XY(prev), [ci, cj] = XY(k); for (let q = 0; q < Ls.length; q++) { const [ni, nj] = XY(Ls[q]); if ((ci - pi) * (nj - cj) - (cj - pj) * (ni - ci) > 0) { pick = q; break; } } }
        prev = k; k = Ls.splice(pick, 1)[0]; }
      if (L.length >= 4) loops.push(L.map(([i, j]) => [x0 + i * cs, z0 + j * cs])); } }
  // (each loop's corners cut a half cell in - its staircase smoothed - then simplified within 8 cm)
  const dp = (P, tol) => { if (P.length < 4) return P; const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]]; while (st.length) { const [i0, i1] = st.pop(); const a = P[i0], b = P[i1], ex = b[0] - a[0], ez = b[1] - a[1], el = Math.hypot(ex, ez) || 1e-9; let bd = -1, bi = -1; for (let i = i0 + 1; i < i1; i++) { const d = Math.abs((P[i][0] - a[0]) * ez - (P[i][1] - a[1]) * ex) / el; if (d > bd) { bd = d; bi = i; } } if (bd > tol) { keep[bi] = 1; st.push([i0, bi], [bi, i1]); } } return P.filter((_, i) => keep[i]); };
  const area = P => { let s2 = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; s2 += p[0] * q[1] - q[0] * p[1]; } return s2 / 2; };
  const rings = loops.map(L => { const S = L.map((p, i) => { const q = L[(i + 1) % L.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }); const n = S.length, h = n >> 1; const a1 = dp(S.slice(0, h + 1), 0.13 * m), a2 = dp(S.slice(h).concat([S[0]]), 0.13 * m); return a1.slice(0, -1).concat(a2.slice(0, -1)).map(p => ({ x: p[0], z: p[1] })); }).filter(R => R.length >= 3);
  if (!rings.length) { C.out = null; return; }
  let outer = rings[0], oa = Math.abs(area(outer.map(p => [p.x, p.z]))); for (const R of rings) { const a2 = Math.abs(area(R.map(p => [p.x, p.z]))); if (a2 > oa) { oa = a2; outer = R; } } const outer0 = outer;
  // (each arm's cut laid in exactly: the outline's points along its cut replaced by its five)
  for (const cu of cuts) { const ex = cu.p1[0] - cu.p0[0], ez = cu.p1[1] - cu.p0[1], el = Math.hypot(ex, ez) || 1e-9, near = q => { const t = ((q.x - cu.p0[0]) * ex + (q.z - cu.p0[1]) * ez) / (el * el), d = Math.abs((q.x - cu.p0[0]) * ez - (q.z - cu.p0[1]) * ex) / el; return d < 0.3 * m && t > -0.3 * m / el && t < 1 + 0.3 * m / el ? t : null; };
    const n = outer.length, on = outer.map(q => near(q) !== null); if (!on.some(v => v)) continue; let st = on.findIndex((v, i) => v && !on[(i + n - 1) % n]); if (st < 0) st = 0; let len = 0; while (len < n && on[(st + len) % n]) len++;
    const first = near(outer[st]), last = near(outer[(st + len - 1) % n]), fwd = last >= first, x = cu.x, pts = [];
    const cols = cu.a.e.cols || N91COL, nc = cols.length; for (let c = 0; c < nc; c++) { const f = cols[fwd ? c : nc - 1 - c]; pts.push({ x: x.x + x.nx * x.hw * f, z: x.z + x.nz * x.hw * f, cut: { a: cu.a, f }, xs: Math.abs(f) === 1 ? [cu.a, f] : null }); }
    const keep = []; for (let i = 0; i < n; i++) { const k = (st + len + i) % n; if (i < n - len) keep.push(outer[k]); } outer = keep.concat(pts); }
  C.out = outer; C.holes = rings.filter(R => R !== outer0 && Math.abs(area(R.map(p => [p.x, p.z]))) > 0.5 * m * m);
}
// (a polygon's outline crosses itself?)
function n91Simple(P) { const n = P.length; if (n < 3) return false;
  const X = (a, b, c, d) => { const o = (p, q, r) => (q.x - p.x) * (r.z - p.z) - (q.z - p.z) * (r.x - p.x); const d1 = o(a, b, c), d2 = o(a, b, d), d3 = o(c, d, a), d4 = o(c, d, b); return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0)) && Math.abs(d1) > 1e-9 && Math.abs(d2) > 1e-9; };
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (X(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) return false; } return true; }
function n91Hull(P) { const Q = P.slice().sort((a, b) => a.x - b.x || a.z - b.z), cr = (o, a, b) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x), lo = [], hi = [];
  for (const p of Q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (let i = Q.length - 1; i >= 0; i--) { const p = Q[i]; while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  lo.pop(); hi.pop(); return lo.concat(hi); }

// (an edge's surface height at s along it, lat across it (+ its left): the model's, its crown, eased to its junctions)
function n91EdgeY(M, e, s, lat, x, z) {
  const R = e.R, q = n91At(R, s), hw = n91Hw(R, s), crown = R.ow || hw < 2.2 * M.F.m || q.kd ? 0 : 0.015 * hw * Math.max(0, 1 - Math.abs(lat) / hw), nat = q.h + crown;
  // (near a junction: the road's own height and the junction's plane mixed - all plane at the cut, so it meets the area
  // with the plane's own slope there, no kink - the mix eased away over its way in)
  let w0 = 0, w1 = 0, p0 = 0, p1 = 0;
  if (e.ease) for (const end of [0, 1]) { const E = e.ease[end]; if (!E) continue; const d = end ? E.s0 - s : s - E.s0, w = E.Lt > 1e-3 ? 1 - smooth(0, E.Lt, d) : (d <= 1e-3 ? 1 : 0); if (w <= 0) continue; if (end) { w1 = w; p1 = E.C.y(x, z); } else { w0 = w; p0 = E.C.y(x, z); } }
  const ws = w0 + w1; if (ws > 1) { w0 /= ws; w1 /= ws; }
  return w0 * p0 + w1 * p1 + (1 - w0 - w1) * nat;
}

// ---- the surface's index: its triangles in 8 m cells (filled as the square's meshes are made - see n91Mesh) and the
// heights anywhere on it ----
function n91Index(M) { const m = M.F.m, CS = 6 * m, off = BUFU * M.F.u + 40 * m, NC = Math.ceil((M.F.W + 2 * off) / CS); M.net.ix = { CS, off, NC, g: new Map(), T: new FBuf(65536), K: new FBuf(8192, Uint8Array), E: new FBuf(16384) }; }
function n91AddTri(M, a, b, c, kind) { const I = M.net.ix, T = I.T, o = T.n / 9; T.grow(9); for (const p of [a, b, c]) { T.a[T.n++] = p[0]; T.a[T.n++] = p[1]; T.a[T.n++] = p[2]; } I.K.push(kind);
  const x0 = Math.min(a[0], b[0], c[0]), x1 = Math.max(a[0], b[0], c[0]), z0 = Math.min(a[2], b[2], c[2]), z1 = Math.max(a[2], b[2], c[2]);
  for (let i = Math.max(0, Math.floor((x0 + I.off) / I.CS)); i <= Math.min(I.NC - 1, Math.floor((x1 + I.off) / I.CS)); i++) for (let j = Math.max(0, Math.floor((z0 + I.off) / I.CS)); j <= Math.min(I.NC - 1, Math.floor((z1 + I.off) / I.CS)); j++) { const k = j * I.NC + i; let L = I.g.get(k); if (!L) I.g.set(k, L = []); L.push(o); } }
// (the road surface's height at (x, z): the highest of its triangles there no more than lim, or null; n91.k: its kind)
function n91Y(M, x, z, lim) { const I = M.net && M.net.ix; if (!I) return null; const a = Math.floor((x + I.off) / I.CS), b = Math.floor((z + I.off) / I.CS); if (a < 0 || b < 0 || a >= I.NC || b >= I.NC) return null; const L = I.g.get(b * I.NC + a); if (!L) return null;
  const T = I.T.a; let best = null; if (lim === undefined) lim = 1e9;
  for (const o of L) { const q = o * 9, ax = T[q], az = T[q + 2], bx = T[q + 3], bz = T[q + 5], cx = T[q + 6], cz = T[q + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;
    const w1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, w2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, w3 = 1 - w1 - w2; if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) continue;
    const h = w1 * T[q + 1] + w2 * T[q + 4] + w3 * T[q + 7]; if (h <= lim && (best === null || h > best)) { best = h; n91.k = I.K.a[o]; } }
  return best; }
const n91 = { k: 0 };

// ---- the surface itself: each edge's ribbon between its cut ends (five points across: its edges, its lanes' middles
// and its crown) and each junction's area, as triangles with their points' keys - shared where two pieces meet, so the
// meshes and the physics have one surface; kept in the square's model for the meshes, the land's grading and the
// heights anywhere on the road ----
const N91COL = [-1, -0.5, 0, 0.5, 1], N91COL3 = [-1, 0, 1];
function n91Surface(M) {
  const net = M.net, m = M.F.m, V = [], T = [], keyOf = new Map(); let nk = 0;
  const vert = (key, x, y, z, u, v) => { if (key != null) { const o = keyOf.get(key); if (o !== undefined) return o; } const i = V.length / 6; V.push(x, y, z, u, v, 0); if (key != null) keyOf.set(key, i); return i; };
  const tri = (a, b, c, kind, surf, ri) => { const ax = V[a * 6], az = V[a * 6 + 2], bx = V[b * 6], bz = V[b * 6 + 2], cx = V[c * 6], cz = V[c * 6 + 2]; if (Math.abs((bx - ax) * (cz - az) - (bz - az) * (cx - ax)) < 1e-6) return; if (faceUp(ax, az, bx, bz, cx, cz)) T.push(a, b, c, kind, surf, ri); else T.push(a, c, b, kind, surf, ri); };
  // (a cross-section's points: shared keys where it is a cut end or a joint - by their place across it)
  const fk = f => Math.round(f * 4);
  const xsKey = (e, end, f) => { const x = e.xs && e.xs[end]; if (!x) return null; if (x.joint) return 'j' + Math.round(x.x * 100) + ',' + Math.round(x.z * 100) + ':' + fk(x.sgn * (end ? -1 : 1) > 0 ? f : -f); return 'x' + e.i + ':' + end + ':' + fk(f); };
  for (const e of net.edges) { if (e.inner) continue; const R = e.R, s0 = e.sa + e.t[0], s1 = e.sb - e.t[1]; if (s1 - s0 < 0.02 * m) continue; const cols = e.cols || N91COL, nc = cols.length;
    // (its stations: its cut ends, the model's points between, none further apart than 4 m - then only those where it
    // turns, its width or its kind changes, its height leaves a straight line by 4 cm, or 24 m on)
    const S = [s0]; for (let k = 0; k < R.np; k++) if (R.s[k] > s0 + 0.05 * m && R.s[k] < s1 - 0.05 * m) S.push(R.s[k]); S.push(s1);
    const S2 = [S[0]]; for (let i = 1; i < S.length; i++) { const d = S[i] - S2[S2.length - 1], n = Math.ceil(d / (4 * m)); for (let q = 1; q <= n; q++) S2.push(S2[S2.length - 1] + d / n * 1); }
    const info = S2.map(s => { const q = n91At(R, s); return { s, q, hw: n91Hw(R, s), y: n91EdgeY(M, e, s, 0, q.x, q.z) }; });
    const keep = [0]; for (let i = 1; i < info.length - 1; i++) { const A = info[keep[keep.length - 1]], B = info[i + 1], C = info[i];
      let ok = B.s - A.s <= 24 * m && Math.abs(B.hw - A.hw) < 0.1 * m && A.q.kd === B.q.kd && Math.abs(A.q.dx * B.q.dz - A.q.dz * B.q.dx) < 0.05 && A.q.dx * B.q.dx + A.q.dz * B.q.dz > 0;
      if (ok) for (let j = keep[keep.length - 1] + 1; j <= i; j++) { const t = (info[j].s - A.s) / ((B.s - A.s) || 1); if (Math.abs(info[j].y - (A.y + (B.y - A.y) * t)) > 0.04) { ok = false; break; } }
      if (!ok) keep.push(i); void C; }
    keep.push(info.length - 1);
    const rows = [];
    for (let ii = 0; ii < keep.length; ii++) { const i = keep[ii], s = info[i].s, q = info[i].q, end = ii === 0 ? 0 : ii === keep.length - 1 ? 1 : -1; let nx, nz, hw, cx = q.x, cz = q.z;
      const X = end >= 0 && e.xs ? e.xs[end] : null;
      if (X) { nx = X.nx; nz = X.nz; hw = X.hw; cx = X.x; cz = X.z; if (end === 1 && !X.joint) { /* (a cut end's normal faces out of its junction: turned to the edge's own way) */ nx = -nx; nz = -nz; } else if (X.joint && X.sgn * (end ? -1 : 1) < 0) { nx = -nx; nz = -nz; } }
      else { const a = n91At(R, Math.max(R.s[0], s - 2 * m)), b = n91At(R, Math.min(R.s[R.np - 1], s + 2 * m)); let dx = b.x - a.x, dz = b.z - a.z; const l = Math.hypot(dx, dz) || 1; nx = -dz / l; nz = dx / l; hw = info[i].hw; }
      const row = []; for (let c = 0; c < nc; c++) { const f = cols[c], x = cx + nx * hw * f, z = cz + nz * hw * f; let y;
        if (X && X.joint) y = X.h + (R.ow || hw < 2.2 * m || q.kd ? 0 : 0.015 * hw * (1 - Math.abs(f)));
        else y = n91EdgeY(M, e, s, f * hw, x, z);
        const key = end >= 0 ? xsKey(e, end, f) : null; row.push(vert(key, x, y, z, (f + 1) / 2, s / (14 * m))); }
      rows.push({ row, kd: q.kd, s }); }
    for (let i = 0; i + 1 < rows.length; i++) { const A = rows[i].row, B = rows[i + 1].row, kd = R.kd[Math.min(n91At(R, (rows[i].s + rows[i + 1].s) / 2).k, R.np - 2)];
      for (let c = 0; c + 1 < nc; c++) { tri(A[c], B[c], B[c + 1], kd, R.surf, R.i); tri(A[c], B[c + 1], A[c + 1], kd, R.surf, R.i); } }
    e.rows = rows; }
  // (each junction's area: its outline - with every cut end's five points, the ribbons' own - and its islands, in triangles)
  for (const C of net.J) { const O = C.out; if (!O || O.length < 3) continue; const ring = [], ids = [], holes = [];
    let wa = C.arms[0]; for (const a of C.arms) if (a.hw > wa.hw) wa = a; const ux = wa ? wa.d[0] : 1, uz = wa ? wa.d[1] : 0, UV = (x, z) => [0.5 + ((x - C.x) * ux + (z - C.z) * uz) / (14 * m), 0.5 + ((z - C.z) * ux - (x - C.x) * uz) / (14 * m)]; // (its texture laid along its widest arm)
    const put = p => { let key = null; if (p.cut) { const a = p.cut.a, e = a.e, end = a.end, f = end ? -p.cut.f : p.cut.f; key = xsKey(e, end, f); } const uv = UV(p.x, p.z); ids.push(vert(key, p.x, C.y(p.x, p.z), p.z, uv[0], uv[1])); ring.push(p.x, p.z); };
    for (const p of O) put(p); for (const H of C.holes || []) { holes.push(ring.length / 2); for (const p of H) put(p); }
    let tris; try { tris = earcut(ring, holes.length ? holes : null); } catch (er) { tris = []; }
    for (let q = 0; q + 2 < tris.length; q += 3) tri(ids[tris[q]], ids[tris[q + 1]], ids[tris[q + 2]], 3, 0, 4095);
    C.ids = ids.slice(0, O.length); }
  // (normals: each point's from the triangles round it)
  const nv = V.length / 6, NX = new Float32Array(nv * 3);
  for (let q = 0; q < T.length; q += 6) { const a = T[q], b = T[q + 1], c = T[q + 2], ax = V[a * 6], ay = V[a * 6 + 1], az = V[a * 6 + 2], ex = V[b * 6] - ax, ey = V[b * 6 + 1] - ay, ez = V[b * 6 + 2] - az, fx = V[c * 6] - ax, fy = V[c * 6 + 1] - ay, fz = V[c * 6 + 2] - az;
    let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx; if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; } for (const v of [a, b, c]) { NX[v * 3] += nx; NX[v * 3 + 1] += ny; NX[v * 3 + 2] += nz; } }
  for (let v = 0; v < nv; v++) { const l = Math.hypot(NX[v * 3], NX[v * 3 + 1], NX[v * 3 + 2]) || 1; NX[v * 3] /= l; NX[v * 3 + 1] /= l; NX[v * 3 + 2] /= l; }
  net.V = Float64Array.from(V); net.N = NX; net.T = Int32Array.from(T);
  for (let q = 0; q < T.length; q += 6) { const P = [T[q], T[q + 1], T[q + 2]].map(v => [V[v * 6], V[v * 6 + 1], V[v * 6 + 2]]); n91AddTri(M, P[0], P[1], P[2], T[q + 3]); }
  // (the surface's outer edges at grade, for the land's grading: each ribbon's sides, each area's kerbs)
  const ix = net.ix, E = ix.E, eg = new Map(), addE = (a, b) => { const o = E.n / 6; E.grow(6); for (const p of [a, b]) { E.a[E.n++] = p[0]; E.a[E.n++] = p[1]; E.a[E.n++] = p[2]; } const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), z0 = Math.min(a[2], b[2]), z1 = Math.max(a[2], b[2]);
    for (let i = Math.max(0, Math.floor((x0 + ix.off) / ix.CS)); i <= Math.min(ix.NC - 1, Math.floor((x1 + ix.off) / ix.CS)); i++) for (let j = Math.max(0, Math.floor((z0 + ix.off) / ix.CS)); j <= Math.min(ix.NC - 1, Math.floor((z1 + ix.off) / ix.CS)); j++) { const k = j * ix.NC + i; let L = eg.get(k); if (!L) eg.set(k, L = []); L.push(o); } };
  const P3 = v => [V[v * 6], V[v * 6 + 1], V[v * 6 + 2]];
  for (const e of net.edges) { if (!e.rows) continue; const lc = e.rows[0].row.length - 1; for (let i = 0; i + 1 < e.rows.length; i++) { if (e.rows[i].kd || e.rows[i + 1].kd) continue; for (const c of [0, lc]) addE(P3(e.rows[i].row[c]), P3(e.rows[i + 1].row[c])); } }
  for (const C of net.J) { if (!C.ids) continue; for (let i = 0; i < C.ids.length; i++) addE(P3(C.ids[i]), P3(C.ids[(i + 1) % C.ids.length])); }
  ix.eg = eg;
}
// (the nearest outer edge of the surface at grade within lim of (x, z): its distance and its height there; or null)
function n91Edge(M, x, z, lim) { const ix = M.net && M.net.ix; if (!ix || !ix.eg) return null; const E = ix.E.a, r = Math.ceil(lim / ix.CS), a0 = Math.floor((x + ix.off) / ix.CS), b0 = Math.floor((z + ix.off) / ix.CS); let best = null, bd = lim, seen = null;
  for (let a = a0 - r; a <= a0 + r; a++) for (let b = b0 - r; b <= b0 + r; b++) { if (a < 0 || b < 0 || a >= ix.NC || b >= ix.NC) continue; const L = ix.eg.get(b * ix.NC + a); if (!L) continue;
    for (const o of L) { const q = o * 6, ax = E[q], az = E[q + 2], bx = E[q + 3], bz = E[q + 5], ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-12, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), d = Math.hypot(ax + ex * t - x, az + ez * t - z);
      if (d < bd) { bd = d; best = { d, y: E[q + 1] + (E[q + 4] - E[q + 1]) * t }; } } } void seen; return best; }

// ---- round 90's junction parts on the new areas: each road's stretches inside a junction's area (R.n91cut); each of
// round 90's arms cut back to where its road's ribbon begins, so its lines, crossing and stop line start there; its old
// corners left out (the area has its own) ----
function n91Arms(M) {
  const net = M.net, m = M.F.m;
  for (const R of M.roads) R.n91cut = [];
  for (const e of net.edges) { const R = e.R, c = R.n91cut; if (e.inner) { c.push([e.sa - 0.01 * m, e.sb + 0.01 * m]); continue; } if (e.J[0]) c.push([e.sa - 0.01 * m, e.sa + e.t[0]]); if (e.J[1]) c.push([e.sb - e.t[1], e.sb + 0.01 * m]); }
  for (const R of M.roads) { const c = R.n91cut.sort((a, b) => a[0] - b[0]), o = []; for (const q of c) { if (o.length && q[0] <= o[o.length - 1][1] + 0.05 * m) o[o.length - 1][1] = Math.max(o[o.length - 1][1], q[1]); else o.push([q[0], q[1]]); } R.n91cut = o; }
  for (const J of M.jun) { J.corners = []; for (const a of J.arms || []) { const R = a.R; let d = 0; for (const [p, q] of R.n91cut || []) if (a.s >= p - 0.6 * m && a.s <= q + 0.6 * m) { d = a.dir > 0 ? q - a.s : a.s - p; break; }
      a.cutP = a.cutN = a.cl = Math.max(0, d); } }
}
// (a road's lines at s: left out inside a junction's area)
function n91Cut(R, s) { const c = R.n91cut; if (!c) return null; for (const [p, q] of c) if (s >= p && s <= q) return true; return false; }

// ---- the sidewalks: each side of an edge that has one, its curb along the ribbon's very edge from cut to cut, then
// round each corner of its junctions along the area's own kerb - the curb's arc - to the next arm's; the curb (0.15 m, its
// face battered 2 cm, a 0.15 m top), the slab rising 1.5 % away from the road, its back falling to the land 1 in 2; let
// down to the road at the crossings; and for the physics a ramp up the curb from 0.3 m inside the road's edge ----
function n91Walks(M, st, physTri, inSq) {
  const net = M.net, m = M.F.m, V = net.V; if (!V) return;
  const P3 = v => [V[v * 6], V[v * 6 + 1], V[v * 6 + 2]];
  const sideW = (R, s, col) => { const f = col > 0 ? 1 : -1; return R.p90 && R.p90.sw ? r90SwW(R, s, f) : 0; };
  // (a run of kerb points [x, y, z] with the way out from the road at each, a width at each, and where the curb is let down)
  const lay = (K0, ri, seed) => { if (K0.length < 2) return; let any = false;
    // (fewer rows where it runs straight and even: one kept where it turns, its width or its curb changes, its kerb's
    // height leaves a straight line by 2 cm, or 25 m on)
    const K = [K0[0]]; for (let i = 1; i < K0.length - 1; i++) { const A = K[K.length - 1], B = K0[i + 1], C = K0[i], dA = Math.hypot(B.p[0] - A.p[0], B.p[2] - A.p[2]) || 1e-9;
      let ok = dA <= 25 * m && Math.abs(B.w - A.w) < 0.1 * m && A.low === C.low && C.low === B.low && Math.abs(A.o[0] * B.o[1] - A.o[1] * B.o[0]) < 0.03;
      if (ok) for (let j = K0.indexOf(A) + 1; j <= i; j++) { const Q = K0[j], t = Math.hypot(Q.p[0] - A.p[0], Q.p[2] - A.p[2]) / dA; if (Math.abs(Q.p[1] - (A.p[1] + (B.p[1] - A.p[1]) * t)) > 0.02 || Math.abs((Q.p[0] - A.p[0]) * (B.p[2] - A.p[2]) - (Q.p[2] - A.p[2]) * (B.p[0] - A.p[0])) / dA > 0.05 * m) { ok = false; break; } }
      if (!ok) K.push(C); }
    K.push(K0[K0.length - 1]); for (const k of K) if (inSq(k.p[0], k.p[2], 6 * m)) { any = true; break; } if (!any) return;
    const mb = st.at(K[0].p[0], K[0].p[2]), sh = 0.92 + 0.12 * hashU(seed, 7, 92), col = [168 * sh | 0, 165 * sh | 0, 158 * sh | 0];
    const rows = K.map(k => { const [x, y, z] = k.p, ox = k.o[0], oz = k.o[1], w = Math.max(0.9 * m, k.w), hc = k.low ? 0.02 : 0.15, back = 2 * (hc + 0.015 * w / m + 0.05) * m, L = [-0.01 * m, 0.02 * m, 0.17 * m, w, w + back], Y = [y - 0.012, y + hc, y + hc, y + hc + 0.015 * (w / m - 0.17), y - 0.06];
      return { p: L.map((l, i) => [x + ox * l, Y[i], z + oz * l]), ramp: [x - ox * 0.3 * m, y, z - oz * 0.3 * m], o: k.o }; });
    const vs = rows.map((A, i) => { const p = A.p, u = i * 0.5, fn = [-A.o[0], 0, -A.o[1]], bn = [A.o[0] * 0.45, 0.9, A.o[1] * 0.45];
      return [mb.v(p[0][0], p[0][1], p[0][2], fn[0], 0, fn[2], u, 0, R90CURB), mb.v(p[1][0], p[1][1], p[1][2], fn[0], 0, fn[2], u, 0.06, R90CURB), mb.v(p[1][0], p[1][1], p[1][2], 0, 1, 0, u, 0.1, R90CURB), mb.v(p[2][0], p[2][1], p[2][2], 0, 1, 0, u, 0.16, col), mb.v(p[3][0], p[3][1], p[3][2], 0, 1, 0, u, 1.1, col), mb.v(p[3][0], p[3][1], p[3][2], bn[0], bn[1], bn[2], u, 1.1, R90BACK), mb.v(p[4][0], p[4][1], p[4][2], bn[0], bn[1], bn[2], u, 1.3, R90BACK)]; });
    for (let i = 0; i + 1 < rows.length; i++) { const A = rows[i], B = rows[i + 1], I = vs[i], J = vs[i + 1], up = faceUp(A.p[1][0], A.p[1][2], A.p[3][0], A.p[3][2], B.p[3][0], B.p[3][2]);
      for (const [a, b] of [[0, 1], [2, 3], [3, 4], [5, 6]]) { if (up) { mb.t(I[a], I[b], J[b]); mb.t(I[a], J[b], J[a]); } else { mb.t(I[a], J[b], I[b]); mb.t(I[a], J[a], J[b]); } }
      for (const [a, b] of [[-1, 1], [1, 2], [2, 3]]) { const a0 = a < 0 ? A.ramp : A.p[a], a1 = A.p[b], b0 = a < 0 ? B.ramp : B.p[a], b1 = B.p[b]; if (!inSq((a0[0] + b1[0]) / 2, (a0[2] + b1[2]) / 2, 0)) continue; if (up) { physTri(a0, a1, b1, 0, 0, ri); physTri(a0, b1, b0, 0, 0, ri); } else { physTri(a0, b1, a1, 0, 0, ri); physTri(a0, b0, b1, 0, 0, ri); } } }
    return { rows, vs, mb }; };
  const close = (L, i, sg) => { if (!L) return; const A = L.rows[i], p = A.p, mb = L.mb, base = [p[3][0], p[0][1], p[3][2]], d = i === 0 ? 1 : -1; void d; const nn = [A.o[1] * sg, 0, -A.o[0] * sg], I = [p[0], p[1], p[2], p[3], base].map(q => mb.v(q[0], q[1], q[2], nn[0], nn[1], nn[2], 0, 0, R90CURB)); mb.t(I[0], I[1], I[2]); mb.t(I[0], I[2], I[3]); mb.t(I[0], I[3], I[4]); };
  // (the edges' sides)
  const sideOn = new Map(); // (an edge's side with a sidewalk at a cut end: for the corners)
  for (const e of net.edges) { if (!e.rows || e.rows.length < 2) continue; const R = e.R; if (R.kd.some(k => k !== 0) || !R.p90 || !R.p90.sw) continue; const zs = R.p90.zs || [];
    const lastC = e.rows[0].row.length - 1; for (const col of [0, lastC]) { const o = col === lastC ? 1 : -1; let K = [];
      const flush = (closeEnds) => { if (K.length >= 2) { const L = lay(K, R.i, e.i * 2 + col); if (L) { if (closeEnds[0]) close(L, 0, -1); if (closeEnds[1]) close(L, L.rows.length - 1, 1); } } K = []; };
      for (let i = 0; i < e.rows.length; i++) { const r = e.rows[i], s = r.s, w = sideW(R, s, col); if (w < 0.9 * m) { flush([true, true]); continue; }
        const a = P3(r.row[col]), c = P3(r.row[2]); let ox = a[0] - c[0], oz = a[2] - c[2]; const ol = Math.hypot(ox, oz) || 1; ox /= ol; oz /= ol;
        let low = false; for (const [z0, z1] of zs) if (s >= z0 - 0.3 * m && s <= z1 + 0.3 * m) { low = true; break; }
        K.push({ p: a, o: [ox, oz], w, low }); }
      const firstOn = K.length && e.rows[0] && K[0].p[0] === P3(e.rows[0].row[col])[0], lastOn = K.length && K[K.length - 1].p[0] === P3(e.rows[e.rows.length - 1].row[col])[0];
      if (firstOn && e.J[0]) sideOn.set(e.i + ':0:' + col, sideW(R, e.rows[0].s, col)); if (lastOn && e.J[1]) sideOn.set(e.i + ':1:' + col, sideW(R, e.rows[e.rows.length - 1].s, col));
      flush([!(firstOn && e.J[0]), !(lastOn && e.J[1])]); void o; } }
  // (round each junction's corners: where both arms beside it have a sidewalk on that side)
  for (const C of net.J) { const O = C.out; if (!O || !C.arms.length) continue;
    for (let i = 0; i < C.arms.length; i++) { const a = C.arms[i], b = C.arms[(i + 1) % C.arms.length], cn = a.cn[1]; if (!cn || cn.straight || C.arms.length < 2) continue;
      // (arm a's left side at its cut, then the outline's kerb points to arm b's right side at its cut)
      const la = (a.e.cols || N91COL).length - 1, lb = (b.e.cols || N91COL).length - 1, colA = a.end ? 0 : la, colB = b.end ? lb : 0, wa = sideOn.get(a.e.i + ':' + a.end + ':' + colA), wb = sideOn.get(b.e.i + ':' + b.end + ':' + colB); if (!wa || !wb) continue;
      let ia = -1, ib = -1; for (let q = 0; q < O.length; q++) { if (O[q].xs && O[q].xs[0] === a && O[q].xs[1] > 0) ia = q; if (O[q].xs && O[q].xs[0] === b && O[q].xs[1] < 0) ib = q; } if (ia < 0 || ib < 0) continue;
      // (the short way round from one to the other: the way that meets no other arm's cut)
      let path = null; for (const st of [1, -1]) { const P = []; let ok = true; for (let q = ia; ; q = (q + st + O.length) % O.length) { const p = O[q]; if (q !== ia && q !== ib && p.cut && p.cut.a !== a && p.cut.a !== b) { ok = false; break; } P.push([p.x, C.y(p.x, p.z), p.z]); if (q === ib || P.length > O.length) break; } if (ok && P.length <= O.length) { path = P; break; } }
      if (!path) continue;
      if (path.length < 2) continue; const w = Math.min(wa, wb), K = [];
      for (let q = 0; q < path.length; q++) { const p = path[q], A = path[Math.max(0, q - 1)], B = path[Math.min(path.length - 1, q + 1)]; let tx = B[0] - A[0], tz = B[2] - A[2]; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
        let ox = tz, oz = -tx; if ((p[0] - C.x) * ox + (p[2] - C.z) * oz < 0) { ox = -ox; oz = -oz; } K.push({ p, o: [ox, oz], w, low: false }); }
      lay(K, a.e.R.i, 9000 + C.i * 8 + i); } }
}

// ---- the surface into a square's meshes and physics (keepTri: drawn and driven on, shared corners kept), the land
// graded to it, its heights along each road for the page ----
function n91Emit(M, keepTri) { const N = M.net, V = N.V, NN = N.N, T = N.T, P = v => [V[v * 6], V[v * 6 + 1], V[v * 6 + 2], NN[v * 3], NN[v * 3 + 1], NN[v * 3 + 2], V[v * 6 + 3], V[v * 6 + 4]];
  for (let q = 0; q < T.length; q += 6) keepTri(P(T[q]), P(T[q + 1]), P(T[q + 2]), T[q + 3], T[q + 4], T[q + 5], 9e12 + T[q], 9e12 + T[q + 1], 9e12 + T[q + 2]); }
// (the surface at grade - a road's at grade or a junction's - at (x, z): the highest there, or null)
function n91GradeY(M, x, z) { const I = M.net && M.net.ix; if (!I) return null; const a = Math.floor((x + I.off) / I.CS), b = Math.floor((z + I.off) / I.CS); if (a < 0 || b < 0 || a >= I.NC || b >= I.NC) return null; const L = I.g.get(b * I.NC + a); if (!L) return null;
  const T = I.T.a, K = I.K.a; let best = null;
  for (const o of L) { const k = K[o]; if (k === 1 || k === 2) continue; const q = o * 9, ax = T[q], az = T[q + 2], bx = T[q + 3], bz = T[q + 5], cx = T[q + 6], cz = T[q + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;
    const w1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, w2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, w3 = 1 - w1 - w2; if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) continue;
    const h = w1 * T[q + 1] + w2 * T[q + 4] + w3 * T[q + 7]; if (best === null || h > best) best = h; }
  return best; }
// (a land node's heights graded to the surface: under it 6 cm below it, flat to its height a little beyond its edge, then
// never further from it than 1 in 2 - the nearest edge having its way)
function n91Grade(M, H, N1, ox, oz, gl, flat) { const m = M.F.m, reach = 30 * m, k = 0.5;
  // (beyond the lidar, the land as the ground the square's model makes of it: its towns' buildings taken out - n91Dtm)
  for (let j = 0; j < N1; j++) for (let i = 0; i < N1; i++) { const lx = ox + (i - 1) * gl, lz = oz + (j - 1) * gl; let h = M.dsm ? M.Raw(lx, lz) : H[j * N1 + i];
    const y = n91GradeY(M, lx, lz); if (y !== null) h = y - 0.06;
    else { const E = n91Edge(M, lx, lz, reach); if (E) { if (E.d <= flat) h = E.y - 0.03; else { const dev = (E.d - flat) / m * k; h = clamp(h, E.y - dev, E.y + dev); } }
      // (a bridge's deck close over the land: the land kept under it)
      const yb = n91Y(M, lx, lz, h + 1.2); if (yb !== null && n91.k === 1 && yb < h + 0.35) h = yb - 0.35; }
    H[j * N1 + i] = h; } }
// (a road's heights at its points as the surface has them - eased to its junctions - for the page)
function n91H(M, R) { const o = new Float32Array(R.np); for (let k = 0; k < R.np; k++) { const y = n91Y(M, R.x[k], R.z[k], R.h[k] + 1.5); o[k] = y !== null && y > R.h[k] - 2 ? y : R.h[k]; } return o; }

// ---- the roads' heights at grade as roads are built: the land's model under each (its own value at the road's middle,
// spikes taken out - the middle of five points - then smoothed over 6 to 10 m by its class), then no steeper anywhere than
// its class is built (a motorway 5 %, a trunk 6, a primary 8, a secondary 10, a tertiary 12, the rest 16 - each by both
// bounds at once, over the whole network at grade: the lowest of every point's height plus the climb allowed from it, the
// highest of every point's less the fall allowed, and their mean - so where roads meet they agree). Before, a road
// followed the land's model - which outside the lidar's countries carries the buildings beside it - up and down by tens
// of percent: a step at every house, a cliff at a tunnel's mouth ----
const N91G = { motorway: 0.05, trunk: 0.06, primary: 0.08, secondary: 0.1, tertiary: 0.12 };
function n91Profile(M) {
  const roads = M.roads, m = M.F.m, nodes = [], idx = new Map();
  const gOf = R => N91G[R.cls.replace('_link', '')] || (R.link ? 0.08 : 0.16);
  for (const R of roads) { const n = R.np; if (n < 2) continue; const raw = new Float64Array(n);
    for (let k = 0; k < n; k++) raw[k] = M.Raw(R.x[k], R.z[k]);
    const med = new Float64Array(n); for (let k = 0; k < n; k++) { const w = []; for (let j = Math.max(0, k - 2); j <= Math.min(n - 1, k + 2); j++) w.push(raw[j]); w.sort((a, b) => a - b); med[k] = w[w.length >> 1]; }
    const sg = (R.rank <= 3 ? 10 : 6) * m, out = new Float64Array(n);
    for (let k = 0; k < n; k++) { let s = 0, ws = 0; for (let j = k; j >= 0 && R.s[k] - R.s[j] < 2.5 * sg; j--) { const w = Math.exp(-((R.s[k] - R.s[j]) ** 2) / (2 * sg * sg)); s += w * med[j]; ws += w; } for (let j = k + 1; j < n && R.s[j] - R.s[k] < 2.5 * sg; j++) { const w = Math.exp(-((R.s[j] - R.s[k]) ** 2) / (2 * sg * sg)); s += w * med[j]; ws += w; } out[k] = s / ws; }
    R.h0 = out; }
  // (the network's points at grade: each road's own, joined where their roads meet at a connector)
  const nid = (ri, k) => { const key = ri * 65536 + k; let v = idx.get(key); if (v === undefined) { v = nodes.length; idx.set(key, v); nodes.push({ ri, k, adj: [] }); } return v; };
  for (const R of roads) { if (R.np < 2 || !R.h0) continue; const g = gOf(R); for (let k = 0; k + 1 < R.np; k++) { if (R.kd[k]) continue; const a = nid(R.i, k), b = nid(R.i, k + 1), d = (R.s[k + 1] - R.s[k]) / m * g; nodes[a].adj.push([b, d]); nodes[b].adj.push([a, d]); } }
  for (const [cid, C] of M.cons) { if (C.n < 2) continue; const vs = []; for (const [ri, s] of C.at) { const R = roads[ri]; if (!R || !R.h0) continue; const k = nearIdx(R, s), v = idx.get(ri * 65536 + k); if (v !== undefined) vs.push(v); } for (let i = 1; i < vs.length; i++) { nodes[vs[0]].adj.push([vs[i], 0]); nodes[vs[i]].adj.push([vs[0], 0]); } void cid; }
  const N = nodes.length; if (!N) return; const val = new Float64Array(N); for (let v = 0; v < N; v++) val[v] = roads[nodes[v].ri].h0[nodes[v].k];
  const env = sgn => { const D = new Float64Array(N), H = []; for (let v = 0; v < N; v++) { D[v] = sgn * val[v]; heapPush(H, D[v], v); } while (H.length) { const [d, v] = heapPop(H); if (d > D[v]) continue; for (const [w, len] of nodes[v].adj) { const nd = d + len; if (nd < D[w]) { D[w] = nd; heapPush(H, nd, w); } } } return D; };
  const U = env(1), L = env(-1);
  for (let v = 0; v < N; v++) { const q = nodes[v], R = roads[q.ri]; R.h[q.k] = (U[v] - L[v]) / 2; }
  // (the points of a bridge or tunnel are the structures' own: see structHeights; their ends take these heights)
}

// ---- a "tunnel" under nothing but houses - a lane through a building's arch, a covered street - is a road at grade with
// the building over it, not a tube dug 7.5 m into the land: a run of tunnel shorter than 90 m whose land's model rises
// less than 4 m over the line between its ends ----
function n91Covered(M) { const m = M.F.m;
  for (const R of M.roads) { const n = R.np; let k = 0;
    while (k + 1 < n) { if (R.kd[k] !== 2) { k++; continue; } let j = k; while (j + 1 < n && R.kd[j] === 2) j++; // (the run: stretches k .. j-1)
      const L = (R.s[j] - R.s[k]) / m, h0 = M.Raw(R.x[k], R.z[k]), h1 = M.Raw(R.x[j], R.z[j]); let cover = -1e9;
      for (let q = k; q <= j; q++) { const t = (R.s[q] - R.s[k]) / Math.max(1e-6, R.s[j] - R.s[k]), line = h0 + (h1 - h0) * t; cover = Math.max(cover, M.Raw(R.x[q], R.z[q]) - line); }
      if (L < 90 && cover < 4) for (let q = k; q < j; q++) R.kd[q] = 0;
      k = j; } } }
// (the buildings' and the props' walls, but no piece of them standing on the road: a house drawn across a street's
// edge, or over a lane through it, keeps its walls out of the way - each wall walked half a metre at a time)
function n91WallF(M, wall) { const m = M.F.m; return (ax, az, bx, bz, y0, y1, kind) => { const L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.ceil(L / (0.5 * m))); let run = -1;
  for (let i = 0; i <= n; i++) { const t = i / n, on = i < n && n91GradeY(M, ax + (bx - ax) * (t + 0.5 / n), az + (bz - az) * (t + 0.5 / n)) !== null;
    if (!on && run < 0) run = i; if ((on || i === n) && run >= 0) { const t0 = run / n, t1 = i / n; if (t1 - t0 > 1e-3) wall(ax + (bx - ax) * t0, az + (bz - az) * t0, ax + (bx - ax) * t1, az + (bz - az) * t1, y0, y1, kind); run = -1; } } }; }

// ---- fewer draw calls: the lines white and yellow in one mesh, by their points' colours (the page's paint material takes
// them), each chunk's together ----
function n91Paint(A, B) { const by = new Map(); for (const [L, col] of [[A, [230, 230, 224]], [B, [220, 174, 60]]]) for (const o of L || []) { let g = by.get(o.ci); if (!g) by.set(o.ci, g = []); g.push([o, col]); }
  const out = []; for (const [ci, G] of by) { let nv = 0, ni = 0; for (const [o] of G) { nv += o.pos.length / 3; ni += o.idx.length; }
    const pos = new Float32Array(nv * 3), nrm = new Int8Array(nv * 3), col = new Uint8Array(nv * 3), idx = nv < 65536 ? new Uint16Array(ni) : new Uint32Array(ni); let v = 0, i = 0;
    for (const [o, c] of G) { const n = o.pos.length / 3; pos.set(o.pos, v * 3); nrm.set(o.nrm, v * 3); for (let k = 0; k < n; k++) { col[(v + k) * 3] = c[0]; col[(v + k) * 3 + 1] = c[1]; col[(v + k) * 3 + 2] = c[2]; } for (let k = 0; k < o.idx.length; k++) idx[i + k] = o.idx[k] + v; v += n; i += o.idx.length; }
    out.push({ pos, nrm, col, idx, ci }); }
  return out.length ? out : null; }

// ---- the land's model as the ground under its towns: a surface model (outside the lidar's countries, Copernicus's -
// its buildings and trees in it) opened - each point the lowest within R, then the highest of those within R - which
// keeps every slope and any rise wider than 2R, and takes away what's narrower: the buildings, down to the streets and
// yards between them ----
function n91MinMax(a, N, r, mx) { // (a square window's min or max, rows then columns - van Herk and Gil-Werman's: three
  // comparisons a point whatever the window)
  const w = 2 * r + 1, L = Math.ceil((N + 2 * r) / w) * w, P = new Float32Array(L), G = new Float32Array(L), H = new Float32Array(L), t = new Float32Array(N * N), o = new Float32Array(N * N), FILL = mx ? -1e30 : 1e30;
  const run = (get, put) => { P.fill(FILL); for (let i = 0; i < N; i++) P[i + r] = get(i);
    for (let b0 = 0; b0 < L; b0 += w) { G[b0] = P[b0]; for (let i = b0 + 1; i < b0 + w; i++) G[i] = mx ? Math.max(G[i - 1], P[i]) : Math.min(G[i - 1], P[i]); H[b0 + w - 1] = P[b0 + w - 1]; for (let i = b0 + w - 2; i >= b0; i--) H[i] = mx ? Math.max(H[i + 1], P[i]) : Math.min(H[i + 1], P[i]); }
    for (let i = 0; i < N; i++) { const lo = i, hi = i + 2 * r; put(i, mx ? Math.max(H[lo], G[hi]) : Math.min(H[lo], G[hi])); } };
  for (let j = 0; j < N; j++) { const b = j * N; run(i => a[b + i], (i, v) => { t[b + i] = v; }); }
  for (let i = 0; i < N; i++) run(j => t[j * N + i], (j, v) => { o[j * N + i] = v; });
  return o; }
function n91Open(a, N, r) { return n91MinMax(n91MinMax(a, N, r, false), N, r, true); }
function n91Gauss(a, N, sp) { const K = Math.ceil(sp * 2.5), w = []; let ws = 0; for (let k = -K; k <= K; k++) { const v = Math.exp(-k * k / (2 * sp * sp)); w.push(v); ws += v; } for (let k = 0; k < w.length; k++) w[k] /= ws;
  const t = new Float32Array(N * N), o = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let k = -K; k <= K; k++) s += a[j * N + Math.min(N - 1, Math.max(0, i + k))] * w[k + K]; t[j * N + i] = s; }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let k = -K; k <= K; k++) s += t[Math.min(N - 1, Math.max(0, j + k)) * N + i] * w[k + K]; o[j * N + i] = s; }
  return o; }
// (the land's model of a square beyond the lidar - Copernicus's surface model, the buildings in it - as the ground in its
// towns: opened over 60 m, so a block's buildings come down to its streets and yards, and that taken where buildings
// stand thick - each point by the share of the land its own and its neighbours' squares' footprints cover within 80 m:
// none at 6 % or less, all from 22 %. Where nothing is built - fields, forests, mountains, whose ridges an opening would
// cut - the model as it is. Worked on a margin wide enough that two squares find the same ground where they meet)
async function n91Dtm(raw, N, Mg, g, MX0, MY0, tx, ty) {
  // (all worked on cells of 2 px - some 5 to 10 m, finer than the model's own 30 m - then laid on the square's grid)
  // (the neighbours' footprints asked for first, to come while the heights are worked)
  const tilesP = Promise.all([-1, 0, 1].flatMap(dy => [-1, 0, 1].map(dx => bldTile(tx + dx, ty + dy).then(T => [dx, dy, T]).catch(() => [dx, dy, null]))));
  const S = tsz(ZD), lat = latOfMY(MY0 - S / 2), gm = g * Math.cos(lat * D2R), c = 2, r = Math.max(2, Math.round(60 / (gm * c))), E = Mg + c * (2 * r + 2), NE = Math.ceil((512 + 2 * E) / c) + 1;
  await demEnsure(ZD, MX0 - E * g, MY0 - S - E * g, MX0 + S + E * g, MY0 + E * g);
  const ext = new Float32Array(NE * NE); for (let j = 0; j < NE; j++) for (let i = 0; i < NE; i++) ext[j * NE + i] = demAt(ZD, MX0 + (i * c - E) * g, MY0 - (j * c - E) * g);
  const op = n91Open(ext, NE, r);
  // (the footprints, on the same cells: this square's and its eight neighbours')
  const cov = new Uint8Array(NE * NE), xs = [];
  const tiles = await tilesP;
  for (const [dx, dy, T] of tiles) { const Bl = T && T.building; if (!Bl) continue; const X0 = -HALF + (tx + dx) * S, Y0 = HALF - (ty + dy) * S, f = S / E14;
    for (const Fe of Bl.feats) for (const poly of polys(Fe)) { const rg = poly[0], n = rg.length / 2; let y0 = 1e9, y1 = -1e9; const P = new Float32Array(rg.length);
      for (let q = 0; q < n; q++) { P[q * 2] = (((X0 + rg[q * 2] * f) - MX0) / g + E) / c; P[q * 2 + 1] = ((MY0 - (Y0 - rg[q * 2 + 1] * f)) / g + E) / c; y0 = Math.min(y0, P[q * 2 + 1]); y1 = Math.max(y1, P[q * 2 + 1]); }
      if (y1 < 0 || y0 > NE) continue;
      for (let cy = Math.max(0, Math.floor(y0)); cy <= Math.min(NE - 1, Math.ceil(y1)); cy++) { xs.length = 0;
        for (let a = 0, b = n - 1; a < n; b = a++) { const ya = P[a * 2 + 1], yb = P[b * 2 + 1]; if ((ya > cy) !== (yb > cy)) xs.push(P[a * 2] + (cy - ya) / (yb - ya) * (P[b * 2] - P[a * 2])); }
        xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let cx = Math.max(0, Math.ceil(xs[k])); cx <= Math.min(NE - 1, Math.floor(xs[k + 1])); cx++) cov[cy * NE + cx] = 1; } } }
  // (each cell's share covered within 80 m - a summed-area table - and so how much of its opening it takes)
  const rc = Math.max(1, Math.round(80 / (gm * c))), SA = new Float64Array((NE + 1) * (NE + 1)), dw = new Float32Array(NE * NE);
  for (let j = 0; j < NE; j++) { let s = 0; for (let i = 0; i < NE; i++) { s += cov[j * NE + i]; SA[(j + 1) * (NE + 1) + i + 1] = SA[j * (NE + 1) + i + 1] + s; } }
  for (let j = 0; j < NE; j++) for (let i = 0; i < NE; i++) { const d = ext[j * NE + i] - op[j * NE + i]; if (!(d > 0.05)) continue;
    const a0 = Math.max(0, i - rc), a1 = Math.min(NE, i + rc + 1), b0 = Math.max(0, j - rc), b1 = Math.min(NE, j + rc + 1), sh = (SA[b1 * (NE + 1) + a1] - SA[b0 * (NE + 1) + a1] - SA[b1 * (NE + 1) + a0] + SA[b0 * (NE + 1) + a0]) / ((a1 - a0) * (b1 - b0));
    const t = clamp((sh - 0.06) / 0.16, 0, 1); dw[j * NE + i] = t * t * (3 - 2 * t) * d; }
  let nw = 0, dmax = 0;
  for (let j = 0; j < N; j++) { const fj = (j - Mg + E) / c, j0 = Math.min(NE - 2, Math.floor(fj)), v = fj - j0;
    for (let i = 0; i < N; i++) { const fi = (i - Mg + E) / c, i0 = Math.min(NE - 2, Math.floor(fi)), u = fi - i0, o = j0 * NE + i0;
      const d = (dw[o] * (1 - u) + dw[o + 1] * u) * (1 - v) + (dw[o + NE] * (1 - u) + dw[o + NE + 1] * u) * v; if (d > 0.01) { raw[j * N + i] -= d; nw++; if (d > dmax) dmax = d; } } }
  return { r, nw, dmax };
}
