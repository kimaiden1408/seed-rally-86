const W86LC = (() => { const c = h => new THREE.Color(h); return { house: [c('#d8d2c4'), c('#c9c2b4'), c('#e2ddd2'), c('#b9b2a5'), c('#cfc6b6'), c('#e8e6e0')], roofH: [c('#5d5a57'), c('#4f5560'), c('#6e5a4c'), c('#7b7a76'), c('#3f4650')],
  apt: [c('#e4e0d8'), c('#d6d0c4'), c('#cfc9bd'), c('#e9e5dc'), c('#c4bdb0')], conc: [c('#c8c5be'), c('#b5b3ae'), c('#d4d1c9'), c('#a7a6a3'), c('#cfcac0'), c('#bfc3c6')], roofC: [c('#9a9892'), c('#a9a69f'), c('#8b8a86'), c('#b3b0a8')],
  tall: [c('#93a1ae'), c('#8593a2'), c('#a9b3bd'), c('#7a8a9b'), c('#b7bcc0')], shed: [c('#9a978f'), c('#8f9496'), c('#a7a49b')], unit: c('#c9c7c1'), ground: [c('#9a9790'), c('#928f88'), c('#a09c94'), c('#8c8a84')],
  rail: c('#7e766c'), steel: c('#5b5752'), wa: c('#55707e'), lineW: c('#dcdcd6'), lineY: c('#d9a92e') }; })();
// The land along the network (round 88: as the course's land is drawn): each building's walls carry their rows of
// windows as the course's buildings do (rwWinMat: a house's, a block of flats', an office's band, a tower's glass, a
// shed's strip under its eaves - by the map's kind and its height), a house's roof pitched over its outline, a block's
// flat roof with its plant room on top; the ground the land's own grain (landDetailShader); the streets the course's
// asphalt with their lines; the railways' ballast and rails; the water level in its banks.
function w86LandSquare(W, q, TS) {
  const t = { g: new THREE.Group() }, T = W.T, C = T.real, F = W.fr, x0 = q.a * TS, z0 = q.b * TS, B = w86Baker(), Cc = W86LC, keep = (typeof RW_COR !== 'undefined' ? RW_COR : 330) - 15, UP = [0, 1, 0];
  B.ext('bld', 3);
  const toC = (X, Z) => [X * F.K + F.OX, Z * F.K + F.OZ], ring = (A, o) => { const P = []; let x = 0, z = 0; for (let k = o; k + 1 < A.length; k += 2) { x += A[k]; z += A[k + 1]; P.push(toC(x0 + x / 10, z0 + z / 10)); } return P; };
  // (the ground: GSI's heights every 16 m over the square - none on the water - its cells drawn where all four corners
  // have one, outside the course's corridor; what stands on it stands at its height, the far land's where it has none)
  const gd = q.gd, GN = 51, GS = 16, gAt = (i, j) => { const v = gd ? gd[j * GN + i] : -32768; return v === -32768 ? null : v / 10 - F.Y0; };
  const land = (x, z) => { if (gd) { const X = ((x - F.OX) / F.K - x0) / GS, Z = ((z - F.OZ) / F.K - z0) / GS, i = Math.floor(X), j = Math.floor(Z); if (i >= 0 && j >= 0 && i < GN - 1 && j < GN - 1) { const a = gAt(i, j), b = gAt(i + 1, j), c2 = gAt(i, j + 1), d = gAt(i + 1, j + 1); if (a !== null && b !== null && c2 !== null && d !== null) { const u = X - i, v = Z - j; return (a * (1 - u) + b * u) * (1 - v) + (c2 * (1 - u) + d * u) * v; } } } return rwNat(C, x, z); };
  const inCourse = (x, z) => { const p = rw84Pt(T, x, z); return !!p && p.d < keep; };
  if (gd) for (let j = 0; j + 1 < GN; j++) for (let i = 0; i + 1 < GN; i++) { const a = gAt(i, j), b = gAt(i + 1, j), c2 = gAt(i, j + 1), d = gAt(i + 1, j + 1); if (a === null || b === null || c2 === null || d === null) continue;
    const P0 = toC(x0 + i * GS, z0 + j * GS), P1 = toC(x0 + (i + 1) * GS, z0 + (j + 1) * GS); if (inCourse((P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2)) continue; const u = hash2(q.a * 64 + i, q.b * 64 + j, 861), col = Cc.ground[Math.floor(u * 4) % 4];
    B.quad('ground', [P0[0], a, P0[1]], [P0[0], c2, P1[1]], [P1[0], d, P1[1]], [P1[0], b, P0[1]], col, null, null, UP); }
  const car = G.car, far2 = W86L.small * W86L.small;
  // (the buildings: walls from a metre under the land to the eaves, each wall's corners their place in its rows of windows -
  // bays along it, storeys up it, the storeys and the style - and the roof)
  const NW = [0, 0, 0];
  for (const b of q.bld || []) { const kind = b[0], h = b[1] / 2; let P = ring(b, 2); if (P.length > 3 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 0.05) P = P.slice(0, -1); if (P.length < 3) continue;
    let cx = 0, cz = 0; for (const p of P) { cx += p[0]; cz += p[1]; } cx /= P.length; cz /= P.length;
    if (inCourse(cx, cz) || W.near(cx, cz, 0.5)) continue; if (kind === 3101 && h < 9 && car && (cx - car.x) ** 2 + (cz - car.z) ** 2 > far2 * 4) continue;
    const g = land(cx, cz), u = hash2(Math.round(cx), Math.round(cz), 86), u2 = hash2(Math.round(cz), Math.round(cx), 87), y0 = g - 1, y1 = g + h; let wc, rc, sty, bay, sto;
    if (kind === 3101 && h < 9) { wc = Cc.house[Math.floor(u * 6) % 6]; rc = Cc.roofH[Math.floor(u2 * 5) % 5]; sty = 0; bay = 2.6; sto = 2.9; }
    else if (kind === 3101) { wc = Cc.apt[Math.floor(u * 5) % 5]; rc = Cc.roofC[Math.floor(u2 * 4) % 4]; sty = u2 < 0.3 ? 1 : 0; bay = 3.1; sto = 2.95; }
    else if (kind === 3103 || h > 40) { wc = Cc.tall[Math.floor(u * 5) % 5]; rc = Cc.roofC[Math.floor(u2 * 4) % 4]; sty = u2 < 0.5 ? 7 : 2; bay = 3.6; sto = 3.8; }
    else if (kind === 3111 || kind === 3112) { wc = Cc.shed[Math.floor(u * 3) % 3]; rc = wc; sty = u2 < 0.5 ? 3 : 8; bay = 5; sto = Math.max(3, h); }
    else { wc = (u2 < 0.4 ? Cc.apt : Cc.conc)[Math.floor(u * 5) % 5]; rc = Cc.roofC[Math.floor(u2 * 4) % 4]; sty = u2 < 0.4 ? 0 : u2 < 0.78 ? 2 : 1; bay = sty === 2 ? 3.6 : 3.1; sto = sty === 2 ? 3.6 : 3.0; }
    const nf = Math.max(1, Math.floor(h / sto + 0.25)), zz = nf + 100 * sty;
    // (the ring turned so its walls face out: counter-clockwise seen from above in the frame - x east, z south)
    let ar = 0; for (let k = 0; k < P.length; k++) { const a = P[k], bb = P[(k + 1) % P.length]; ar += a[0] * bb[1] - bb[0] * a[1]; } if (ar > 0) P.reverse();
    // (a house's pitched roof: over a four-cornered outline, its ridge along the longer way, the gables' walls up to it)
    const pitch = kind === 3101 && h < 9 && P.length === 4 && Math.abs(ar) < 400;
    for (let k = 0; k < P.length; k++) { const a = P[k], bb = P[(k + 1) % P.length], L = Math.hypot(bb[0] - a[0], bb[1] - a[1]), sh = 0.86 + 0.14 * Math.abs(Math.sin(Math.atan2(bb[0] - a[0], bb[1] - a[1]) + 0.6)), col = wc.clone().multiplyScalar(sh);
      const nb = L < 1.4 ? 0 : Math.max(1, Math.round(L / bay)), wz = nb ? zz : 0, ya = (y0 - g) / sto, yt = (y1 - g) / sto;
      B.quad('bld', [a[0], y0, a[1]], [bb[0], y0, bb[1]], [bb[0], y1, bb[1]], [a[0], y1, a[1]], col, null, [[0, ya, wz], [nb, ya, wz], [nb, yt, wz], [0, yt, wz]], [a[1] - bb[1], 0, bb[0] - a[0]]); }
    if (pitch) { const e = k => Math.hypot(P[(k + 1) % 4][0] - P[k][0], P[(k + 1) % 4][1] - P[k][1]), long0 = e(0) + e(2) >= e(1) + e(3), s0 = long0 ? 1 : 0; // (the short sides: s0 and s0 + 2)
      const mid = k => [(P[k][0] + P[(k + 1) % 4][0]) / 2, (P[k][1] + P[(k + 1) % 4][1]) / 2], sw = (e(s0) + e(s0 + 2)) / 2, rh = clamp(sw * 0.3, 0.8, 2.6), M0 = mid(s0), M1 = mid(s0 + 2);
      const A0 = P[s0], A1 = P[(s0 + 1) % 4], A2 = P[(s0 + 2) % 4], A3 = P[(s0 + 3) % 4], yr = y1 + rh, rcol = rc;
      // (the two slopes, over the long sides; the gables, the walls' colour, over the short ones)
      B.quad('bld', [A1[0], y1, A1[1]], [A2[0], y1, A2[1]], [M1[0], yr, M1[1]], [M0[0], yr, M0[1]], rcol, null, null, UP);
      B.quad('bld', [A3[0], y1, A3[1]], [A0[0], y1, A0[1]], [M0[0], yr, M0[1]], [M1[0], yr, M1[1]], rcol, null, null, UP);
      for (const [p, q2, M] of [[A0, A1, M0], [A2, A3, M1]]) B.tri('bld', [p[0], y1, p[1]], [q2[0], y1, q2[1]], [M[0], yr, M[1]], wc, null, null, [p[1] - q2[1], 0, q2[0] - p[0]]); continue; }
    const tri = THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []); for (const f of tri) { const A2 = P[f[0]], B2 = P[f[1]], C2 = P[f[2]]; B.tri('bld', [A2[0], y1, A2[1]], [B2[0], y1, B2[1]], [C2[0], y1, C2[1]], rc, null, null, UP); }
    // (a block's plant room or water tank on its flat roof)
    if (h >= 9 && Math.abs(ar) > 500 && u < 0.6) { let inside = false; for (let a = 0, bb = P.length - 1; a < P.length; bb = a++) if ((P[a][1] > cz) !== (P[bb][1] > cz) && cx < (P[bb][0] - P[a][0]) * (cz - P[a][1]) / (P[bb][1] - P[a][1] || 1e-9) + P[a][0]) inside = !inside;
      if (inside) { const s = clamp(Math.sqrt(Math.abs(ar) / 2) * 0.18, 2.5, 6), hh = 2.2 + u2 * 1.2, hd = Math.atan2(P[1][0] - P[0][0], P[1][1] - P[0][1]); B.box('bld', cx, y1, cz, s, s * (0.7 + 0.5 * u2), hh, hd, Cc.unit); } } }
  // (the streets: the course's asphalt laid on the land in stretches of 20 m at most, its lines where a street is wide
  // enough; the railways' ballast and rails)
  const strip = (P, w, lift, fn) => { let s = 0; for (let k = 0; k + 1 < P.length; k++) { const a = P[k], bb = P[k + 1], L = Math.hypot(bb[0] - a[0], bb[1] - a[1]); if (L < 0.2) continue; const m = Math.max(1, Math.ceil(L / 20)), nx = -(bb[1] - a[1]) / L, nz = (bb[0] - a[0]) / L;
      for (let j = 0; j < m; j++) { const f0 = j / m, f1 = (j + 1) / m, p0 = [a[0] + (bb[0] - a[0]) * f0, a[1] + (bb[1] - a[1]) * f0], p1 = [a[0] + (bb[0] - a[0]) * f1, a[1] + (bb[1] - a[1]) * f1], sa = s + L * f0, sb = s + L * f1;
        if (inCourse((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)) continue; fn(p0, p1, land(p0[0], p0[1]) + lift, land(p1[0], p1[1]) + lift, nx, nz, sa, sb); } s += L; } };
  const lay = (nm, p0, p1, ya, yb, nx, nz, l0, l1, col, uv) => B.quad(nm, [p0[0] + nx * l0, ya, p0[1] + nz * l0], [p1[0] + nx * l0, yb, p1[1] + nz * l0], [p1[0] + nx * l1, yb, p1[1] + nz * l1], [p0[0] + nx * l1, ya, p0[1] + nz * l1], col, uv, null, UP);
  for (const r of q.rd || []) { const w = Math.min(30, r[0] / 10), P = ring(r, 1);
    strip(P, w, 0.06, (p0, p1, ya, yb, nx, nz, sa, sb) => { lay('street', p0, p1, ya, yb, nx, nz, -w / 2, w / 2, Cc.lineW, [1, sa / 14, 1, sb / 14, 0, sb / 14, 0, sa / 14]);
      if (w >= 5.5) for (const sd of [1, -1]) lay('flat', p0, p1, ya + 0.012, yb + 0.012, nx, nz, sd * (w / 2 - 0.36), sd * (w / 2 - 0.24), Cc.lineW);
      if (w >= 7) { const per = 10, on = 5; for (let u = Math.floor(sa / per) * per; u < sb; u += per) { const a = Math.max(sa, u), b = Math.min(sb, u + on); if (b <= a) continue; const fa = (a - sa) / (sb - sa), fb = (b - sa) / (sb - sa), q0 = [p0[0] + (p1[0] - p0[0]) * fa, p0[1] + (p1[1] - p0[1]) * fa], q1 = [p0[0] + (p1[0] - p0[0]) * fb, p0[1] + (p1[1] - p0[1]) * fb]; lay('flat', q0, q1, ya + (yb - ya) * fa + 0.012, ya + (yb - ya) * fb + 0.012, nx, nz, -0.06, 0.06, w >= 12 ? Cc.lineY : Cc.lineW); } } }); }
  for (const r of q.rl || []) if (!r[0]) { const P = ring(r, 1); strip(P, 3.6, 0.08, (p0, p1, ya, yb, nx, nz) => { lay('flat', p0, p1, ya, yb, nx, nz, -1.8, 1.8, Cc.rail); for (const l of [-0.57, 0.49]) lay('flat', p0, p1, ya + 0.16, yb + 0.16, nx, nz, l, l + 0.08, Cc.steel); }); }
  for (const w of q.wa || []) { const P = ring(w, 0); if (P.length < 3) continue; let lo = 1e9, cx = 0, cz = 0; for (const p of P) { lo = Math.min(lo, land(p[0], p[1])); cx += p[0]; cz += p[1]; } cx /= P.length; cz /= P.length; if (inCourse(cx, cz)) continue; const y = lo + 0.1;
    const tri = THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []); for (const f of tri) { const A2 = P[f[0]], B2 = P[f[1]], C2 = P[f[2]]; B.tri('water', [A2[0], y, A2[1]], [B2[0], y, B2[1]], [C2[0], y, C2[1]], Cc.wa, null, null, UP); } }
  const M = W.materials();
  { const m = B.mesh('ground', M.ground); if (m) { const n = m.geometry.attributes.position.count, A = new Uint8Array(n * 4); for (let k = 0; k < n; k++) { A[k * 4 + 1] = 80; A[k * 4 + 2] = 150; } m.geometry.setAttribute('aGK', new THREE.BufferAttribute(A, 4, true)); m.receiveShadow = true; m.userData.rw = 'w86land'; t.g.add(m); } }
  { const m = B.mesh('bld', M.bld, { x: 'aWn' }); if (m) { m.receiveShadow = true; m.castShadow = false; m.userData.rw = 'w86land'; t.g.add(m); } }
  for (const [nm, mat] of [['street', M.street], ['flat', M.flat], ['water', M.water]]) { const m = B.mesh(nm, mat, nm === 'street' ? { col: false } : null); if (m) { m.receiveShadow = true; m.userData.rw = 'w86land'; t.g.add(m); } }
  W.root.add(t.g); return t;
}
