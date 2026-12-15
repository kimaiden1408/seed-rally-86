// ---- a connector kept to the piece of road it is on ----
// (a segment the square's margin cuts into pieces - out of the margin and back - is one road per piece; round 92 found,
// for segments whose bridges or levels hold over part of them only, their connectors on the far side of the margin to
// place those parts (n92Place), and those were also tied to the piece's ends where their places along it fell off its
// ends: at the Col de Turini the pass's junction was tied to the start of a piece of road a kilometre off, 150 m
// lower, and the climb allowed from that point held the pass's roads 75 m under the land - a pit 45 m across at the
// square's edge, the car driving into it. Now a connector is tied to a piece only where the piece passes within 1.5 of it)
function n102Far(X, Z, S, n, s, C) { const L = S[n - 1], q = clamp(s, 0, L); let k = 0; while (k + 2 < n && S[k + 1] < q) k++; const d = S[k + 1] - S[k] || 1e-9, t = clamp((q - S[k]) / d, 0, 1), x = X[k] + (X[k + 1] - X[k]) * t, z = Z[k] + (Z[k + 1] - Z[k]) * t;
  return Math.hypot(x - C.x, z - C.z) > 1.5; }
// ---- the street's meshes faced as their normals face ----
// (the sidewalks, props, structures and tunnels are drawn two-sided, lit on each side as that side faces: a face wound
// against its own normals is lit from behind on the side it is seen from - dark. 15 % of them were: box tops, sign posts'
// plates, hedges, kerb ends. Each triangle is now wound as its normals face; one on edge to them is left as it is)
function n102Orient(L) { if (!L) return L;
  for (const o of Array.isArray(L) ? L : [L]) { const P = o.pos, N = o.nrm, I = o.idx; if (!P || !N || !I) continue;
    for (let t = 0; t + 2 < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
      const gx = uy * wz - uz * wy, gy = uz * wx - ux * wz, gz = ux * wy - uy * wx, nx = N[a] + N[b] + N[c], ny = N[a + 1] + N[b + 1] + N[c + 1], nz = N[a + 2] + N[b + 2] + N[c + 2], gl = Math.hypot(gx, gy, gz), nl = Math.hypot(nx, ny, nz);
      if (gl < 1e-12 || nl < 1) continue; if (gx * nx + gy * ny + gz * nz < -0.25 * gl * nl) { const q = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = q; } } }
  return L; }
// ======== round 102: the map's car parks ========
// (every car park was land - the aerial photograph's grey, grass to the wheels - with the parking aisles drawn over it as
// lanes through a field. Overture's base infrastructure has the car parks as areas (class parking: OpenStreetMap's
// amenity=parking, its parking=surface, street_side, lane or layby; multi-storey, underground, rooftop and garages are
// buildings or out of sight). Each is now paved as the map says - asphalt, concrete, setts, gravel, earth - flush with
// the roads that meet it, the land laid under it, driven on with that surface's grip; its bays painted along its aisles)
function n102LotsOf(M, B) { const F = M.F, W = F.W, m = F.m, L = B && B.infrastructure; if (!L) return null;
  const u13 = tsz(13) * F.kB / L.ext, ox = (M.tx & 1) * W, oz = (M.ty & 1) * W, pad = 140 * m, list = [];
  for (const Fe of L.feats) { if (Fe.type !== 3) continue; const p = props(L, Fe); if (p.class !== 'parking') continue; const t = jparse(p.source_tags) || {}, pk = String(t.parking || '');
    if ((t.building && t.building !== 'no') || /multi|underground|rooftop|garage|shed|carport|deck|level/.test(pk) || (+t.level || 0) !== 0 || t.layer && +t.layer < 0) continue;
    const sj = [{ value: String(t.surface || '') }], surf = surfOf('service', sj), look = n98Look(surf, sj);
    for (const poly of polys(Fe)) { const rings = poly.map(r => { const o = new Float64Array(r.length); for (let i = 0; i < r.length; i += 2) { o[i] = r[i] * u13 - ox; o[i + 1] = r[i + 1] * u13 - oz; } return o; });
      const R0 = rings[0]; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (let i = 0; i < R0.length; i += 2) { x0 = Math.min(x0, R0[i]); x1 = Math.max(x1, R0[i]); z0 = Math.min(z0, R0[i + 1]); z1 = Math.max(z1, R0[i + 1]); }
      if (x1 < -pad || z1 < -pad || x0 > W + pad || z0 > W + pad || (x1 - x0) * (z1 - z0) < 20 * m * m) continue;
      list.push({ rings, surf, look, bb: [x0, z0, x1, z1], sh: 0.9 + 0.16 * hashU(Math.round(x0 * 10), Math.round(z0 * 10), 102) }); } }
  if (!list.length) return null;
  // (where they lie, in 4 m cells over the square and its margin: the land's grading asks it at every node)
  const CS = 4 * m, off = BUFU * F.u + 48 * m, NC = Math.ceil((W + 2 * off) / CS), A = new Uint8Array(NC * NC);
  for (const Lt of list) { const [x0, z0, x1, z1] = Lt.bb, b0 = Math.max(0, Math.floor((z0 + off) / CS)), b1 = Math.min(NC - 1, Math.floor((z1 + off) / CS));
    for (let b = b0; b <= b1; b++) { const zc = -off + (b + 0.5) * CS, xs = []; for (const r of Lt.rings) { const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n, az = r[i * 2 + 1], bz = r[j * 2 + 1]; if ((az > zc) !== (bz > zc)) xs.push(r[i * 2] + (zc - az) / (bz - az) * (r[j * 2] - r[i * 2])); } }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) { const a0 = Math.max(0, Math.ceil((xs[k] + off) / CS - 0.5)), a1 = Math.min(NC - 1, Math.floor((xs[k + 1] + off) / CS - 0.5)); for (let a = a0; a <= a1; a++) A[b * NC + a] = 1; } } }
  return { list, mask: { A, CS, off, NC } }; }
// (the car park a place is in, exactly: by its rings, even-odd)
function n102LotAt(M, x, z) { const L = M.lots; if (!L) return null; for (const Lt of L.list) { const bb = Lt.bb; if (x < bb[0] || x > bb[2] || z < bb[1] || z > bb[3]) continue; let ins = false;
    for (const r of Lt.rings) { const n = r.length / 2; for (let i = 0, j = n - 1; i < n; j = i++) { const zi = r[i * 2 + 1], zj = r[j * 2 + 1]; if ((zi > z) !== (zj > z) && x < r[j * 2] + (z - zj) / (zi - zj) * (r[i * 2] - r[j * 2])) ins = !ins; } }
    if (ins) return Lt; } return null; }
function n102InLot(M, x, z) { const L = M.lots; if (!L) return false; const K = L.mask, a = Math.floor((x + K.off) / K.CS), b = Math.floor((z + K.off) / K.CS); return a >= 0 && b >= 0 && a < K.NC && b < K.NC && K.A[b * K.NC + a] > 0; }
// (the land as it is graded at a place off the roads' surface, from the square's model: flat a metre beyond a road's
// edge, then no further from it than 1 in 2 - as n91Grade has it at the finest nodes)
function n102Gr(M, x, z) { const m = M.F.m; let h = M.Raw(x, z); const B = n92Bounds(M, x, z, 30 * m, 1.2 * m, 0.5), E = B && B.near;
  if (E) { if (E.d <= 1.2 * m) h = E.y - 0.03; else { const dev = (E.d - 1.2 * m) / m * 0.5; h = clamp(h, E.y - dev, E.y + dev); } h = Math.min(h, B.hi); } return h; }
// (a car park's surface at a place: under a road's surface 5 cm below it; elsewhere level with the roads round it - a car
// park is built level with the road it is reached from: flush with a road's edge that meets it, rising or falling from
// the nearest at 6 % at most, never over any road near by more than that - the land beyond as the map's)
function n102LotY(M, x, z) { const y = n91GradeY(M, x, z); if (y !== null) return y - 0.05; const m = M.F.m; let h = M.Raw(x, z); const B = n92Bounds(M, x, z, 30 * m, 1.2 * m, 0.06), E = B && B.near;
  if (E) { const dev = Math.max(0, E.d - 1.2 * m) / m * 0.06; h = clamp(h, E.y - 0.03 - dev, E.y - 0.03 + dev); h = Math.min(h, B.hi); } return h + 0.03; }
// (its meshes and physics: each area cut by earcut, its triangles cut to 10 m cells so they follow the land; asphalt
// and gravel each a mesh of their own (D.a, D.g - the page's lot materials), concrete and setts the roads' own)
function n102Lots(M, D, rdx, jmb, road, W, physTri, inSq) { const L = M.lots; if (!L) return; const m = M.F.m, CS = 10 * m, memo = new Map();
  const Y = (x, z) => { const k = Math.round(x * 64) * 1048576 + Math.round(z * 64); let y = memo.get(k); if (y === undefined) { y = n102LotY(M, x, z); memo.set(k, y); } return y; };
  for (const Lt of L.list) { const [x0, z0, x1, z1] = Lt.bb; if (x1 < 0 || z1 < 0 || x0 > W || z0 > W) continue;
    const fl = [], holes = []; for (let r = 0; r < Lt.rings.length; r++) { if (r) holes.push(fl.length / 2); for (const v of Lt.rings[r]) fl.push(v); }
    const I = earcut(fl, holes.length ? holes : null, 2); if (!I.length) continue;
    const ps = Lt.surf >= 1 && Lt.surf <= 3 ? Lt.surf : 0, cm = Lt.look === 4 ? n98Cm(0, 4, 4095, M, jmb, road, rdx, W) : Lt.surf === 3 ? n98Cm(0, 3, 4095, M, jmb, road, rdx, W) : Lt.surf ? D.g : D.a, own = cm === D.a || cm === D.g;
    const sh = Lt.sh, col = [clamp(236 * sh, 0, 255) | 0, clamp(236 * sh, 0, 255) | 0, clamp(232 * sh, 0, 255) | 0], uvS = 1 / (8 * m), kb = own ? 0 : 1e14;
    for (let t = 0; t < I.length; t += 3) { const A = [fl[I[t] * 2], 0, fl[I[t] * 2 + 1]], B2 = [fl[I[t + 1] * 2], 0, fl[I[t + 1] * 2 + 1]], C = [fl[I[t + 2] * 2], 0, fl[I[t + 2] * 2 + 1]];
      const tx0 = Math.max(0, Math.min(A[0], B2[0], C[0])), tx1 = Math.min(W, Math.max(A[0], B2[0], C[0])), tz0 = Math.max(0, Math.min(A[2], B2[2], C[2])), tz1 = Math.min(W, Math.max(A[2], B2[2], C[2])); if (tx1 <= tx0 || tz1 <= tz0) continue;
      for (let ca = Math.floor(tx0 / CS); ca * CS < tx1; ca++) for (let cb = Math.floor(tz0 / CS); cb * CS < tz1; cb++) { const out = []; clipTri(A, B2, C, Math.max(0, ca * CS), Math.max(0, cb * CS), Math.min(W, (ca + 1) * CS), Math.min(W, (cb + 1) * CS), out);
        for (const T0 of out) { const sub = []; if (n102Over(M, T0, Y)) { const sx0 = Math.min(T0[0][0], T0[1][0], T0[2][0]), sx1 = Math.max(T0[0][0], T0[1][0], T0[2][0]), sz0 = Math.min(T0[0][2], T0[1][2], T0[2][2]), sz1 = Math.max(T0[0][2], T0[1][2], T0[2][2]), SS = 2.5 * m; /* (where a road crosses it, over it: cut finer, so the car park goes under the road) */
            for (let sa = Math.floor(sx0 / SS); sa * SS < sx1; sa++) for (let sb = Math.floor(sz0 / SS); sb * SS < sz1; sb++) clipTri(T0[0], T0[1], T0[2], sa * SS, sb * SS, (sa + 1) * SS, (sb + 1) * SS, sub); } else sub.push(T0);
          for (const [a, b, c] of sub) { const P = [a, b, c].map(q => [q[0], Y(q[0], q[2]), q[2]]); let [p, q, r] = P; if (!faceUp(p[0], p[2], q[0], q[2], r[0], r[2])) { const tmp = q; q = r; r = tmp; }
          const mb = cm.at((p[0] + q[0] + r[0]) / 3, (p[2] + q[2] + r[2]) / 3), vi = [p, q, r].map(v => { const k = kb + Math.round(v[0] * 64) * 1048576 + Math.round(v[2] * 64); let i = mb.cache.get(k); if (i === undefined) { i = own ? mb.v(v[0], v[1], v[2], 0, 1, 0, v[0] * uvS, v[2] * uvS, col) : mb.v(v[0], v[1], v[2], 0, 1, 0, v[0] * uvS, v[2] * uvS); mb.cache.set(k, i); } return i; });
          mb.t(vi[0], vi[1], vi[2]); physTri(p, q, r, 0, ps, 4095); } } } } } }
// (whether a car park's triangle would lie over a road's surface somewhere in it: at its middle, its sides' middles and
// halfway to its corners, its height there against the surface's)
function n102Over(M, T, Y) { const P = T.map(q => [q[0], Y(q[0], q[2]), q[2]]), c = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3, (P[0][2] + P[1][2] + P[2][2]) / 3], S = [c];
  for (let i = 0; i < 3; i++) { const a = P[i], b = P[(i + 1) % 3]; S.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2]); }
  for (const q of S) { const y = n91GradeY(M, q[0], q[2]); if (y !== null && q[1] > y - 0.02) return true; } return false; }
// (its bays: along each parking aisle in it, a line every 2.5 m (2.7 in North America and Australia) square to the aisle,
// 5 m (5.5) long, on each side where the bay lies in the car park - clear of other surfaces and of buildings)
function n102Bays(M, mark, inSq) { const L = M.lots; if (!L) return; const m = M.F.m, g = (M.rg || {}).g || '', wide = /^(us|ca|au|nz)$/.test(g) || /^(us|ca|au|nz)$/.test(M.cc || ''), bw = (wide ? 2.7 : 2.5) * m, bd = (wide ? 5.5 : 5.0) * m, lw = 0.06 * m;
  for (const R of M.roads) { if (R.cls !== 'service' || R.sub !== 'parking_aisle' || R.np < 2 || R.kd.some(k => k)) continue; const S0 = R.s[0], S1 = R.s[R.np - 1]; if (S1 - S0 < 3 * bw) continue;
    for (const f of [1, -1]) for (let s = S0 + 3 * m; s <= S1 - 3 * m; s += bw) { const q = r90At(R, s), hw = M.net ? n91Hw(R, s) : R.hw, ex = q.nx * f, ez = q.nz * f;
      const a = [q.x + ex * (hw + 0.1 * m), 0, q.z + ez * (hw + 0.1 * m)], b = [q.x + ex * (hw + bd), 0, q.z + ez * (hw + bd)], mid = [(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2];
      if (!inSq(mid[0], mid[2], 0) || !n102InLot(M, mid[0], mid[2])) continue; const La = n102LotAt(M, a[0], a[2]); if (!La || (La.surf !== 0 && La.look !== 4) || n102LotAt(M, b[0], b[2]) !== La || n102LotAt(M, mid[0], mid[2]) !== La) continue; /* (in one paved car park, exactly) */
      if (n91GradeY(M, a[0], a[2]) !== null || n91GradeY(M, mid[0], mid[2]) !== null || n91GradeY(M, b[0], b[2]) !== null) continue;
      if (M.bld && r90Ray(M.bld, a[0], a[2], ex, ez, bd) < bd - 0.1 * m) continue;
      const tx = q.dx * lw, tz = q.dz * lw, P = [[a[0] - tx, 0, a[2] - tz], [a[0] + tx, 0, a[2] + tz], [b[0] - tx, 0, b[2] - tz], [b[0] + tx, 0, b[2] + tz]].map(v => [v[0], n102LotY(M, v[0], v[2]) + 0.012, v[2]]);
      const mk = mark.at(P[0][0], P[0][2]), I = P.map(v => mk.v(v[0], v[1], v[2], 0, 1, 0)); if (faceUp(P[0][0], P[0][2], P[1][0], P[1][2], P[2][0], P[2][2])) { mk.t(I[0], I[1], I[2]); mk.t(I[1], I[3], I[2]); } else { mk.t(I[0], I[2], I[1]); mk.t(I[1], I[2], I[3]); } } } }
// ======== round 102: a country road's edges ========
// (a paved road out of town met the land at its asphalt's edge, grass to the tar. A real one has a strip of gravel and
// worn earth there - its shoulder, or the verge's edge the wheels have worn: 1.0 m on motorways and trunk roads, 0.8 on
// primary and secondary, 0.6 on tertiary and slip roads, 0.45 on the rest; a centimetre under the asphalt's edge, on the
// land as it is graded there; driven on with gravel's grip. Not in town (the map's town land, or houses along the
// street), not beside a sidewalk, on a bridge or in a tunnel, nor where another road's surface lies)
const N102SH = { motorway: 1.0, trunk: 1.0, primary: 0.8, secondary: 0.8, tertiary: 0.6, unclassified: 0.45, residential: 0.45, service: 0.35 };
function n102Shoulders(M, D, physTri, inSq) { const net = M.net, m = M.F.m, V = net && net.V; if (!V) return; const P3 = v => [V[v * 6], V[v * 6 + 1], V[v * 6 + 2]], uvS = 1 / (8 * m), col = [122, 124, 136];
  for (const e of net.edges) { if (!e.rows || e.rows.length < 2) continue; const R = e.R, w0 = N102SH[R.cls]; if (!w0 || R.surf !== 0 || (R.p90 && R.p90.urb) || (R.cls === 'service' && R.sub)) continue;
    const w = (R.link ? 0.6 : w0) * m, nc = e.rows[0].row.length, mid = nc >> 1;
    for (const col0 of [0, nc - 1]) { const sideF = col0 === 0 ? -1 : 1; let run = [];
      const flush = () => { if (run.length >= 2) n102ShRun(M, D, run, w, physTri, inSq, uvS, col); run = []; };
      for (const r of e.rows) { if (r.kd) { flush(); continue; } const a = P3(r.row[col0]), c = P3(r.row[mid]); let ox = a[0] - c[0], oz = a[2] - c[2]; const ol = Math.hypot(ox, oz); if (ol < 1e-6) { flush(); continue; } ox /= ol; oz /= ol;
        const bx = a[0] + ox * w, bz = a[2] + oz * w, mx = a[0] + ox * w * 0.5, mz = a[2] + oz * w * 0.5;
        if ((R.p90 && R.p90.sw && r90SwW(R, r.s, sideF) > 0) || n99Urb(M, a[0], a[2]) || n91GradeY(M, bx, bz) !== null || n91GradeY(M, mx, mz) !== null || (M.lots && n102InLot(M, bx, bz))) { flush(); continue; }
        run.push({ a, o: [ox, oz], s: r.s }); }
      flush(); } } }
// (a run of the edge's points: fewer where it runs straight and even - one kept where it turns, its edge's height leaves a
// straight line by 2 cm, or 20 m on - each a quad from the asphalt's edge out)
function n102ShRun(M, D, K0, w, physTri, inSq, uvS, col) { const m = M.F.m, K = [K0[0]];
  for (let i = 1; i < K0.length - 1; i++) { const A = K[K.length - 1], B = K0[i + 1], C = K0[i], dA = Math.hypot(B.a[0] - A.a[0], B.a[2] - A.a[2]) || 1e-9; let ok = dA <= 20 * m && Math.abs(A.o[0] * B.o[1] - A.o[1] * B.o[0]) < 0.03;
    if (ok) for (let j = K0.indexOf(A) + 1; j <= i; j++) { const Q = K0[j], t = Math.hypot(Q.a[0] - A.a[0], Q.a[2] - A.a[2]) / dA; if (Math.abs(Q.a[1] - (A.a[1] + (B.a[1] - A.a[1]) * t)) > 0.02 || Math.abs((Q.a[0] - A.a[0]) * (B.a[2] - A.a[2]) - (Q.a[2] - A.a[2]) * (B.a[0] - A.a[0])) / dA > 0.05 * m) { ok = false; break; } }
    if (!ok) K.push(C); }
  K.push(K0[K0.length - 1]); if (!K.some(k => inSq(k.a[0], k.a[2], 4 * m))) return;
  const rows = K.map(k => { const [x, y, z] = k.a, ix = x + k.o[0] * 0.01 * m, iz = z + k.o[1] * 0.01 * m, ox = x + k.o[0] * w, oz = z + k.o[1] * w, yi = y - 0.01, yo = Math.min(yi - 0.005, n102Gr(M, ox, oz) + 0.015); return [[ix, yi, iz], [ox, yo, oz]]; });
  const lo = n98Lo(), mb = lo ? null : D.g.at(rows[0][0][0], rows[0][0][2]), vs = lo ? null : rows.map(r => r.map(p => mb.v(p[0], p[1], p[2], 0, 1, 0, p[0] * uvS, p[2] * uvS, col))); /* (the lowest setting: driven on, not drawn) */
  for (let i = 0; i + 1 < rows.length; i++) { const A = rows[i], B = rows[i + 1]; if (!inSq((A[0][0] + B[1][0]) / 2, (A[0][2] + B[1][2]) / 2, 0)) continue; const I = vs ? vs[i] : null, J = vs ? vs[i + 1] : null, up = faceUp(A[0][0], A[0][2], A[1][0], A[1][2], B[1][0], B[1][2]);
    if (up) { if (mb) { mb.t(I[0], I[1], J[1]); mb.t(I[0], J[1], J[0]); } physTri(A[0], A[1], B[1], 0, 1, 4095); physTri(A[0], B[1], B[0], 0, 1, 4095); } else { if (mb) { mb.t(I[0], J[1], I[1]); mb.t(I[0], J[0], J[1]); } physTri(A[0], B[1], A[1], 0, 1, 4095); physTri(A[0], B[0], B[1], 0, 1, 4095); } } }
// ---- a sidewalk kept off other roads ----
// (a sidewalk was laid its class's width out from its road's edge whatever lay there: where another road runs alongside
// or a lane meets the street without a junction, the walk lay over that road's lanes - a step of 0.15 to 0.4 m in them
// (Seoul's Jongno, Tokyo's Chazawa-dori, more of them once round 102 gave narrow streets their right-hand walks back).
// Now where another surface lies within its width and 0.45 m beyond it, the walk stops: its curb let down to that lane)
function n102WalkW(M, a, ox, oz, w) { const m = M.F.m, W2 = w + 0.45 * m; for (let d = 0.3 * m; d < W2 + 0.3 * m; d += 0.3 * m) { const dd = Math.min(d, W2); if (n91GradeY(M, a[0] + ox * dd, a[2] + oz * dd) !== null) return Math.max(0, dd - 0.45 * m); if (dd >= W2) break; } return w; }
// (and between one row and the next - a lane 3 m wide fits between them: there the walk ends and begins again, its curb
// let down where the lane meets the street)
function n102WalkGap(M, e, i, col, a, ox, oz, w) { const rows = e.rows; if (i + 1 >= rows.length) return false; const V = M.net.V, r = rows[i + 1].row, bi = r[col], ci = r[r.length >> 1];
  let px = V[ci * 6], pz = V[ci * 6 + 2]; const bx = V[bi * 6], by = V[bi * 6 + 1], bz = V[bi * 6 + 2]; let qx = bx - px, qz = bz - pz; const ql = Math.hypot(qx, qz); if (ql < 1e-6) return false; qx /= ql; qz /= ql;
  let mx = ox + qx, mz = oz + qz; const ml = Math.hypot(mx, mz); if (ml < 1e-6) return false; mx /= ml; mz /= ml; void px; void pz;
  for (const t of [0.25, 0.5, 0.75]) if (n102WalkW(M, [a[0] + (bx - a[0]) * t, a[1] + (by - a[1]) * t, a[2] + (bz - a[2]) * t], mx, mz, w) < w) return true; return false; }
