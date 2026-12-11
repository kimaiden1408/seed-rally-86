// ---- the drawing (round 88: as the course is drawn) ----
// The network's roads are drawn as the course's are, not plainer. The asphalt is the course's own: its texture, its
// relief on the highest setting, and the day's layers on it (wet, puddles) as the course's side roads carry them
// (spurLay). The paint is the course's too. Each road is built as the Shuto builds it:
// - on a viaduct: the concrete parapet's safety shape on each edge over the deck's fascia, the slab's underside and its
//   girders (steel plate girders or a concrete box, by route), on piers every 32 m - a T-headed column, or a portal frame
//   where the deck is wide or a road runs under its middle - the concrete weathered, streaked where the rain runs down
//   it; lamps on the parapet every 40 m with their glow after dark, a delineator on it every 20 m;
// - in a tunnel: the walkways, the walls' panels, the roof, the lamps' unbroken lines, a hydrant every 50 m and an exit
//   sign every 200 m, each portal's head wall round its mouth;
// - on the ground: the walls up out of a cutting or down to the land.
// Before each diverge a gantry carries a board for each way on: the route's number and name, or the exit's name. The
// toll plazas have their canopy, islands (solid) and booths; each gore is hatched; each cushion is a row of drums. Each
// road is drawn in runs whose points are shared, so it is shaded smoothly round a bend.
const W86D = { lamp: 40, deli: 20, gan: 180, slab: 0.35, gI: 1.6, gB: 2.0, hi: 2.2, sc: 4, pier: 32, tun: 5.4,
  par: [[0, 0], [0, 0.1], [0.12, 0.4], [0.17, 1.05], [0.42, 1.05]], near: { high: 700, medium: 520, low: 380, vlow: 260 } };
const W86COL = (() => { const c = h => new THREE.Color(h); return { wh: c('#e8e8e2'), yel: c('#e9b827'), ylw: c('#f2c414'), blk: c('#1d1d1d'), red: c('#c8202a'), wht: c('#f2f2ee'), green: c('#1f6b43'),
  parF: c('#cfccc4'), parT: c('#dedbd3'), parB: c('#bcb8b0'), fas: c('#c2beb6'), slab: c('#8d8a84'), boxC: c('#b4b0a8'), wallG: c('#aeaaa1'), cut: c('#b9b5ab'), pier: c('#c0bcb3'), foot: c('#a29e95'),
  stG: c('#93a099'), stGd: c('#7b8781'), galv: c('#a3a8ab'), grey: c('#5f6366'), head: c('#d9d6cc'), lens: c('#fff1d6'), tl: c('#fff4dc'), panel: c('#ebe6d8'), tunU: c('#8a8883'), roof: c('#5e5d59'), kerb: c('#c4c0b6'),
  deliW: c('#f4f4ef'), deliO: c('#f08a1c'), hyd: c('#c42a24'), exitG: c('#38e08a'), booth: c('#d8d6cf'), glass: c('#5e7e8e'), canopy: c('#ecebe6'), island: c('#cdc8be'), etc: c('#7a4fb0') }; })();
// (the concrete's face, a texture of 4 m by 4 m: the pour's mottling, streaks where the rain runs down from the top, the
// formwork's joints faint across it, a fine grain - near white, the colour is the part's own)
function w86ConcTex() {
  if (TEX.w86conc) return TEX.w86conc; const S = 256, [c, g] = cnv(S, S), R = mulberry32(8611);
  g.fillStyle = '#e6e4e0'; g.fillRect(0, 0, S, S);
  for (let k = 0; k < 80; k++) { const x = R() * S, y = R() * S, r = 10 + R() * 54, dk = R() < 0.55;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); gr.addColorStop(0, dk ? 'rgba(70,68,64,0.11)' : 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
  for (let k = 0; k < 54; k++) { const x0 = R() * S, y0 = R() * S, L = 30 + R() * 140, w = 1 + R() * 3, a0 = 0.05 + R() * 0.1;
    for (let j = 0; j < L; j += 2) { const a = a0 * (1 - j / L), x = x0 + Math.sin((y0 + j) * 0.05 + k) * 1.5; g.fillStyle = 'rgba(58,56,52,' + a.toFixed(3) + ')'; g.fillRect(((x % S) + S) % S, (y0 + j) % S, w, 2); } }
  g.fillStyle = 'rgba(70,68,64,0.10)'; for (const y of [0, 128]) g.fillRect(0, y, S, 2);
  const id = g.getImageData(0, 0, S, S), d = id.data; for (let k = 0; k < d.length; k += 4) { const n = (R() - 0.5) * 20; d[k] = clamp(d[k] + n, 0, 255); d[k + 1] = clamp(d[k + 1] + n, 0, 255); d[k + 2] = clamp(d[k + 2] + n, 0, 255); } g.putImageData(id, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return TEX.w86conc = t;
}
// (a tunnel's walls, a texture 4 m along by the tunnel's 6.4 m height: the panels below 3.2 m, a metre square with their
// joints dark between them; above, bare concrete; near white, the colour is the part's own)
function w86TunTex() {
  if (TEX.w86tun) return TEX.w86tun; const W = 128, H = 256, [c, g] = cnv(W, H), R = mulberry32(7717), py = y => H - y / 6.4 * H;
  g.fillStyle = '#f2f1ee'; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 40; k++) { const x = R() * W, y = R() * H * 0.5, r = 6 + R() * 26; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(60,58,54,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.fillStyle = 'rgba(40,40,40,0.55)'; for (let x = 0; x < W; x += 32) g.fillRect(x, py(3.2), 2, py(0) - py(3.2)); for (let m = 0.2; m <= 3.21; m += 1.0) g.fillRect(0, py(m) - 1, W, 2);
  g.fillStyle = 'rgba(30,30,30,0.18)'; g.fillRect(0, py(0.2), W, py(0) - py(0.2));
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; return TEX.w86tun = t;
}
const W86Z8 = [0, 0, 0, 0, 0, 0, 0, 0];
function w86Nrm(a, b, c) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; }
function w86Dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
// The network's baker: faces gathered by material, each corner its place, colour, texture's place and any extra figures
// a material wants (the road's place across it; a building wall's place in its rows of windows).
function w86Baker() {
  const P = {}, get = nm => P[nm] || (P[nm] = { p: [], c: [], u: [], i: [], x: null, xn: 0 });
  return {
    P,
    ext(nm, n) { const A = get(nm); if (!A.xn) { A.xn = n; A.x = []; } },
    v(nm, p, col, u, v, x) { const A = get(nm), o = A.p.length / 3; A.p.push(p[0], p[1], p[2]); A.c.push(col.r, col.g, col.b); A.u.push(u, v); if (A.xn) for (let q = 0; q < A.xn; q++) A.x.push(x ? x[q] : 0); return o; },
    // (a face of four corners, its front turned toward nrm where one is given)
    quad(nm, a, b, c2, d, col, uv, xs, nrm) { const u = uv || W86Z8; let o = [this.v(nm, a, col, u[0], u[1], xs && xs[0]), this.v(nm, b, col, u[2], u[3], xs && xs[1]), this.v(nm, c2, col, u[4], u[5], xs && xs[2]), this.v(nm, d, col, u[6], u[7], xs && xs[3])];
      if (nrm && w86Dot(w86Nrm(a, b, c2), nrm) < 0) o = [o[0], o[3], o[2], o[1]]; get(nm).i.push(o[0], o[1], o[2], o[0], o[2], o[3]); },
    tri(nm, a, b, c2, col, uv, xs, nrm) { const u = uv || W86Z8; let o = [this.v(nm, a, col, u[0], u[1], xs && xs[0]), this.v(nm, b, col, u[2], u[3], xs && xs[1]), this.v(nm, c2, col, u[4], u[5], xs && xs[2])];
      if (nrm && w86Dot(w86Nrm(a, b, c2), nrm) < 0) o = [o[0], o[2], o[1]]; get(nm).i.push(o[0], o[1], o[2]); },
    // (a band along a run's points q = 0..m-1: its corners A(q) and Bq(q), drawn over each stretch q..q+1 where on(q);
    // the corners shared along it, so it is shaded smoothly round a bend; its front toward up where that is given; its
    // colour col or col(q); its texture's places ua(q), ub(q); any extra figures xa(q), xb(q))
    band(nm, m, A, Bq, col, on, ua, ub, xa, xb, up) {
      const I = get(nm).i, cf = typeof col === 'function'; let pa = -1, pb = -1, prev = false, flip = null, a0 = null;
      for (let q = 0; q + 1 < m; q++) { if (on && !on(q)) { prev = false; continue; }
        if (!prev) { const a = A(q), b = Bq(q), cc = cf ? col(q) : col, u1 = ua ? ua(q) : W86Z8, u2 = ub ? ub(q) : W86Z8; pa = this.v(nm, a, cc, u1[0], u1[1], xa && xa(q)); pb = this.v(nm, b, cc, u2[0], u2[1], xb && xb(q)); a0 = a; }
        const a2 = A(q + 1), b2 = Bq(q + 1), cc = cf ? col(q + 1) : col, u1 = ua ? ua(q + 1) : W86Z8, u2 = ub ? ub(q + 1) : W86Z8, na = this.v(nm, a2, cc, u1[0], u1[1], xa && xa(q + 1)), nb = this.v(nm, b2, cc, u2[0], u2[1], xb && xb(q + 1));
        if (flip === null) flip = up ? w86Dot(w86Nrm(a0, a2, b2), up) < 0 : false;
        if (!flip) I.push(pa, na, nb, pa, nb, pb); else I.push(pa, nb, na, pa, pb, nb);
        pa = na; pb = nb; prev = true; a0 = a2; } },
    // (a box w across and d along, hgt tall from y, turned to heading h; each face turned out, its texture in metres over sc)
    box(nm, x, y, z, w, d, hgt, h, col, top, sc) { this.tbox(nm, x, y, z, w, d, w, d, hgt, h, col, top, sc); },
    // (the same tapering: w0 by d0 at its foot, w1 by d1 at its top)
    tbox(nm, x, y, z, w0, d0, w1, d1, hgt, h, col, top, sc) { const cx = Math.cos(h), sx = Math.sin(h), s = sc || W86D.sc, P8 = [];
      for (const [u, v, yy] of [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]) { const lx = u * (yy ? w1 : w0) / 2, lz = v * (yy ? d1 : d0) / 2; P8.push([x + lx * cx + lz * sx, y + yy * hgt, z - lx * sx + lz * cx]); }
      const mid = [x, y + hgt / 2, z];
      for (const [a, b, c2, e, k] of [[4, 5, 6, 7, 0], [0, 3, 2, 1, 0], [0, 1, 5, 4, 1], [1, 2, 6, 5, 2], [2, 3, 7, 6, 1], [3, 0, 4, 7, 2]]) { const pa = P8[a], pb = P8[b], pc = P8[c2], pe = P8[e], fc = [(pa[0] + pc[0]) / 2 - mid[0], (pa[1] + pc[1]) / 2 - mid[1], (pa[2] + pc[2]) / 2 - mid[2]];
        const wu = Math.hypot(pb[0] - pa[0], pb[2] - pa[2]) / s, hv = (k ? Math.hypot(pe[0] - pa[0], pe[1] - pa[1], pe[2] - pa[2]) : Math.hypot(pe[0] - pa[0], pe[2] - pa[2])) / s;
        this.quad(nm, pa, pb, pc, pe, a === 4 && top ? top : col, [0, 0, wu, 0, wu, hv, 0, hv], null, fc); } },
    // (an upright cylinder from y, hgt tall, r round at its foot and r1 at its top; seg sides shaded round; its top closed)
    cyl(nm, x, y, z, r, hgt, seg, col, r1, sc) { const s = sc || W86D.sc, rt = r1 == null ? r : r1, A = get(nm), base = A.p.length / 3, C = 2 * Math.PI * r;
      for (let k = 0; k <= seg; k++) { const a = k / seg * 2 * Math.PI, sa = Math.sin(a), ca = Math.cos(a); this.v(nm, [x + sa * r, y, z + ca * r], col, k / seg * C / s, 0); this.v(nm, [x + sa * rt, y + hgt, z + ca * rt], col, k / seg * C / s, hgt / s); }
      for (let k = 0; k < seg; k++) { const a = base + 2 * k, b = a + 2; A.i.push(a, b, b + 1, a, b + 1, a + 1); }
      const c0 = this.v(nm, [x, y + hgt, z], col, 0, 0); for (let k = 0; k < seg; k++) { const a = k / seg * 2 * Math.PI, b = (k + 1) / seg * 2 * Math.PI; const p = this.v(nm, [x + Math.sin(a) * rt, y + hgt, z + Math.cos(a) * rt], col, 0, 0), q = this.v(nm, [x + Math.sin(b) * rt, y + hgt, z + Math.cos(b) * rt], col, 0, 0); A.i.push(c0, p, q); } },
    // (a beam from a to b, r across, square in section)
    beam(nm, a, b, r, col) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); if (L < 1e-3) return; const ux = dx / L, uy = dy / L, uz = dz / L;
      let px = uz, pz = -ux, pl = Math.hypot(px, pz); if (pl < 1e-4) { px = 1; pz = 0; pl = 1; } px /= pl; pz /= pl; const qx = uy * pz, qy = uz * px - ux * pz, qz = -uy * px, C8 = [], h = r / 2; // (p across it, level; q across it, up)
      for (const e of [a, b]) for (const [s1, s2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) C8.push([e[0] + (px * s1 + qx * s2) * h, e[1] + qy * s2 * h, e[2] + (pz * s1 + qz * s2) * h]);
      const mc = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      for (const [i0, i1, i2, i3] of [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) { const pa = C8[i0], pc = C8[i2]; this.quad(nm, C8[i0], C8[i1], C8[i2], C8[i3], col, null, null, [(pa[0] + pc[0]) / 2 - mc[0], (pa[1] + pc[1]) / 2 - mc[1], (pa[2] + pc[2]) / 2 - mc[2]]); } },
    mesh(nm, mat, o) { const A = P[nm]; if (!A || !A.i.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(A.p, 3));
      if (!o || o.col !== false) g.setAttribute('color', new THREE.Float32BufferAttribute(A.c, 3)); if (!o || o.uv !== false) g.setAttribute('uv', new THREE.Float32BufferAttribute(A.u, 2));
      if (A.xn && o && o.x) g.setAttribute(o.x, new THREE.Float32BufferAttribute(A.x, A.xn)); g.setIndex(A.i); g.computeVertexNormals(); g.computeBoundingSphere(); return new THREE.Mesh(g, mat); },
  };
}
// (which girders a route's viaducts have: most of the Shuto's are steel plate girders, some a concrete box - one kind to
// a route, as it was built)
function w86Girder(R) { const r = R.src && R.src.ref || ''; return r ? (strHash('g88:' + r) % 100 < 64 ? 0 : 1) : (hash2(R.i, 7, 88) < 0.64 ? 0 : 1); }
// One run of a road's stretches k0..k1 (its points k0..k1+1), drawn into the baker B; X: the square's lists (the lamps'
// glows) and the network (W)
function w86DrawRun(B, R, k0, k1, X) {
  const C = W86COL, F = W86F, D = W86D, W = X.W, tu = !!R.tu, br = !!R.br, j0 = k0, m = k1 - k0 + 2, hw = R.w / 2, sc = D.sc, UP = [0, 1, 0], DN = [0, -1, 0];
  const OX = new Float64Array(m), OZ = new Float64Array(m);
  for (let q = 0; q < m; q++) { const j = j0 + q, a = Math.max(0, j - 1), b = Math.min(R.n - 1, j + 1), h = Math.atan2(R.x[b] - R.x[a], R.z[b] - R.z[a]); OX[q] = Math.cos(h); OZ[q] = -Math.sin(h); }
  const el = q => R.el[j0 + q], er = q => R.er[j0 + q], S = q => R.s[j0 + q], fk = q => R.f[j0 + q], E = (q, sd) => sd > 0 ? R.el[j0 + q] : R.er[j0 + q];
  const P = (q, l, dy) => { const j = j0 + q; return [R.x[j] + OX[q] * l, R.y[j] + R.cs[j] * l + (dy || 0), R.z[j] + OZ[q] * l]; };
  // (o out past the edge on side sd, dy over the edge's own height)
  const PE = (q, sd, o, dy) => { const j = j0 + q, e = sd > 0 ? R.el[j] : R.er[j], ye = R.y[j] + R.cs[j] * sd * e; return [R.x[j] + OX[q] * sd * (e + o), ye + dy, R.z[j] + OZ[q] * sd * (e + o)]; };
  const wallK = (k, sd) => k >= 0 && k < R.n - 1 && (R.f[k] & F.DRV) && (R.f[k] & (sd > 0 ? F.WL : F.WR)), wall = (q, sd) => !!wallK(j0 + q, sd), wallP = (q, sd) => !!(wallK(j0 + q - 1, sd) || wallK(j0 + q, sd));
  const hiP = q => br && R.y[j0 + q] - R.g[j0 + q] > D.hi, hiS = q => hiP(q) || hiP(q + 1), loS = q => !hiP(q) && !hiP(q + 1);
  const uvS = (q, v) => [S(q) / sc, v / sc];
  // the road: the course's asphalt, its texture across it as the course's is (its middle half way), along it every 14 m
  B.band('road', m, q => P(q, -er(q)), q => P(q, el(q)), C.wh, null, q => [(hw + er(q)) / (2 * hw), S(q) / 14], q => [(hw - el(q)) / (2 * hw), S(q) / 14], q => [-er(q)], q => [el(q)], UP);
  // the paint
  w86Paint(B, R, j0, m, P, X);
  if (tu) w86Tunnel(B, R, j0, m, P, PE, wall, wallP, X);
  else for (const sd of [1, -1]) {
    // (the parapet: its safety shape - a toe, a shallow slope, a steep one, its top - and its back down the deck's fascia)
    for (let f = 0; f < 4; f++) { const [o0, y0] = D.par[f], [o1, y1] = D.par[f + 1];
      B.band('conc', m, q => PE(q, sd, o0, y0), q => PE(q, sd, o1, y1), f === 3 ? C.parT : C.parF, q => wall(q, sd), q => uvS(q, f === 3 ? o0 : y0), q => uvS(q, f === 3 ? o1 : y1)); }
    B.band('conc', m, q => PE(q, sd, 0.42, 1.05), q => PE(q, sd, 0.42, hiP(q) ? -D.slab : -0.1), C.parB, q => wall(q, sd), q => uvS(q, 1.05), q => uvS(q, hiP(q) ? -D.slab : -0.1));
    // (its ends closed where it stops)
    for (let q = 0; q < m; q++) { const a = !!wallK(j0 + q, sd), b = !!wallK(j0 + q - 1, sd); if (a === b) continue; const bot = hiP(q) ? -D.slab : -0.1, fw = a ? -1 : 1;
      const pts = D.par.map(([o, y]) => PE(q, sd, o, y)).concat([PE(q, sd, 0.42, bot), PE(q, sd, 0, bot)]);
      for (let k = 1; k + 1 < pts.length; k++) B.tri('conc', pts[0], pts[k], pts[k + 1], C.parB, null, null, [-OZ[q] * fw, 0, OX[q] * fw]); }
    // (an open edge on a deck: the fascia from the road's edge down)
    if (br) B.band('conc', m, q => PE(q, sd, 0, 0), q => PE(q, sd, 0, -D.slab), C.fas, q => !wall(q, sd) && hiS(q), q => uvS(q, 0), q => uvS(q, -D.slab));
    // (on the ground, or a deck low over it: its side down to the land, or a cutting's wall up to it)
    const oo = q => wallP(q, sd) ? 0.42 : 0, gq = q => R.g[j0 + q], ye = q => PE(q, sd, 0, 0)[1];
    B.band('conc', m, q => PE(q, sd, oo(q), oo(q) ? -0.1 : 0), q => { const p = PE(q, sd, oo(q), 0); return [p[0], Math.min(p[1] - 0.1, gq(q)) - 0.4, p[2]]; }, C.wallG, q => loS(q) && (ye(q) - gq(q) > 0.15 || ye(q + 1) - gq(q + 1) > 0.15), q => uvS(q, 0), q => uvS(q, -1));
    B.band('conc', m, q => PE(q, sd, oo(q), wallP(q, sd) ? 1.05 : 0), q => { const p = PE(q, sd, oo(q), 0); return [p[0], Math.max(p[1] + (wallP(q, sd) ? 1.05 : 0), gq(q) + 0.4), p[2]]; }, C.cut, q => loS(q) && (gq(q) - ye(q) > 1.0 || gq(q + 1) - ye(q + 1) > 1.0), q => uvS(q, 0), q => uvS(q, 2));
    // (the delineators on its top, every 20 m: white on the left, orange on the right)
    for (let q = 0; q + 1 < m; q++) { if (!wall(q, sd)) continue; const s0 = S(q), s1 = S(q + 1); for (let u = Math.ceil((s0 - 10) / D.deli) * D.deli + 10; u < s1; u += D.deli) { const t = (u - s0) / (s1 - s0 || 1), a = PE(q, sd, 0.2, 1.05), b = PE(q + 1, sd, 0.2, 1.05), p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], ox = OX[q] * sd, oz = OZ[q] * sd, fx = -oz, fz = ox;
        B.quad('paint', [p[0] - fx * 0.05, p[1] + 0.02, p[2] - fz * 0.05], [p[0] + fx * 0.05, p[1] + 0.02, p[2] + fz * 0.05], [p[0] + fx * 0.05, p[1] + 0.2, p[2] + fz * 0.05], [p[0] - fx * 0.05, p[1] + 0.2, p[2] - fz * 0.05], sd > 0 ? C.deliW : C.deliO, null, null, [-ox, 0, -oz]); } }
  }
  if (!tu) w86Lamps(B, R, j0, m, PE, wall, X);
  // the viaduct under it: the slab's underside, the girders, the piers
  if (br) {
    B.band('conc', m, q => PE(q, -1, wallP(q, -1) ? 0.42 : 0, -D.slab), q => PE(q, 1, wallP(q, 1) ? 0.42 : 0, -D.slab), C.slab, q => hiS(q), q => [S(q) / sc, 0], q => [S(q) / sc, (el(q) + er(q)) / sc], null, null, DN);
    const gt = w86Girder(R), gd = gt ? D.gB : D.gI;
    for (let qa = 0; qa < m - 1;) { let qb = Math.min(m - 1, qa + 3); while (qb > qa + 1 && !(hiS(qb - 1))) qb--; let ok = true; for (let q = qa; q < qb; q++) if (!hiS(q)) ok = false; if (!ok) { qa = qb; continue; }
      if (gt === 0) { const n = clamp(Math.round((el(qa) + er(qa)) / 2.9), 2, 7), at = (q, i) => -er(q) + 0.9 + i * (el(q) + er(q) - 1.8) / (n - 1);
        for (let i = 0; i < n; i++) { const la = at(qa, i), lb = at(qb, i); B.quad('steel', P(qa, la, -D.slab), P(qb, lb, -D.slab), P(qb, lb, -D.slab - gd), P(qa, la, -D.slab - gd), C.stG);
          B.quad('steel', P(qa, la - 0.28, -D.slab - gd), P(qb, lb - 0.28, -D.slab - gd), P(qb, lb + 0.28, -D.slab - gd), P(qa, la + 0.28, -D.slab - gd), C.stGd, null, null, DN); }
        // (the cross frame between them where the stretch of girder ends)
        B.quad('steel', P(qb, at(qb, 0), -D.slab - 0.2), P(qb, at(qb, n - 1), -D.slab - 0.2), P(qb, at(qb, n - 1), -D.slab - gd + 0.25), P(qb, at(qb, 0), -D.slab - gd + 0.25), C.stGd); }
      else { const c = q => (el(q) - er(q)) / 2, hb = q => Math.max(1.2, (el(q) + er(q)) / 2 - 2.6), ht = q => hb(q) + 0.7;
        for (const sd of [1, -1]) B.quad('conc', P(qa, c(qa) + sd * ht(qa), -D.slab), P(qb, c(qb) + sd * ht(qb), -D.slab), P(qb, c(qb) + sd * hb(qb), -D.slab - gd), P(qa, c(qa) + sd * hb(qa), -D.slab - gd), C.boxC, [S(qa) / sc, 0, S(qb) / sc, 0, S(qb) / sc, gd / sc, S(qa) / sc, gd / sc]);
        B.quad('conc', P(qa, c(qa) - hb(qa), -D.slab - gd), P(qb, c(qb) - hb(qb), -D.slab - gd), P(qb, c(qb) + hb(qb), -D.slab - gd), P(qa, c(qa) + hb(qa), -D.slab - gd), C.boxC, [S(qa) / sc, 0, S(qb) / sc, 0, S(qb) / sc, 1, S(qa) / sc, 1], null, DN); }
      qa = qb; }
    for (let q = 0; q + 1 < m; q++) { if (!hiP(q) || !hiP(q + 1)) continue; const s0 = S(q), s1 = S(q + 1); if (Math.floor(s0 / D.pier) === Math.floor(s1 / D.pier)) continue; const t = (Math.floor(s1 / D.pier) * D.pier - s0) / (s1 - s0 || 1), j = j0 + q, L = (A2, a) => A2[j] + (A2[j + 1] - A2[j]) * a;
      w86Pier(B, W, L(R.x, t), L(R.z, t), L(R.y, t), L(R.g, t), Math.atan2(R.x[j + 1] - R.x[j], R.z[j + 1] - R.z[j]), L(R.el, t), L(R.er, t), gt, gd, R.i * 1000 + q); }
  }
}
// (the paint: the edge lines, each lane's broken line - 8 m in 20, yellow and unbroken in a tunnel - and where a lane is
// added the thick broken line beside it)
function w86Paint(B, R, j0, m, P, X) {
  const C = W86COL, hw = R.w / 2, sh = R.m ? 0.85 : 1.0, e0 = hw - sh, ln = Math.max(1, R.ln | 0), lw = (2 * e0) / ln, lift = 0.012, UP = [0, 1, 0], tu = !!R.tu, F = W86F;
  const at = (q, t, l) => { const a = P(q, l, lift), b = P(q + 1, l, lift); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const stripe = (q, t0, t1, l0, l1, w, col) => { const la = l0 + (l1 - l0) * t0, lb = l0 + (l1 - l0) * t1; B.quad('paint', at(q, t0, la - w / 2), at(q, t1, lb - w / 2), at(q, t1, lb + w / 2), at(q, t0, la + w / 2), col, null, null, UP); };
  const dash = (q, l0, l1, w, col, on, per) => { const s0 = R.s[j0 + q], s1 = R.s[j0 + q + 1], L = s1 - s0 || 1; for (let u = Math.floor(s0 / per) * per; u < s1; u += per) { const a = Math.max(s0, u), b = Math.min(s1, u + on); if (b > a) stripe(q, (a - s0) / L, (b - s0) / L, l0, l1, w, col); } };
  for (let q = 0; q + 1 < m; q++) { const j = j0 + q; if (!(R.f[j] & F.DRV)) continue; const ela = R.el[j], elb = R.el[j + 1], era = R.er[j], erb = R.er[j + 1], wideL = ela > hw + 0.6 || elb > hw + 0.6, wideR = era > hw + 0.6 || erb > hw + 0.6;
    if (wideL) { dash(q, e0 + 0.1, e0 + 0.1, 0.3, C.wh, 6, 12); stripe(q, 0, 1, ela - 0.35, elb - 0.35, 0.15, C.wh); } else stripe(q, 0, 1, Math.min(e0, ela - 0.2), Math.min(e0, elb - 0.2), 0.15, C.wh);
    if (wideR) { dash(q, -e0 - 0.1, -e0 - 0.1, 0.3, C.wh, 6, 12); stripe(q, 0, 1, -era + 0.35, -erb + 0.35, 0.15, C.wh); } else stripe(q, 0, 1, -Math.min(e0, era - 0.2), -Math.min(e0, erb - 0.2), 0.15, C.wh);
    const lo = -Math.min(era, erb) + 0.3, hi = Math.min(ela, elb) - 0.3; // (only on the road there is: an edge cut back past a lane's line)
    for (let i = 1; i < ln; i++) { const l = -e0 + i * lw; if (l <= lo || l >= hi) continue; if (tu) stripe(q, 0, 1, l, l, 0.15, C.yel); else dash(q, l, l, 0.15, C.wh, 8, 20); } }
}
// (a tunnel's inside: on each walled side a walkway's kerb, the panels to 3.2 m, the bare wall and its haunch to the
// roof; the roof; the lamps' unbroken line along each wall under the haunch; a hydrant every 50 m and an exit sign every
// 200 m on the left; the portal's head wall round each mouth)
function w86Tunnel(B, R, j0, m, P, PE, wall, wallP, X) {
  const C = W86COL, D = W86D, top = D.tun, S = q => R.s[j0 + q], UP = [0, 1, 0];
  const uvT = (q, h) => [S(q) / 4, h / 6.4];
  for (const sd of [1, -1]) {
    B.band('conc', m, q => PE(q, sd, 0, 0), q => PE(q, sd, 0, 0.2), C.kerb, q => wall(q, sd), q => [S(q) / 4, 0], q => [S(q) / 4, 0.05]);
    B.band('conc', m, q => PE(q, sd, 0, 0.2), q => PE(q, sd, 0.6, 0.2), C.kerb, q => wall(q, sd), q => [S(q) / 4, 0], q => [S(q) / 4, 0.15], null, null, UP);
    B.band('tun', m, q => PE(q, sd, 0.6, 0.2), q => PE(q, sd, 0.6, 3.2), C.panel, q => wall(q, sd), q => uvT(q, 0.2), q => uvT(q, 3.2));
    B.band('tun', m, q => PE(q, sd, 0.6, 3.2), q => PE(q, sd, 0.6, 4.6), C.tunU, q => wall(q, sd), q => uvT(q, 3.21), q => uvT(q, 4.6));
    B.band('tun', m, q => PE(q, sd, 0.6, 4.6), q => PE(q, sd, 0.25, top), C.tunU, q => wall(q, sd), q => uvT(q, 4.6), q => uvT(q, 5.6));
    // (where the side is open - a merging tube - the roof's edge down to the road's height there)
    B.band('tun', m, q => PE(q, sd, 0, top), q => PE(q, sd, 0, top - 0.6), C.tunU, q => !wall(q, sd), q => uvT(q, 6.0), q => uvT(q, 5.4));
    // (the lamps: a fitting 1.4 m long every 3 m, under the haunch)
    for (let q = 0; q + 1 < m; q++) { if (!wall(q, sd)) continue; const s0 = S(q), s1 = S(q + 1); for (let u = Math.ceil((s0 - 1.5) / 3) * 3 + 1.5; u < s1; u += 3) { const t = (u - s0) / (s1 - s0 || 1);
        const lp = (o, dy, du) => { const a = PE(q, sd, o, dy), b = PE(q + 1, sd, o, dy), tt = clamp(t + du / (s1 - s0 || 1), 0, 1); return [a[0] + (b[0] - a[0]) * tt, a[1] + (b[1] - a[1]) * tt, a[2] + (b[2] - a[2]) * tt]; };
        B.quad('tlamp', lp(0.32, 4.78, -0.7), lp(0.32, 4.78, 0.7), lp(0.58, 4.78, 0.7), lp(0.58, 4.78, -0.7), C.tl, null, null, [0, -1, 0]); } }
  }
  B.band('tun', m, q => PE(q, -1, wall(Math.min(q, m - 2), -1) ? 0.25 : 0, top), q => PE(q, 1, wall(Math.min(q, m - 2), 1) ? 0.25 : 0, top), C.roof, null, q => uvT(q, 6.3), q => uvT(q, 6.3), null, null, [0, -1, 0]);
  // (a hydrant every 50 m, an exit sign every 200 m, on the left wall)
  for (let q = 0; q + 1 < m; q++) { if (!wall(q, 1)) continue; const s0 = S(q), s1 = S(q + 1), L = s1 - s0 || 1;
    const on = (o, dy, t) => { const a = PE(q, 1, o, dy), b = PE(q + 1, 1, o, dy); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }, inward = (() => { const a = PE(q, 1, 0, 0), b = PE(q, 1, 1, 0); return [a[0] - b[0], 0, a[2] - b[2]]; })();
    for (let u = Math.ceil((s0 - 25) / 50) * 50 + 25; u < s1; u += 50) { const t0 = clamp((u - 0.45 - s0) / L, 0, 1), t1 = clamp((u + 0.45 - s0) / L, 0, 1); B.quad('steel', on(0.57, 0.5, t0), on(0.57, 0.5, t1), on(0.57, 1.6, t1), on(0.57, 1.6, t0), C.hyd, null, null, inward); }
    for (let u = Math.ceil((s0 - 100) / 200) * 200 + 100; u < s1; u += 200) { const t0 = clamp((u - 0.6 - s0) / L, 0, 1), t1 = clamp((u + 0.6 - s0) / L, 0, 1); B.quad('tlamp', on(0.57, 2.5, t0), on(0.57, 2.5, t1), on(0.57, 2.85, t1), on(0.57, 2.85, t0), C.exitG, null, null, inward); } }
  // (the portals: the head wall round the mouth - its two sides and the lintel - up to the land over it)
  for (const [q, po, fw] of [[0, j0 === 0 && R.po0, -1], [m - 1, j0 + m - 1 === R.n - 1 && R.po1, 1]]) { if (!po) continue; const j = j0 + q, h = Math.atan2(-P(q, 0)[0] + P(q, 1)[0], -P(q, 0)[2] + P(q, 1)[2]) + Math.PI / 2, g = R.g[j], up = Math.max(top + 1.6, g - R.y[j] + 0.6), L = R.el[j] + 0.25, Rr = R.er[j] + 0.25;
    const at = l => P(q, l, 0), fx = Math.sin(h) * fw, fz = Math.cos(h) * fw, y0 = R.y[j];
    for (const [l0, l1, b0, b1] of [[L, L + 2.6, -0.8, up], [-Rr - 2.6, -Rr, -0.8, up], [-Rr, L, top, up]]) { const c = at((l0 + l1) / 2); B.box('conc', c[0] + fx * 0.4, y0 + b0, c[2] + fz * 0.4, l1 - l0, 0.8, b1 - b0, h, W86COL.fas); } }
}
// (the lamps along a road in the open: on the left parapet every 40 m, on the right too where the road is three lanes or
// more, 20 m between; a pole of 10 m - lower under a deck over it, none where there is no room - its arm out over the
// road, its head and lens, its glow after dark)
function w86Lamps(B, R, j0, m, PE, wall, X) {
  const C = W86COL, D = W86D, S = q => R.s[j0 + q], W = X.W, wide = q => R.el[j0 + q] + R.er[j0 + q] >= 10.5, hit = [];
  for (const sd of [1, -1]) for (let q = 0; q + 1 < m; q++) { if (!wall(q, sd) || (sd < 0 && !wide(q))) continue; const s0 = S(q), s1 = S(q + 1), ph = sd > 0 ? 20 : 0;
    for (let u = Math.ceil((s0 - ph) / D.lamp) * D.lamp + ph; u < s1; u += D.lamp) { const t = (u - s0) / (s1 - s0 || 1), a = PE(q, sd, 0.3, 1.05), b = PE(q + 1, sd, 0.3, 1.05), x = a[0] + (b[0] - a[0]) * t, yb = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t;
      const c0 = PE(q, sd, -1, 0), ax = c0[0] - a[0], az = c0[2] - a[2], al = Math.hypot(ax, az) || 1, ux = ax / al, uz = az / al;
      // (room over it: a deck over the lamp lowers it, or leaves none)
      let hh = 10; for (const r of W.inRoad(x + ux * 1.2, z + uz * 1.2, 1.5, hit)) if (r.y > yb + 1.5 && r.y < yb + 11.5) hh = Math.min(hh, r.y - yb - 1.6); { const yc = W.courseAt(x + ux * 1.2, z + uz * 1.2, 2.5); if (yc !== null && yc > yb + 1.5 && yc < yb + 11.5) hh = Math.min(hh, yc - yb - 1.6); } if (hh < 5.5) continue;
      B.cyl('steel', x, yb, z, 0.12, hh, 6, C.galv, 0.09);
      const ry = Math.atan2(ux, uz), ex = x + ux * 2.3, ez = z + uz * 2.3, yh = yb + hh;
      B.beam('steel', [x, yh - 0.25, z], [ex, yh - 0.05, ez], 0.11, C.galv);
      B.box('steel', ex, yh - 0.22, ez, 0.34, 0.8, 0.2, ry, C.head);
      B.quad('lens', [ex - uz * 0.13 - ux * 0.34, yh - 0.225, ez + ux * 0.13 - uz * 0.34], [ex + uz * 0.13 - ux * 0.34, yh - 0.225, ez - ux * 0.13 - uz * 0.34], [ex + uz * 0.13 + ux * 0.34, yh - 0.225, ez - ux * 0.13 + uz * 0.34], [ex - uz * 0.13 + ux * 0.34, yh - 0.225, ez + ux * 0.13 + uz * 0.34], C.lens, null, null, [0, -1, 0]);
      X.glow.push(ex, yh - 0.45, ez); } }
}
// (a pier under a deck at (x, z) - the road's height y, the land's g, the road's heading h and edges el, er - its girders'
// underside gd under the slab: a T-headed column, its head tapering down to it; a portal of two columns and a beam where
// the deck is wide or a road runs under its middle; each column clear of the roads under the deck; steel on some steel
// routes, as the Shuto's are)
function w86Pier(B, W, x, z, y, g, h, el, er, gt, gd, key) {
  const C = W86COL, D = W86D, wd = el + er + 0.84, mid = (el - er) / 2, ox = Math.cos(h), oz = -Math.sin(h), yb = y - D.slab - gd; if (yb - g < 1.4) return;
  const px = x + ox * mid, pz = z + oz * mid, u = hash2(key | 0, 3, 88), st = gt === 0 && u < 0.42, nm = st ? 'steel' : 'conc', col = st ? C.stG : C.pier;
  const column = (cx, cz, cw, round, top) => { if (round) B.cyl('conc', cx, g - 0.5, cz, cw / 2, top - (g - 0.5), 14, C.pier); else B.box(nm, cx, g - 0.5, cz, cw, cw * 0.9, top - (g - 0.5), h, col); B.box('conc', cx, g - 0.62, cz, cw + 2.0, cw + 2.0, 0.78, h, C.foot); };
  if (wd <= 15.5 && W.pierFree(px, pz, 1.3, yb)) { const cw = st ? 1.7 : clamp(wd * 0.13, 1.6, 2.4), capH = clamp(wd * 0.12, 1.1, 1.9);
    B.tbox(nm, px, yb - capH, pz, cw + 0.3, 2.0, wd - 1.2, 2.3, capH, h, col); column(px, pz, cw, !st && u > 0.15 && u < 0.72, yb - capH + 0.05); return; }
  const off = wd / 2 - 1.5; let any = 0; for (const s2 of [-1, 1]) { const cx = px + ox * s2 * off, cz = pz + oz * s2 * off; if (!W.pierFree(cx, cz, 1.0, yb)) continue; any++; column(cx, cz, st ? 1.5 : 1.7, false, yb - 1.75); }
  if (any) B.box(nm, px, yb - 1.8, pz, wd - 0.4, 2.1, 1.8, h, col);
}
