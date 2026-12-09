// ==== ROUND 85: A HIGHWAY'S SERVICE AND PARKING AREAS, AND ITS SECTIONS ====
// The map's service areas and parking areas by a course (the pack's sapa, from tools/sapa85_add.py: Japan's SA and PA, a
// German or Austrian Rastanlage, Raststation or Parkplatz, a French aire): each area's ground paved, a tall sign over it,
// and on the course's side it serves - Japan's left, the others' right - its boards: 1 km and 500 m before it and an
// arrow where its slip road leaves. And the sections a highway is told in (Korea's 콘존, Japan's IC間): the course
// from one node to the next - an interchange, a junction, a toll barrier, a service or parking area - named on the
// instruments as the car drives them, with how far it is to the next.
// (the areas by the course: each one's nearest course point, the side it is on, what it is called on its signs)
function rw85SaPa(T) {
  const C = T.real; if (!C || !C.hw84) return []; if (T.sa85) return T.sa85; const P = T.pts, n = rw85N(T), cc = rwCountryOf(C), out = T.sa85 = [];
  const nearest = (x, z) => { let bi = -1, bd = 1e18; for (let i = 0; i < n; i += 2) { const d = (P[i].x - x) ** 2 + (P[i].z - z) ** 2; if (d < bd) { bd = d; bi = i; } } return bi < 0 ? null : { i: bi, d: Math.sqrt(bd) }; };
  for (const A of C.sapa || []) { const X = A.x, Z = A.z; if (!X || !X.length) continue; let cx = 0, cz = 0; for (let k = 0; k < X.length; k++) { cx += X[k]; cz += Z[k]; } cx /= X.length; cz /= Z.length;
    const fc = nearest(cx, cz); if (!fc || fc.d > 420) continue; let lo = null, hi = null;
    for (let k = 0; k < X.length; k += Math.max(1, Math.floor(X.length / 24))) { const f = nearest(X[k], Z[k]); if (!f || f.d > 160) continue; const di = rw85Di(T, fc.i, f.i); if (!lo || di < lo.di) lo = { di, i: f.i }; if (!hi || di > hi.di) hi = { di, i: f.i }; }
    const p = P[fc.i], sd = rw85Lat(p, cx, cz) >= 0 ? 1 : -1, nm0 = String(A.nm || A.en || ''), jp = cc === 'JP';
    const kind = jp ? (/SA|サービス/.test(nm0) ? 'SA' : /PA|パーキング/.test(nm0) ? 'PA' : A.k === 'S' ? 'SA' : 'PA') : A.k === 'S' ? 'S' : 'P';
    const nm = (jp ? nm0.replace(/\s*[(（][^)）]*[)）]\s*$/, '') : nm0) || (kind === 'S' ? 'Rastanlage' : kind === 'P' ? 'Parkplatz' : kind);
    out.push({ A, cx, cz, i: fc.i, d: fc.d, a: lo ? lo.i : fc.i, b: hi ? hi.i : fc.i, sd, kind, nm, near: sd === (RW59_LHT.test(cc) ? 1 : -1) && fc.d < 200 }); }
  return out;
}
// the areas drawn (from rwProps): ground, a building where the map has none there, a fuel station's canopy at a service
// area, a tall sign; and the boards on the course for those on its side
function rw85SaPaDraw(ctx, H) {
  const { T, G, gY } = ctx, C = T.real, L = rw85SaPa(T); if (!L.length) return null; const P = T.pts, N = P.length, B = H.B, cc = (C.cc || '').toUpperCase(), jp = cc === 'JP', st = { areas: L.length, paved: 0, houses: 0, fuel: 0, signs: 0, boards: 0 };
  const col = h => new THREE.Color(h), asph = col('#55575a'), wall = col('#d9d4c8'), roofC = col('#6b6e72'), galv = col('#a3a8ab'), grey = col('#5f6366'), canopy = col('#efefe9'), stripe = col(jp ? '#0a7a46' : '#1a5ca8');
  const PV = [], PI = [];
  const inPoly = (X, Z, x, z) => { let c = false; for (let a = 0, b = X.length - 1; a < X.length; b = a++) if ((Z[a] > z) !== (Z[b] > z) && x < (X[b] - X[a]) * (z - Z[a]) / (Z[b] - Z[a]) + X[a]) c = !c; return c; };
  const bld = C.bld || [];
  for (const S of L) { const X = S.A.x, Z = S.A.z;
    if (X.length >= 4) {
      // (its ground: the outline paved, clear of the course and its edge)
      const ring = []; for (let k = 0; k < X.length - (X[0] === X[X.length - 1] && Z[0] === Z[Z.length - 1] ? 1 : 0); k++) ring.push(new THREE.Vector2(X[k], Z[k]));
      let tris = []; try { tris = THREE.ShapeUtils.triangulateShape(ring, []); } catch (e) { tris = []; }
      for (const t of tris) { const a = ring[t[0]], b = ring[t[1]], c = ring[t[2]], mx = (a.x + b.x + c.x) / 3, mz = (a.y + b.y + c.y) / 3, f = rw84Pt(T, mx, mz); if (f && f.d < f.p.w / 2 + 5) continue;
        const ys = [a, b, c].map(v => rw85Land(T, v.x, v.y)); if (ys.some(y => y < -1e8)) continue; const o = PV.length / 3; [a, b, c].forEach((v, k) => PV.push(v.x, ys[k] + 0.07, v.y)); PI.push(o, o + 2, o + 1); st.paved++; }
      // (no woods on it: the planting kept off its ground, every 14 m across it)
      if (H.keep) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < X.length; k++) { x0 = Math.min(x0, X[k]); x1 = Math.max(x1, X[k]); z0 = Math.min(z0, Z[k]); z1 = Math.max(z1, Z[k]); }
        for (let x = x0; x <= x1; x += 14) for (let z = z0; z <= z1; z += 14) if (inPoly(X, Z, x, z)) H.keep.add(x, z, { x, z, r: 9 }); }
      // (its rest house, where the map has no building in it: on the side away from the course; a service area's fuel
      // station between it and the way out)
      const has = bld.some(b => b && b.cx != null && inPoly(X, Z, b.cx, b.cz));
      const p = P[S.i], ox = Math.cos(p.h) * S.sd, oz = -Math.sin(p.h) * S.sd; let fx = S.cx, fz = S.cz; for (let k = 0; k < X.length; k++) { const u = (X[k] - S.cx) * ox + (Z[k] - S.cz) * oz; if (u > (fx - S.cx) * ox + (fz - S.cz) * oz) { fx = X[k]; fz = Z[k]; } }
      const hx = S.cx + (fx - S.cx) * 0.55, hz = S.cz + (fz - S.cz) * 0.55, gh = rw85Land(T, hx, hz);
      if (!has && gh > -1e8 && inPoly(X, Z, hx, hz)) { B.box(hx, gh, hz, 26, 12, 4.6, p.h, wall, roofC, gh); B.box(hx, gh + 4.6, hz, 27.5, 13.5, 0.5, p.h, roofC, roofC, gh + 4.6); B.box(hx + Math.sin(p.h) * 6.1, gh + 1.2, hz + Math.cos(p.h) * 6.1, 9, 0.15, 2.2, p.h, col('#7a96a6'), false, gh + 1.2); st.houses++; }
      if (S.kind === 'S' || S.kind === 'SA') { const qx = S.cx + (S.cx - hx) * 0.4 + Math.sin(p.h) * 25, qz = S.cz + (S.cz - hz) * 0.4 + Math.cos(p.h) * 25, gq = rw85Land(T, qx, qz);
        if (gq > -1e8 && inPoly(X, Z, qx, qz)) { const fr = rw84Pt(T, qx, qz); if (!fr || fr.d > fr.p.w / 2 + 12) { B.box(qx, gq + 5.2, qz, 22, 14, 0.7, p.h, canopy, canopy, gq + 5.2); B.box(qx, gq + 5.9, qz, 22.2, 14.2, 0.35, p.h, stripe, stripe, gq + 5.55);
          for (const u of [-7, 0, 7]) for (const v of [-3, 3]) { const cx2 = qx + Math.cos(p.h) * v + Math.sin(p.h) * u, cz2 = qz - Math.sin(p.h) * v + Math.cos(p.h) * u; B.box(cx2, gq, cz2, 0.4, 0.4, 5.2, p.h, galv, galv, gq); B.box(cx2 + Math.sin(p.h) * 1.4, gq, cz2 + Math.cos(p.h) * 1.4, 0.8, 0.5, 1.7, p.h, col('#d23a2a'), col('#d23a2a'), gq); }
          st.fuel++; } } } }
    // (its tall sign, inside it and near the course, over the course's level)
    { const p = P[S.i], ox = Math.cos(p.h) * S.sd, oz = -Math.sin(p.h) * S.sd, d0 = p.w / 2 + 14; let sx = p.x + ox * d0, sz = p.z + oz * d0; if (X.length >= 4 && !inPoly(X, Z, sx, sz)) { sx = S.cx + (p.x - S.cx) * 0.25; sz = S.cz + (p.z - S.cz) * 0.25; }
      const g0 = rw85Land(T, sx, sz) > -1e8 ? rw85Land(T, sx, sz) : gY(sx, sz), top = Math.max(g0 + 12, p.y + 9), F = rw85PaBoard(cc, S.kind, S.nm);
      B.box(sx, g0, sz, 0.5, 0.5, top - g0, p.h, galv, galv, g0 - 0.5); for (const sgn of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(F.w, F.h), new THREE.MeshLambertMaterial({ map: F.tex })); m.position.set(sx + Math.sin(p.h) * 0.3 * sgn, top + F.h / 2, sz + Math.cos(p.h) * 0.3 * sgn); m.rotation.set(0, p.h + (sgn > 0 ? 0 : Math.PI), 0); G.add(m); }
      B.box(sx, top, sz, F.w + 0.2, 0.5, F.h + 0.2, p.h, grey, grey, top); st.signs++; }
    // (its boards on the course, on the side it serves: 1 km and 500 m ahead of where its slip road leaves, and an arrow there)
    if (S.near) for (const [m, o] of [[1000, { dist: '1 km' }], [500, { dist: '500 m' }], [60, { arrow: S.sd > 0 ? 'left' : 'right' }]]) {
      const i = S.a - Math.round(m / STEP), loop = C.kind === 'loop', ii = loop ? ((i % rw85N(T)) + rw85N(T)) % rw85N(T) : i; if (ii < 2 || ii >= N - 2) continue; const q = P[ii];
      const F = rw84Board(cc, Object.assign({ ex: jp ? S.kind : 'P', dest: [S.nm] }, o)), sd = S.sd, deck = q.rwtu || q.tag === 'bridge' || q.wall; if (deck) continue;
      const Lt = sd * ((sd > 0 ? q.rl : q.rr) ? railLat(T, q) + 1.6 : q.w / 2 + 2.8 + rw85X(q, sd)), fx = Math.sin(q.h), fz = Math.cos(q.h), yR = roadSurfY(T, ii * STEP, sd * q.w / 2, q.w), yb = yR + 2.0;
      const sideP = l => [q.x + Math.cos(q.h) * l, q.z - Math.sin(q.h) * l], [cx2, cz2] = sideP(Lt + sd * F.w / 2);
      for (const u of [-0.35, 0.35]) { const [x, z] = sideP(Lt + sd * F.w / 2 + u * F.w), g = Math.min(gY(x, z), yR); B.box(x, g, z, 0.14, 0.14, yb + F.h - g - 0.1, q.h, galv, galv, g - 0.4); const f = rw84Pt(T, x, z); if (f && f.d < f.p.w / 2 + 6) (T.colAt[f.i] || (T.colAt[f.i] = [])).push({ i: f.i, x, z, r: 0.12, kind: 'post' }); }
      B.box(cx2, yb, cz2, F.w, 0.08, F.h, q.h, grey, grey, yb); const mm = new THREE.Mesh(new THREE.PlaneGeometry(F.w, F.h), new THREE.MeshLambertMaterial({ map: F.tex })); mm.position.set(cx2 - fx * 0.06, yb + F.h / 2, cz2 - fz * 0.06); mm.rotation.set(0, q.h + Math.PI, 0); G.add(mm); st.boards++; } }
  if (PI.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(PV, 3)); g.setIndex(PI); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: asph, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); m.receiveShadow = true; G.add(m); }
  return st;
}
// (an area's tall sign: Japan's green with SA or PA and its name, the others' blue with the parking P - a service area's
// a fuel pump beside it - and the name)
function rw85PaBoard(cc, kind, nm) {
  const key = 'rw85pa:' + cc + ':' + kind + ':' + nm; if (TEX[key]) return TEX[key]; const jp = cc === 'JP', [cv, g] = cnv(256, 256), F = RW84_FONT(cc);
  g.fillStyle = jp ? '#0a7a46' : '#1a5ca8'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(8, 8, 240, 240); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (jp) { g.font = '800 104px ' + F; g.fillText(kind, 128, 104); } else { g.font = '800 132px ' + F; g.fillText('P', kind === 'S' ? 98 : 128, 102); if (kind === 'S') { g.fillRect(170, 56, 34, 66); g.fillRect(204, 70, 12, 8); g.fillRect(212, 70, 6, 40); g.fillStyle = '#1a5ca8'; g.fillRect(176, 64, 22, 18); } }
  g.fillStyle = '#fff'; let sz = 40; g.font = '700 ' + sz + 'px ' + F; while (sz > 16 && g.measureText(nm).width > 220) { sz -= 2; g.font = '700 ' + sz + 'px ' + F; } g.fillText(nm.slice(0, 30), 128, 200);
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8; return TEX[key] = { tex, w: 3.2, h: 3.2 };
}
// ---- the sections: the course's nodes in order - its interchanges and junctions (the map's motorway junctions by it,
// each name once however many slip roads it has), its toll barriers, its service and parking areas - and the stretch of
// road from each to the next
function rw85Zones(T) {
  const C = T.real; if (!C || !C.hw84) return null; if (T.cz85 !== undefined) return T.cz85; const P = T.pts, n = rw85N(T), loop = colLP(T) > 0, cc = rwCountryOf(C), jp = cc === 'JP', nodes = [];
  const norm = s => String(s || '').trim().replace(/ジャンクション|ＪＣＴ/g, 'JCT').replace(/\s+/g, ' ');
  const add = (i, nm, kind) => { nm = norm(nm); if (!nm) return; const near = nodes.find(o => o.nm === nm && Math.abs(rw85Di(T, o.i, i)) * STEP < 1600); if (near) { if (rw85Di(T, near.i, i) < 0) near.i = i; if (kind === 'SA' || kind === 'PA') near.kind = kind; return; } nodes.push({ i, nm, kind }); };
  const nearSd = RW59_LHT.test(cc) ? 1 : -1;
  for (const q of C.sg || []) { if (q.k !== 'mj' && q.k !== 'toll' && q.k !== 'tgan') continue; const f = rw84Pt(T, q.x, q.z); if (!f || f.d > f.p.w / 2 + (q.k === 'mj' ? 25 : 3)) continue;
    if (q.k === 'mj' && f.d > f.p.w / 2 + 6 && rw85Lat(f.p, q.x, q.z) * nearSd < 0) continue; // (the other carriageway's: across the median from the course)
    let nm = q.nm || (q.rf ? (jp ? q.rf : 'Exit ' + q.rf) : ''); if (!nm) continue; let kind = q.k === 'mj' ? 'IC' : 'TB';
    if (/JCT|ＪＣＴ|ジャンクション|Kreuz|Dreieck|Knoten|Échangeur|Autobahnkreuz|Interchange/i.test(nm)) kind = 'JCT'; else if (/TB|料金所|Péage|Maut|Toll/i.test(nm) || q.k !== 'mj') kind = 'TB';
    else if (/Raststation|Rastanlage|Raststätte|サービスエリア|SA$/i.test(nm)) kind = 'SA'; else if (/Parkplatz|Rastplatz|Aire|パーキング|PA$/i.test(nm)) kind = 'PA'; // (a rest area's own exit, the map's junction named for it)
    if (jp) nm = nm.replace(/(出口|入口|出入口)$/, ''); add(f.i, nm, kind); }
  for (const S of rw85SaPa(T)) if (S.near || S.d < 20) add(S.a, S.nm, jp ? S.kind : S.kind === 'S' ? 'SA' : 'PA'); // (those on the course's side, or on it)
  nodes.sort((a, b) => a.i - b.i); const ref = (() => { const p = P[T.startIdx || 0], wi = C.r && C.r.w ? C.r.w[p.rwv] : -1, W = wi != null && wi >= 0 ? (C.ways || [])[wi] : null; return W && W.t ? String(W.t.ref || '').split(';')[0] : ''; })();
  return T.cz85 = nodes.length >= 2 ? { nodes, ref, loop, n } : null;
}
// (the section the car is in at course point i: the last node passed, the next, and how far on that is)
function rw85ZoneAt(T, i) { const Z = rw85Zones(T); if (!Z) return null; const n = Z.n, N = Z.nodes, j = Z.loop ? ((i % n) + n) % n : clamp(i, 0, n - 1);
  let k = -1; for (let q = 0; q < N.length; q++) if (N[q].i <= j) k = q; const a = k >= 0 ? N[k] : Z.loop ? N[N.length - 1] : null, b = k + 1 < N.length ? N[k + 1] : Z.loop ? N[0] : null; if (!b) return { a, b: null, m: 0, no: k + 1, ref: Z.ref };
  let d = b.i - j; if (d < 0) d += n; return { a, b, m: d * STEP, no: (k + 1) % N.length + 1, ref: Z.ref }; }
// (on the instruments: "C1 · 汐留 IC → 銀座 IC 1.2 km", under the clock)
function rw85ZoneHud(T) { if (!T || !T.real || !T.real.hw84) { const e = document.getElementById('czTag'); if (e && !e.hidden) e.hidden = true; return; }
  let el = document.getElementById('czTag'); if (!el) { const fb = document.getElementById('fbTag'); if (!fb) return; el = document.createElement('div'); el.id = 'czTag'; el.className = 'cztag'; fb.after(el); }
  const z = rw85ZoneAt(T, Math.round(G.prog || 0)); if (!z || !z.b) { if (!el.hidden) el.hidden = true; return; }
  const tag = o => o ? o.nm + (o.kind && !o.nm.includes(o.kind) ? ' ' + o.kind : '') : '', m = z.m, dist = m >= 995 ? (m / 1000).toFixed(1) + ' km' : Math.max(0, Math.round(m / 10) * 10) + ' m';
  const s = (z.ref ? z.ref + ' · ' : '') + (z.a ? tag(z.a) + ' → ' : '→ ') + tag(z.b) + '  ' + dist; if (el._t !== s) { el._t = s; el.textContent = s; } if (el.hidden) el.hidden = false; }
// ---- toll gates on the slip roads (Japan's entrances, a German or French slip road's barrier): the map's booths on a
// slip road off the course, gathered within 30 m, drawn across it at its own height - islands either side and between its
// lanes, each with its booth, under a canopy; in Japan the ETC lane's purple board on its front
function rw85RampTolls(ctx, H) {
  const { T, G, gY } = ctx, C = T.real; if (!C || !C.hw84) return null; const B = H.B, cc = (C.cc || '').toUpperCase(), jp = cc === 'JP', st = { gates: 0, booths: 0 };
  const col = h => new THREE.Color(h), conc = col('#c3beb4'), boothC = col('#d8d6cf'), roof = col('#e8e8e4'), glass = col('#5e7e8e'), etc = col('#6a2c8e');
  const links = (C.net || []).filter(L => !L.own && !L.foot && /_link$/.test(L.hw || '') && L.x && L.x.length > 1), gates = [];
  for (const q of C.sg || []) { if (q.k !== 'toll') continue; const f = rw84Pt(T, q.x, q.z); if (f && f.d < f.p.w / 2 + 1) continue; // (the course's own plaza: round 84's)
    let best = null; for (const L of links) { const cum = rw85Cum(L); for (let k = 0; k + 1 < L.x.length; k++) { const ax = L.x[k], az = L.z[k], dx = L.x[k + 1] - ax, dz = L.z[k + 1] - az, l2 = dx * dx + dz * dz; if (!l2) continue; const t = clamp(((q.x - ax) * dx + (q.z - az) * dz) / l2, 0, 1), d = Math.hypot(q.x - ax - dx * t, q.z - az - dz * t); if (d < 3 && (!best || d < best.d)) best = { L, s: cum[k] + t * Math.sqrt(l2), d }; } }
    if (!best || (best.L.clip85 && rw85Clipped(best.L, best.s))) continue; const g = gates.find(o => o.L === best.L && Math.abs(o.s - best.s) < 30); if (g) { g.n++; g.s = (g.s * (g.n - 1) + best.s) / g.n; } else gates.push({ L: best.L, s: best.s, n: 1, nm: q.nm }); }
  for (const g of gates) { const L = g.L, cum = rw85Cum(L), [x, z, h] = rw85At(L, cum, g.s), y0 = L.y ? rw84Ys(L, cum, g.s) : gY(x, z); if (!(y0 > -1e8)) continue;
    const W = Math.max(3.5, L.w || 5), nl = Math.max(1, Math.round(W / 3.4)), lw = W / nl, lx = Math.cos(h), lz = -Math.sin(h), fx = Math.sin(h), fz = Math.cos(h), roofY = y0 + 5.4;
    B.box(x, roofY, z, W + 3.2, 12, 0.8, h, roof, roof, roofY); // (the canopy)
    for (let k = 0; k <= nl; k++) { const l = -W / 2 - 0.8 + k * (lw + 1.6 / Math.max(1, nl)), ix = x + lx * l, iz = z + lz * l;
      B.box(ix, y0, iz, 1.0, 13, 0.25, h, conc, conc, y0 - 0.2); B.box(ix, y0 + 0.25, iz, 1.2, 2.3, 2.5, h, boothC, roof, y0 + 0.25); B.box(ix, y0 + 1.2, iz, 1.24, 1.5, 1.0, h, glass, false, y0 + 1.2);
      for (const u of [-4.5, 4.5]) B.cyl(ix + fx * u, y0 + 0.25, iz + fz * u, 0.2, roofY - y0 - 0.25, 8, conc, false, y0); st.booths++; }
    if (jp) { const ex = x - fx * 6.1, ez = z - fz * 6.1; B.box(ex, roofY - 0.9, ez, Math.min(2.6, lw * 0.8), 0.12, 0.8, h, etc, etc, roofY - 0.9); } // (the ETC lane's board, purple)
    st.gates++; { const f = rw84Pt(T, x, z); if ((st.at || (st.at = [])).length < 20) st.at.push([Math.round(x), Math.round(y0), Math.round(z), f ? f.i : -1, f ? Math.round(f.d) : -1]); } }
  return st;
}
