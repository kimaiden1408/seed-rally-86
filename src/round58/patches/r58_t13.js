// ==== ROUND 58: THE NORDSCHLEIFE'S T13 AS MEASURED ====
// What a pack carries from a survey (harness/enrich58.py: the Rhineland-Palatinate survey's open orthophoto, surface and
// terrain models - (c) GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0 - with the map), laid as it was measured:
//  - fix: the track's measured centre and width (between its white lines) where the map's line is off them, with how much
//    of it counts (k: 0 to 1, eased in and out at its ends). T13's straight lies 1.0 to 1.5 m south-west of the map's line
//    and is 9.5 to 9.9 m wide where the map says 9 (rwFixLine, from rwLayout; rwFixNet for the map's other lines on it).
//  - apr: a pit stop area paved wider than a lane - T13's runs 16 m from the pit wall to the building at its widest, some
//    4,200 m2 with its exit lane and its forecourt: its outline, the far side its lane reaches (the building's front, the
//    edge of the grass, the forecourt's walls), its painted lines, and its surface's heights on a 2 m grid from the
//    terrain model (rwAprOf; in rwPits the lane through it bounded by its far side - why 7 - and laid at the measured
//    heights, falling across as the surface does: the lane's cross-slope cs, laneAt).
//  - stand: a grandstand as built - Tribune 13, its seats replaced by 510 solar panels in 2025 and the Test & Performance
//    Center inside since 2026: its footprint, its front's and its top's heights from the surface model (rwStandDraw).
//  - obj: what stands there - the fuel pad and its pump island, the chargers, the footbridge over the track, the toilet
//    cabin, the start and finish line of the timed laps across the track (rwAprDraw); solid where a car can hit it.
// (the course's line moved onto the measured centre - the shift eased along the line over 16 m either way, so a road that
// joins it carries on smoothly, then what that leaves across made good over 6 m either way - and the measured width and surface height kept for rwLayout and rwHeights: CL.fw, CL.fy,
// CL.fk. Where the pack gives the verges beyond the white lines (vl, vr: on the left and the right of its own line's way)
// and one is narrower than the usual RW_VB - a pit wall 0.5 m past the line, as at T13 - the course's middle is moved
// toward the wider by half the difference and its white lines are drawn that far off its middle: CL.fvl, CL.fvr, CL.flo)
function rwFixLine(C, CL, closed) {
  const F = C.fix; if (!F || !F.length) return 0;
  const n = CL.n, X = CL.x, Z = CL.z, SX = new Float64Array(n), SZ = new Float64Array(n); let moved = 0;
  // (the nearest place on a measured line to (x, z), along it - within 3.5 m, heading within 0.15 rad either way: a road
  // that only joins it there, meeting it at an angle, is not it)
  const GS = F.map(f => { const G = new SHash(16); for (let k = 0; k + 1 < f.x.length; k++) G.add((f.x[k] + f.x[k + 1]) / 2, (f.z[k] + f.z[k + 1]) / 2, k); return G; });
  const near = (x, z, h) => { let best = null; F.forEach((f, fi) => { if (f.x.length < 2) return; GS[fi].query(x, z, 8, k => { const ax = f.x[k], az = f.z[k], ex = f.x[k + 1] - ax, ez = f.z[k + 1] - az, L2 = ex * ex + ez * ez || 1, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), px = ax + ex * t, pz = az + ez * t, d = (x - px) ** 2 + (z - pz) ** 2;
      if (d > 12.25) return; const hd = Math.abs(wrapAngle(Math.atan2(ex, ez) - h)); if (hd > 0.15 && hd < Math.PI - 0.15) return; if (!best || d < best.d) best = { d, f, k, t, px, pz, same: hd <= 0.15 }; }); }); return best; };
  for (let m = 0; m < n; m++) { const best = near(X[m], Z[m], CL.h[m]); if (!best) continue;
    const f = best.f, k = best.k, t = best.t, w = f.w[k] + (f.w[k + 1] - f.w[k]) * t, kk = f.k[k] + (f.k[k + 1] - f.k[k]) * t; if (!(kk > 0)) continue;
    const lv = f.vl ? f.vl[k] + (f.vl[k + 1] - f.vl[k]) * t : rwVB(), rv = f.vr ? f.vr[k] + (f.vr[k + 1] - f.vr[k]) * t : rwVB(), vL = best.same ? lv : rv, vR = best.same ? rv : lv; // (the verges on the course's own left and right)
    const dm = (vL - vR) / 2, tx = best.px + Math.cos(CL.h[m]) * dm, tz = best.pz - Math.sin(CL.h[m]) * dm; // (its middle: the white lines' middle, toward the wider verge by half the difference)
    if (!CL.fk) { CL.fk = new Float32Array(n); CL.fw = new Float32Array(n); CL.fy = new Float32Array(n).fill(NaN); CL.fvl = new Float32Array(n); CL.fvr = new Float32Array(n); CL.flo = new Float32Array(n); }
    SX[m] = (tx - X[m]) * kk; SZ[m] = (tz - Z[m]) * kk; CL.fk[m] = kk; CL.fw[m] = w; CL.fvl[m] = vL; CL.fvr[m] = vR; if (f.y) CL.fy[m] = f.y[k] + (f.y[k + 1] - f.y[k]) * t; moved++; }
  if (!moved) return 0;
  const L = closed ? n - 1 : n, ix = j => closed ? ((j % L) + L) % L : clamp(j, 0, n - 1), R = 8, TX = new Float64Array(n), TZ = new Float64Array(n);
  for (let m = 0; m < L; m++) { let ax = 0, az = 0, ws = 0; for (let j = -R; j <= R; j++) { const g = R + 1 - Math.abs(j); ax += SX[ix(m + j)] * g; az += SZ[ix(m + j)] * g; ws += g; } TX[m] = ax / ws; TZ[m] = az / ws; }
  const head = () => { for (let m = 0; m < n; m++) { const a = closed ? (m - 1 + L) % L : Math.max(0, m - 1), b = closed ? (m + 1) % L : Math.min(n - 1, m + 1); CL.h[m] = Math.atan2(X[b] - X[a], Z[b] - Z[a]); } if (closed) CL.h[n - 1] = CL.h[0]; };
  for (let m = 0; m < L; m++) { X[m] += TX[m]; Z[m] += TZ[m]; } if (closed) { X[n - 1] = X[0]; Z[n - 1] = Z[0]; } head();
  // (the measured lines' middle across from each point as it now lies, + to its left: found afresh, as the points have
  // moved along the line a little too)
  const across = m => { const b = near(X[m], Z[m], CL.h[m]); return b ? (b.px - X[m]) * Math.cos(CL.h[m]) - (b.pz - Z[m]) * Math.sin(CL.h[m]) : null; };
  // (what that easing left across between the course's middle and where it is meant to be - up to 0.3 m where the map's
  // line turns at a node, where the measured middle moves across quickly, or where a verge narrows - made good in turn,
  // itself eased over 6 m either way, twice: so the track's edges, and the barriers kept clear of them, stand where
  // measured. Across only, so the points keep their spacing along the line)
  for (let it = 0; it < 2; it++) { const E1 = new Float64Array(n), E2 = new Float64Array(n), R2 = 3;
    for (let m = 0; m < L; m++) if (CL.fk[m] > 0) { const a = across(m); if (a != null) E1[m] = (a + (CL.fvl[m] - CL.fvr[m]) / 2) * CL.fk[m]; }
    for (let m = 0; m < L; m++) { let a = 0, ws = 0; for (let j = -R2; j <= R2; j++) { const g = R2 + 1 - Math.abs(j); a += E1[ix(m + j)] * g; ws += g; } E2[m] = a / ws; }
    for (let m = 0; m < L; m++) { X[m] += Math.cos(CL.h[m]) * E2[m]; Z[m] -= Math.sin(CL.h[m]) * E2[m]; } if (closed) { X[n - 1] = X[0]; Z[n - 1] = Z[0]; } head(); }
  if (CL.k) for (let m = 0; m < n; m++) { const b = closed ? (m + 1) % L : Math.min(n - 1, m + 1); CL.k[m] = m === n - 1 && !closed ? 0 : wrapAngle(CL.h[b] - CL.h[m]) / CL.ds; }
  // (the white lines' middle across from the course's, as laid: + to its left; none where the measure counts for nothing)
  for (let m = 0; m < n; m++) if (CL.fk[m] > 0) { const a = across(m); CL.flo[m] = (a != null ? a : -(CL.fvl[m] - CL.fvr[m]) / 2) * CL.fk[m]; }
  return moved;
}
// (the map's other lines that run on a measured line - the 24 Hours layout's unused middle of T13's straight, a side road
// there - moved onto it as well, and as wide: once for a pack)
function rwFixNet(C) {
  if (C._fixN || !C.fix || !C.fix.length) return; C._fixN = 1;
  for (const f of C.fix) { const m0 = f.x.length, G = new SHash(16); for (let k = 0; k + 1 < m0; k++) G.add((f.x[k] + f.x[k + 1]) / 2, (f.z[k] + f.z[k + 1]) / 2, k);
    for (const L of C.net || []) { if (L.foot || L.x.length < 2) continue; let on = 0, ws = 0, wn = 0; const nx = [], nz = [], VL = [], VR = [];
      for (let q = 0; q < L.x.length; q++) { const x = L.x[q], z = L.z[q], a = L.x[Math.max(0, q - 1)], b = L.x[Math.min(L.x.length - 1, q + 1)], c = L.z[Math.max(0, q - 1)], d = L.z[Math.min(L.x.length - 1, q + 1)], h = Math.atan2(b - a, d - c); let best = null;
        G.query(x, z, 8, k => { const ax = f.x[k], az = f.z[k], ex = f.x[k + 1] - ax, ez = f.z[k + 1] - az, L2 = ex * ex + ez * ez || 1, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), px = ax + ex * t, pz = az + ez * t, dd = (x - px) ** 2 + (z - pz) ** 2;
          if (dd > 12.25) return; const hd = Math.abs(wrapAngle(Math.atan2(ex, ez) - h)); if (hd > 0.15 && hd < Math.PI - 0.15) return; if (!best || dd < best.d) best = { d: dd, k, t, px, pz, same: hd <= 0.15 }; });
        if (!best) { nx.push(x); nz.push(z); continue; } const k = best.k, t = best.t, kk = f.k[k] + (f.k[k + 1] - f.k[k]) * t; on++; ws += (f.w[k] + (f.w[k + 1] - f.w[k]) * t) * kk; wn += kk;
        const lv = f.vl ? f.vl[k] + (f.vl[k + 1] - f.vl[k]) * t : RW_VB, rv = f.vr ? f.vr[k] + (f.vr[k + 1] - f.vr[k]) * t : RW_VB, vL = best.same ? lv : rv, vR = best.same ? rv : lv; VL.push(vL); VR.push(vR);
        const dm = (vL - vR) / 2; nx.push(rwR(x + (best.px + Math.cos(h) * dm - x) * kk)); nz.push(rwR(z + (best.pz - Math.sin(h) * dm - z) * kk)); }
      if (!on) continue; L.x = nx; L.z = nz;
      // (its verges as the line's points on the measure have them, the middle of each: a road's white lines are drawn that
      // far in from its edges - see rwNetLines)
      if (on >= L.x.length / 2 && wn > 0 && L.hw === 'raceway') { const md = A => A.slice().sort((p, q) => p - q)[A.length >> 1], vL = md(VL), vR = md(VR); L.w = Math.round((ws / wn + 0.13 + vL + vR) * 10) / 10; L.vbL = vL; L.vbR = vR; } } }
}
// (the pack's pit stop areas, ready to use: outline, far side in cells, the heights' grid; once for a pack)
function rwAprOf(C) {
  if (C._aprR) return C._aprR; const out = [], obs = rwAprObj(C);
  for (const a of C.apr || []) { const far = new SHash(8), segs = [];
    for (let k = 0; k + 1 < a.fx.length; k++) segs.push([a.fx[k], a.fz[k], a.fx[k + 1], a.fz[k + 1]]);
    // (and what stands on it - the pump island, the chargers, the cabin, the footbridge's towers: its lane ends at them, as
    // at its far side, and a car on it goes round them)
    for (const r of obs) { const q = r.q; for (let e = 0; e < 4; e++) segs.push([q[e * 2], q[e * 2 + 1], q[(e * 2 + 2) % 8], q[(e * 2 + 3) % 8]]); }
    segs.forEach((g, k) => { const L = Math.hypot(g[2] - g[0], g[3] - g[1]), m = Math.max(1, Math.ceil(L / 6)); for (let j = 0; j <= m; j++) far.add(g[0] + (g[2] - g[0]) * j / m, g[1] + (g[3] - g[1]) * j / m, k); });
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < a.x.length; k++) { x0 = Math.min(x0, a.x[k]); x1 = Math.max(x1, a.x[k]); z0 = Math.min(z0, a.z[k]); z1 = Math.max(z1, a.z[k]); }
    out.push({ a, far, segs, bb: [x0, x1, z0, z1], lane: null }); }
  return C._aprR = out;
}
// (the footprints of what stands in a pit stop area, as rectangles: q its corners [x, z] x 4, a top over its ground)
function rwAprObj(C) {
  const out = [], rect = (cx, cz, h, w, d, top, kind) => { const fx = Math.sin(h), fz = Math.cos(h), lx = Math.cos(h), lz = -Math.sin(h), c = (a, b) => [cx + lx * a + fx * b, cz + lz * a + fz * b], A = c(-w / 2, -d / 2), B = c(w / 2, -d / 2), Cc = c(w / 2, d / 2), D = c(-w / 2, d / 2);
    out.push({ cx, cz, q: [A[0], A[1], B[0], B[1], Cc[0], Cc[1], D[0], D[1]], top, kind: kind || 'wall' }); };
  for (const o of C.obj || []) {
    if (o.k === 'pump') { const h = Math.atan2(o.b[0] - o.a[0], o.b[1] - o.a[1]), L = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]); rect((o.a[0] + o.b[0]) / 2, (o.a[1] + o.b[1]) / 2, h, o.w, L, o.y + 1.9); }
    else if (o.k === 'charger') { const h = Math.atan2(o.f[0] - o.c[0], o.f[1] - o.c[1]); rect(o.c[0], o.c[1], h, 0.9, 0.6, o.y + 2.0); }
    else if (o.k === 'cabin') { const h = Math.atan2(o.b[0] - o.a[0], o.b[1] - o.a[1]), L = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]); rect((o.a[0] + o.b[0]) / 2, (o.a[1] + o.b[1]) / 2, h, o.w, L, o.y + o.h, 'house'); }
    else if (o.k === 'footbridge') for (const [p, g] of [[o.a, o.ga], [o.b, o.gb]]) { const h = Math.atan2(o.b[0] - o.a[0], o.b[1] - o.a[1]); rect(p[0], p[1], h, o.w + 1.2, 3.0, Math.max(g, o.yd) + 0.2); } }
  return out;
}
// (inside its outline?)
function rwAprIn(A, x, z) { const b = A.bb; if (x < b[0] || x > b[1] || z < b[2] || z > b[3]) return false; const X = A.a.x, Z = A.a.z, n = X.length; let s = false;
  for (let i = 0, j = n - 1; i < n; j = i++) if ((Z[i] > z) !== (Z[j] > z) && x < (X[j] - X[i]) * (z - Z[i]) / (Z[j] - Z[i]) + X[i]) s = !s; return s; }
// (its surface's height at (x, z) from the grid - bilinear, every corner measured - else null)
function rwAprY(A, x, z) { const g = A.a.g, fx = (x - g.x0) / g.c, fz = (z - g.z0) / g.c, i = Math.floor(fx), j = Math.floor(fz); if (i < 0 || j < 0 || i + 1 >= g.nx || j + 1 >= g.nz) return null;
  const H = g.h, a = H[j * g.nx + i], b = H[j * g.nx + i + 1], c = H[(j + 1) * g.nx + i], d = H[(j + 1) * g.nx + i + 1]; if (a === -32768 || b === -32768 || c === -32768 || d === -32768) return null;
  const u = fx - i, v = fz - j; return ((a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v) / 100; }
// (how far along a ray from (x, z) its far side is, up to r: else null)
function rwAprRay(A, x, z, dx, dz, r) { const seen = new Set(); let best = null;
  for (let s = 0; s <= r; s += 5) A.far.query(x + dx * s, z + dz * s, 6, k => { if (seen.has(k)) return; seen.add(k); const g = A.segs[k], ax = g[0], az = g[1], ex = g[2] - ax, ez = g[3] - az, den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) return;
    const t = ((ax - x) * ez - (az - z) * ex) / den, u = ((ax - x) * dz - (az - z) * dx) / den; if (t > 0 && t < r && u >= 0 && u <= 1 && (best == null || t < best)) best = t; });
  return best; }
// (a wall of the map's own, away from the course, at the edge of a pit stop area's lane - T13's pit wall where the 24
// Hours layout leaves the straight: solid there as the course's walls are, kept with the lane's point beside it)
function rwAprWallBox(K, w, ax, az, bx, bz, th, H, kind) {
  if (!K.lanes || !/^(wall|jersey|retain|rail)$/.test(w.k)) return 0; const mx = (ax + bx) / 2, mz = (az + bz) / 2; let r = null;
  for (const J of K.lanes) { if (!J.apr) continue; const q = laneAt(J, mx, mz, 1.2); if (q && q.ex > -0.6) { r = q; break; } } if (!r) return 0;
  const L = Math.hypot(bx - ax, bz - az); if (L < 0.2) return 0; const nx = -(bz - az) / L * th / 2, nz = (bx - ax) / L * th / 2;
  K.boxes.push({ i: r.mi, q: Float64Array.from([ax + nx, az + nz, bx + nx, bz + nz, bx - nx, bz - nz, ax - nx, az - nz]), top: K.nat(mx, mz) + H, bot: -1e4, kind, rw: 1 }); return 1;
}
// (the solid parts of what stands there - the building's walls, the cabin, the pump island's pumps, the chargers, the
// footbridge's towers - as the pits' boxes: [x, z] corners, a top)
function rwAprBoxes(K, boxes) {
  const C = K.pack, P = K.pts; if (!C.stand && !C.obj) return 0; let nb = 0;
  const nearI = (x, z) => { let bi = -1, bd = 1e18; rwPitNear(K, x, z, 90, i => { const d = (P[i].x - x) ** 2 + (P[i].z - z) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; };
  const seg = (ax, az, bx, bz, th, top, kind) => { const L = Math.hypot(bx - ax, bz - az); if (L < 0.05) return; const nx = -(bz - az) / L * th / 2, nz = (bx - ax) / L * th / 2, cut = Math.max(1, Math.ceil(L / 8));
    for (let c = 0; c < cut; c++) { const x0 = ax + (bx - ax) * c / cut, z0 = az + (bz - az) * c / cut, x1 = ax + (bx - ax) * (c + 1) / cut, z1 = az + (bz - az) * (c + 1) / cut, i = nearI((x0 + x1) / 2, (z0 + z1) / 2); if (i < 0) continue;
      boxes.push({ i, q: Float64Array.from([x0 + nx, z0 + nz, x1 + nx, z1 + nz, x1 - nx, z1 - nz, x0 - nx, z0 - nz]), top, bot: -1e4, kind: kind || 'house', apr: 1 }); nb++; } };
  for (const st of C.stand || []) { const f0 = [st.fx[0], st.fz[0]], f1 = [st.fx[1], st.fz[1]], b0 = [st.bx[0], st.bz[0]], b1 = [st.bx[1], st.bz[1]], top = Math.max(st.yb[0], st.yb[1]) + 1.2;
    seg(...f0, ...f1, 0.5, top); seg(...f1, ...b1, 0.5, top); seg(...b1, ...b0, 0.5, top); seg(...b0, ...f0, 0.5, top); }
  for (const r of rwAprObj(C)) { const i = nearI(r.cx, r.cz); if (i < 0) continue; boxes.push({ i, q: Float64Array.from(r.q), top: r.top, bot: -1e4, kind: r.kind, apr: 1 }); nb++; }
  return nb;
}
// ---- the drawing: the stop area's lines, the fuel pad and its pump island, the chargers, the toilet cabin, the footbridge,
// the timed laps' start and finish line, and the building ----
function rwAprDraw(ctx, H, B) {
  const { T, gY } = ctx, C = T.real; if (!C || (!C.apr && !C.stand && !C.obj)) return 0;
  const col = h => new THREE.Color(h), white = col('#e9e9e4'), conc = col('#b9b6ae'), kerb = col('#c8c5bd'), steel = col('#b9bdc1'), dkSteel = col('#6f757b'), dark = col('#2d3237'), panel = col('#d7dbde'), cabW = col('#ecebe6'), door = col('#7c8790'), red = col('#b8372b');
  const sY = (x, z) => { const sv = jkSurf(T, x, z, null, 0.05); if (sv) return sv.y; const I = locate(T, x, z); if (Math.abs(I.lat) <= I.w / 2) return roadSurfY(T, I.dist, I.lat, I.w); return gY(x, z); };
  let n = 0;
  // (a painted line along a polyline, wd wide, dashed as [on, off] if given, on the surface)
  const paint = (X, Z, wd, dash, c3) => { let acc = 0; for (let k = 0; k + 1 < X.length; k++) { const ax = X[k], az = Z[k], ex = X[k + 1] - ax, ez = Z[k + 1] - az, L = Math.hypot(ex, ez); if (L < 1e-3) continue; const ux = ex / L, uz = ez / L, nx = -uz * wd / 2, nz = ux * wd / 2;
      for (let s = 0; s < L - 1e-6; s += 0.5) { const s1 = Math.min(L, s + 0.5), mid = acc + (s + s1) / 2; if (dash && (mid % (dash[0] + dash[1])) > dash[0]) continue; const x0 = ax + ux * s, z0 = az + uz * s, x1 = ax + ux * s1, z1 = az + uz * s1, y0 = sY(x0, z0) + 0.014, y1 = sY(x1, z1) + 0.014;
        B.quad([x0 + nx, y0, z0 + nz], [x1 + nx, y1, z1 + nz], [x1 - nx, y1, z1 - nz], [x0 - nx, y0, z0 - nz], c3, [0, 1, 0]); } acc += L; } n++; };
  for (const a of C.apr || []) for (const m of a.mk || []) paint(m.x, m.z, m.w || 0.12, m.dash, white);
  for (const o of C.obj || []) {
    if (o.k === 'line') { paint([o.a[0], o.b[0]], [o.a[1], o.b[1]], o.w || 0.3, null, white); continue; }
    if (o.k === 'pad') { // (the fuel pad: concrete, a shade lighter than the asphalt round it, its joints a cross)
      const X = o.x, Z = o.z, N = 12; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const q = (u, v) => { const ax = X[0] + (X[1] - X[0]) * u, az = Z[0] + (Z[1] - Z[0]) * u, bx = X[3] + (X[2] - X[3]) * u, bz = Z[3] + (Z[2] - Z[3]) * u, x = ax + (bx - ax) * v, z = az + (bz - az) * v; return [x, sY(x, z) + 0.008, z]; };
        B.quad(q(i / N, j / N), q((i + 1) / N, j / N), q((i + 1) / N, (j + 1) / N), q(i / N, (j + 1) / N), conc, [0, 1, 0]); }
      paint([(X[0] + X[1]) / 2, (X[3] + X[2]) / 2], [(Z[0] + Z[1]) / 2, (Z[3] + Z[2]) / 2], 0.05, null, kerb); paint([(X[0] + X[3]) / 2, (X[1] + X[2]) / 2], [(Z[0] + Z[3]) / 2, (Z[1] + Z[2]) / 2], 0.05, null, kerb); n++; continue; }
    if (o.k === 'pump') { // (the pump island: a kerbed island, its two pumps on it)
      const h = Math.atan2(o.b[0] - o.a[0], o.b[1] - o.a[1]), L = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]), cx = (o.a[0] + o.b[0]) / 2, cz = (o.a[1] + o.b[1]) / 2, y = sY(cx, cz);
      B.box(cx, y, cz, o.w, L, 0.16, h, kerb, kerb, y - 0.2); const fx = Math.sin(h), fz = Math.cos(h);
      for (const d of [-L / 4, L / 4]) { const px = cx + fx * d, pz = cz + fz * d; B.box(px, y + 0.16, pz, 0.55, 0.95, 1.75, h, panel, dark); B.box(px, y + 1.05, pz, 0.6, 0.62, 0.45, h, dark, dark); B.box(px, y + 1.5, pz, 0.58, 1.0, 0.12, h, red, red); }
      B.box(cx, y + 0.16, cz, 0.08, 0.08, 0.9, h, dkSteel, dkSteel); n++; continue; }
    if (o.k === 'charger') { const h = Math.atan2(o.f[0] - o.c[0], o.f[1] - o.c[1]), y = sY(o.c[0], o.c[1]); B.box(o.c[0], y, o.c[1], 0.9, 0.55, 1.95, h, dark, dark); B.box(o.c[0] + Math.sin(h) * 0.28, y + 0.9, o.c[1] + Math.cos(h) * 0.28, 0.5, 0.02, 0.7, h, panel, panel); n++; continue; }
    if (o.k === 'cabin') { // (the toilet cabin: a white container, a door in its long side)
      const h = Math.atan2(o.b[0] - o.a[0], o.b[1] - o.a[1]), L = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]), cx = (o.a[0] + o.b[0]) / 2, cz = (o.a[1] + o.b[1]) / 2, y = Math.min(gY(cx, cz), o.y);
      B.box(cx, y, cz, o.w, L, o.h, h, cabW, col('#dedcd6'), y - 0.4); const lx = Math.cos(h), lz = -Math.sin(h);
      for (const d of [-L / 4, L / 4]) B.box(cx + Math.sin(h) * d - lx * (o.w / 2 + 0.01), y + 0.1, cz + Math.cos(h) * d - lz * (o.w / 2 + 0.01), 0.04, 0.9, 2.05, h, door, door); n++; continue; }
    if (o.k === 'footbridge') { rwFootbridge(B, o, gY, steel, dkSteel); n++; continue; } }
  for (const st of C.stand || []) { rwStandDraw(B, st, sY, gY); n++;
    // (no tree of the scenery planted on it or against it: its footprint, a little beyond, kept clear - as a house's is)
    if (H && H.keep) { const ax = (st.fx[0] + st.bx[0]) / 2, az = (st.fz[0] + st.bz[0]) / 2, bx = (st.fx[1] + st.bx[1]) / 2, bz = (st.fz[1] + st.bz[1]) / 2, L = Math.hypot(bx - ax, bz - az), m = Math.max(1, Math.ceil(L / 6)), r = st.dep / 2 + 3;
      for (let j = 0; j <= m; j++) { const x = ax + (bx - ax) * j / m, z = az + (bz - az) * j / m; H.keep.add(x, z, { x, z, r }); } } }
  if (H && H.keep) for (const o of rwAprObj(C)) H.keep.add(o.cx, o.cz, { x: o.cx, z: o.cz, r: 3 });
  return n;
}
// The footbridge over the track by T13's pit entry: a steel truss 2.2 m wide from the stop area's corner across the track
// and its links to the yard beyond, its top 7 m over the track (the surface model), the walkway inside it 2.5 m lower; at
// each end a stair tower down to the ground.
function rwFootbridge(B, o, gY, steel, dk) {
  const ax = o.a[0], az = o.a[1], bx = o.b[0], bz = o.b[1], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, h = Math.atan2(ux, uz), hw = o.w / 2, yd = o.yd, yt = o.yt;
  const P = (s, l, y) => [ax + ux * s + nx * l, y, az + uz * s + nz * l];
  B.quad(P(0, -hw, yd), P(L, -hw, yd), P(L, hw, yd), P(0, hw, yd), dk, [0, 1, 0]); B.quad(P(0, -hw, yd - 0.35), P(L, -hw, yd - 0.35), P(L, hw, yd - 0.35), P(0, hw, yd - 0.35), dk, [0, -1, 0]);
  const bar = (p, q, r) => { const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], Lb = Math.hypot(dx, dy, dz); if (Lb < 1e-3) return; const mx = (p[0] + q[0]) / 2, mz = (p[2] + q[2]) / 2, hb = Math.atan2(dx, dz), Lh = Math.hypot(dx, dz);
    if (Lh < 0.05) { B.box(mx, Math.min(p[1], q[1]), mz, r, r, Math.abs(dy), 0, steel, steel, Math.min(p[1], q[1])); return; }
    const sl = dy / Lh, c = [mx, (p[1] + q[1]) / 2, mz], ex = Math.sin(hb) * Lh / 2, ez = Math.cos(hb) * Lh / 2, lx = Math.cos(hb) * r / 2, lz = -Math.sin(hb) * r / 2;
    const A0 = [c[0] - ex - lx, p[1] - r / 2, c[2] - ez - lz], A1 = [c[0] + ex - lx, q[1] - r / 2, c[2] + ez - lz], A2 = [c[0] + ex + lx, q[1] - r / 2, c[2] + ez + lz], A3 = [c[0] - ex + lx, p[1] - r / 2, c[2] - ez + lz];
    const T0 = [A0[0], A0[1] + r, A0[2]], T1 = [A1[0], A1[1] + r, A1[2]], T2 = [A2[0], A2[1] + r, A2[2]], T3 = [A3[0], A3[1] + r, A3[2]];
    B.quad(T0, T1, T2, T3, steel, [0, 1, 0]); B.quad(A0, A1, T1, T0, steel, null); B.quad(A3, A2, T2, T3, steel, null); B.quad(A0, A1, A2, A3, steel, [0, -1, 0]); void sl; };
  const nP = Math.max(2, Math.round(L / 3)), dS = L / nP;
  for (const l of [-hw, hw]) { bar(P(0, l, yt - 0.12), P(L, l, yt - 0.12), 0.24); bar(P(0, l, yd + 0.1), P(L, l, yd + 0.1), 0.22);
    for (let k = 0; k <= nP; k++) bar(P(k * dS, l, yd), P(k * dS, l, yt), 0.14);
    for (let k = 0; k < nP; k++) bar(k % 2 ? P(k * dS, l, yd + 0.1) : P(k * dS, l, yt - 0.12), k % 2 ? P((k + 1) * dS, l, yt - 0.12) : P((k + 1) * dS, l, yd + 0.1), 0.1); }
  for (let k = 0; k <= nP; k++) bar(P(k * dS, -hw, yt - 0.12), P(k * dS, hw, yt - 0.12), 0.1);
  // (the stair towers: four posts, a landing every 2.5 m, the stairs between them)
  for (const [s0, g] of [[0, o.ga], [L, o.gb]]) { const gy = Math.min(g, gY(...[P(s0, 0, 0)[0], P(s0, 0, 0)[2]])), sd = s0 ? 1 : -1, c0 = s0 + sd * 1.5;
    for (const [ds, dl] of [[-1.4, -1.5], [1.4, -1.5], [-1.4, 1.5], [1.4, 1.5]]) { const p = P(c0 + ds, dl, 0); B.box(p[0], gy - 0.2, p[2], 0.16, 0.16, yd - gy + 1.1, h, dk, dk); }
    for (let y = gy + 2.5; y < yd - 0.3; y += 2.5) { const p = P(c0, 0, 0); B.box(p[0], y - 0.12, p[2], 3.0, 2.9, 0.12, h, dk, dk); }
    { const p = P(c0, 0, 0); B.box(p[0], yd - 0.25, p[2], 3.0, 2.9, 0.25, h, dk, dk); } }
}
// Tribune 13 as built (the surface model): a block 114 m long and 12.9 m deep on the pit stop area's far side, its front
// 4.6 m high at the south-east end and 2.4 m at the north-west (the stop area climbs 5.8 m along it, the building 3.5 m),
// the old terraces rising behind it at 27 degrees to 8.5-9.6 m over the stop area, covered with solar panels in rows,
// the five stairways down through them; a walkway with a railing along the front of the terraces and along the top; its
// back a plain wall down to the ground behind (up to 13.5 m below the top: the ground falls away behind it); the ground
// floor's front glazed in bays (the Test & Performance Center inside).
function rwStandDraw(B, st, sY, gY) {
  const col = h => new THREE.Color(h), concL = col('#d2cfc9'), concD = col('#b4b1ab'), pv = col('#1e2a42'), pvF = col('#8f9bab'), glass = col('#2a3542'), frame = col('#9aa1a7'), rail = col('#a7acb1'), stair = col('#8d8a85'), back = col('#c6c3bd');
  const f0x = st.fx[0], f0z = st.fz[0], f1x = st.fx[1], f1z = st.fz[1], b0x = st.bx[0], b0z = st.bz[0], len = Math.hypot(f1x - f0x, f1z - f0z), ux = (f1x - f0x) / len, uz = (f1z - f0z) / len, dep = Math.hypot(b0x - f0x, b0z - f0z), vx = (b0x - f0x) / dep, vz = (b0z - f0z) / dep;
  const at = (t, v, y) => [f0x + ux * t + vx * v, y, f0z + uz * t + vz * v], lin = (A, t) => A[0] + (A[1] - A[0]) * t / len, smp = (A, t) => { const f = clamp(t / len, 0, 1) * (A.length - 1), k = Math.min(A.length - 2, Math.floor(f)); return A[k] + (A[k + 1] - A[k]) * (f - k); };
  const yF = t => lin(st.yf, t), yB = t => lin(st.yb, t), gF = t => Math.min(smp(st.gf, t), sY(...[at(t, -0.6, 0)[0], at(t, -0.6, 0)[2]])) - 0.3, gBk = t => Math.min(smp(st.gb, t), gY(...[at(t, dep + 0.6, 0)[0], at(t, dep + 0.6, 0)[2]])) - 0.3;
  const W1 = 1.4, W2 = dep - 0.7, NS = Math.max(8, Math.round(len / 2.5)), dT = len / NS, nOut = [-vx, 0, -vz], nIn = [vx, 0, vz], nUp = [0, 1, 0];
  const isVom = t => st.vom.some(c => Math.abs(t - c) < 1.3);
  for (let k = 0; k < NS; k++) { const t0 = k * dT, t1 = (k + 1) * dT, tm = (t0 + t1) / 2;
    // the front: concrete up to the walkway, the ground floor glazed in bays between piers
    B.quad(at(t0, 0, gF(t0)), at(t1, 0, gF(t1)), at(t1, 0, yF(t1)), at(t0, 0, yF(t0)), concL, nOut);
    const gt = Math.max(gF(t0), gF(t1)) + 0.3, ht = Math.min(2.6, yF(tm) - gt - 0.45);
    if (ht > 1.6 && tm > 1.5 && tm < len - 1.5) { const a = t0 + 0.35, b = t1 - 0.35; B.quad(at(a, -0.02, gt + 0.05), at(b, -0.02, gt + 0.05), at(b, -0.02, gt + ht), at(a, -0.02, gt + ht), glass, nOut);
      for (const tt of [a, b]) B.quad(at(tt - 0.05, -0.03, gt), at(tt + 0.05, -0.03, gt), at(tt + 0.05, -0.03, gt + ht + 0.05), at(tt - 0.05, -0.03, gt + ht + 0.05), frame, nOut); B.quad(at(a, -0.03, gt + ht), at(b, -0.03, gt + ht), at(b, -0.03, gt + ht + 0.08), at(a, -0.03, gt + ht + 0.08), frame, nOut); }
    // the walkway along the front of the terraces, its railing
    B.quad(at(t0, 0, yF(t0)), at(t1, 0, yF(t1)), at(t1, W1, yF(t1)), at(t0, W1, yF(t0)), concD, nUp);
    B.quad(at(t0, 0.05, yF(t0) + 1.05), at(t1, 0.05, yF(t1) + 1.05), at(t1, 0.05, yF(t1) + 1.1), at(t0, 0.05, yF(t0) + 1.1), rail, nOut);
    if (k % 2 === 0) B.box(...[at(t0, 0.05, 0)[0]], yF(t0), at(t0, 0.05, 0)[2], 0.05, 0.05, 1.1, Math.atan2(ux, uz), rail, rail);
    // the terraces: solar panels in rows on each step (0.8 m deep, 0.42 m high), a stairway's steps where one comes down
    const ns = Math.max(6, Math.round((W2 - W1) / 0.8)), dv = (W2 - W1) / ns;
    for (let r = 0; r < ns; r++) { const v0 = W1 + r * dv, v1 = v0 + dv, ya0 = yF(t0) + (yB(t0) - yF(t0)) * (r / ns), ya1 = yF(t1) + (yB(t1) - yF(t1)) * (r / ns), yb0 = yF(t0) + (yB(t0) - yF(t0)) * ((r + 1) / ns), yb1 = yF(t1) + (yB(t1) - yF(t1)) * ((r + 1) / ns);
      const sv = isVom(tm); B.quad(at(t0, v0, ya0), at(t1, v0, ya1), at(t1, v0, yb1), at(t0, v0, yb0), sv ? stair : concD, nOut);
      if (sv) { B.quad(at(t0, v0, yb0), at(t1, v0, yb1), at(t1, v1, yb1), at(t0, v1, yb0), stair, nUp); continue; }
      B.quad(at(t0 + 0.04, v0 + 0.02, yb0 - 0.02), at(t1 - 0.04, v0 + 0.02, yb1 - 0.02), at(t1 - 0.04, v1 - 0.06, yb1 + 0.16), at(t0 + 0.04, v1 - 0.06, yb0 + 0.16), pv, [-vx * 0.3, 1, -vz * 0.3]);
      B.quad(at(t0, v1 - 0.06, yb0 + 0.16), at(t1, v1 - 0.06, yb1 + 0.16), at(t1, v1, yb1), at(t0, v1, yb0), pvF, nOut); }
    // the top: a walkway, its railing, the back wall down to the ground behind
    B.quad(at(t0, W2, yB(t0)), at(t1, W2, yB(t1)), at(t1, dep, yB(t1)), at(t0, dep, yB(t0)), concD, nUp);
    B.quad(at(t0, dep, yB(t0)), at(t1, dep, yB(t1)), at(t1, dep, yB(t1) + 1.1), at(t0, dep, yB(t0) + 1.1), concL, nIn); B.quad(at(t0, dep - 0.2, yB(t0)), at(t1, dep - 0.2, yB(t1)), at(t1, dep - 0.2, yB(t1) + 1.1), at(t0, dep - 0.2, yB(t0) + 1.1), concL, nOut);
    B.quad(at(t0, dep - 0.2, yB(t0) + 1.1), at(t1, dep - 0.2, yB(t1) + 1.1), at(t1, dep, yB(t1) + 1.1), at(t0, dep, yB(t0) + 1.1), concD, nUp);
    B.quad(at(t0, dep, gBk(t0)), at(t1, dep, gBk(t1)), at(t1, dep, yB(t1)), at(t0, dep, yB(t0)), back, nIn);
    if (k % 3 === 1) { const yw = gBk(tm) + 2.2; if (yw + 1.4 < yB(tm) - 0.5) B.quad(at(tm - 0.8, dep + 0.02, yw), at(tm + 0.8, dep + 0.02, yw), at(tm + 0.8, dep + 0.02, yw + 1.3), at(tm - 0.8, dep + 0.02, yw + 1.3), glass, nIn); } }
  // the ends: from the ground up to the profile
  for (const [t, sg] of [[0, -1], [len, 1]]) { const n = [ux * sg, 0, uz * sg], gf = gF(t), gb = gBk(t), yf = yF(t), yb = yB(t), cs = concL;
    const prof = [[0, yf + 0.3], [W1, yf + 0.3], [W2, yb + 0.3], [dep, yb + 1.1]], ground = v => gf + (gb - gf) * clamp(v / dep, 0, 1);
    for (let j = 0; j + 1 < prof.length; j++) { const [va, ya] = prof[j], [vb, yb2] = prof[j + 1]; B.quad(at(t, va, ground(va)), at(t, vb, ground(vb)), at(t, vb, yb2), at(t, va, ya), cs, n); } }
}
