// (a diverge's crash cushion: four yellow drums, a black band round each, in a row back from the nose)
function w86DrawCushion(B, o) { const C = W86COL, fx = Math.sin(o.h), fz = Math.cos(o.h);
  for (let j = 0; j < 4; j++) { const x = o.x - fx * (0.45 + j * 0.85), z = o.z - fz * (0.45 + j * 0.85); B.cyl('steel', x, o.y, z, 0.41, 0.6, 10, C.ylw); B.cyl('steel', x, o.y + 0.6, z, 0.42, 0.16, 10, C.blk); B.cyl('steel', x, o.y + 0.76, z, 0.41, 0.17, 10, C.ylw, 0.37); } }
// (a closure: a row of red and white barriers across the road, a no-entry board behind it)
function w86DrawClose(B, o) { const C = W86COL, lx = Math.cos(o.h), lz = -Math.sin(o.h), fx = Math.sin(o.h), fz = Math.cos(o.h), w2 = (o.el + o.er) / 2, mid = o.mid; let b = 0;
  for (let l = -w2 + 0.6; l <= w2 - 0.5; l += 1.2, b++) { const x = o.x + lx * (mid + l), z = o.z + lz * (mid + l); B.tbox('steel', x, o.y, z, 1.15, 0.5, 1.0, 0.32, 0.82, o.h, b % 2 ? C.wht : C.red); }
  const px = o.x - fx * 0.8, pz = o.z - fz * 0.8; B.cyl('steel', px, o.y, pz, 0.045, 1.95, 6, C.galv); B.box('steel', px, o.y + 1.32, pz, 0.62, 0.03, 0.62, o.h, C.red); B.box('steel', px - fx * 0.02, o.y + 1.58, pz - fz * 0.02, 0.44, 0.02, 0.11, o.h, C.wht); }
// (a toll plaza: its canopy with a green band and a purple ETC board over each lane, its columns, and between the lanes
// the islands - solid, see build - each with its yellow noses, its booth and its glass, the canopy's columns on it; a
// toll gantry: a frame over the road with a reader over each lane)
function w86DrawToll(B, o) {
  const C = W86COL, h = o.h, lx = Math.cos(h), lz = -Math.sin(h), fx = Math.sin(h), fz = Math.cos(h), Wd = o.el + o.er, mid = (o.el - o.er) / 2, y = o.y, at = l => [o.x + lx * (mid + l), o.z + lz * (mid + l)];
  const nl = Math.max(1, Math.round(Wd / 3.6)), lw = Wd / nl;
  if (o.kind === 1) { for (const sd of [1, -1]) { const [x, z] = at(sd * (Wd / 2 + 0.6)); B.box('steel', x, y - 0.3, z, 0.36, 0.36, 6.7, h, C.galv); }
    { const [x, z] = at(0); B.box('steel', x, y + 5.9, z, Wd + 1.6, 0.55, 0.55, h, C.galv); } for (let i = 0; i < nl; i++) { const [ax, az] = at(-Wd / 2 + (i + 0.5) * lw); B.box('steel', ax - fx * 0.32, y + 5.42, az - fz * 0.32, 0.62, 0.36, 0.45, h, C.grey); } return; }
  const roofY = y + 5.6; { const [x, z] = at(0); B.box('steel', x, roofY, z, Wd + 3, 14, 0.9, h, C.canopy); B.box('steel', x, roofY + 0.28, z, Wd + 3.1, 14.1, 0.34, h, C.green); }
  for (let i = 0; i < nl; i++) { const [x, z] = at(-Wd / 2 + (i + 0.5) * lw); B.box('steel', x - fx * 7.09, roofY - 0.02, z - fz * 7.09, Math.min(2.0, lw * 0.6), 0.05, 0.52, h, C.etc); }
  for (const sd of [1, -1]) { const [x, z] = at(sd * (Wd / 2 + 1.0)); for (const u of [-5, 5]) B.cyl('conc', x + fx * u, y - 0.3, z + fz * u, 0.3, roofY - y + 0.3, 10, C.pier); }
  for (let i = 1; i < nl; i++) { const [x, z] = at(-Wd / 2 + i * lw); B.box('conc', x, y, z, 1.1, 16, 0.25, h, C.island); for (const e of [-1, 1]) B.box('steel', x + fx * e * 7.72, y, z + fz * e * 7.72, 1.12, 0.56, 0.27, h, C.ylw);
    B.box('steel', x, y + 0.25, z, 1.3, 2.4, 2.5, h, C.booth, C.canopy); B.box('steel', x, y + 1.25, z, 1.34, 1.7, 1.0, h, C.glass); for (const u of [-5, 5]) B.cyl('conc', x + fx * u, y + 0.25, z + fz * u, 0.22, roofY - y - 0.25, 8, C.pier); }
}
// (a gore: its outline along each side, and hatched - a stripe 0.45 m wide every 3 m, slanting across it)
function w86DrawGore(B, gr, W) { const C = W86COL, A = gr.a, n = A.length, UP = [0, 1, 0]; if (n < 2) return;
  const ys = A.map(p => { const r = W.surf((p[0] + p[2]) / 2, (p[1] + p[3]) / 2, 1e9); return r ? r.y + 0.014 : null; });
  const line = (a, b, w) => { const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * w / 2, nz = dx / L * w / 2; B.quad('paint', [a[0] - nx, a[1], a[2] - nz], [b[0] - nx, b[1], b[2] - nz], [b[0] + nx, b[1], b[2] + nz], [a[0] + nx, a[1], a[2] + nz], C.wh, null, null, UP); };
  for (let j = 0; j + 1 < n; j++) { if (ys[j] === null || ys[j + 1] === null) continue; for (const [ix, iz] of [[0, 1], [2, 3]]) line([A[j][ix], ys[j], A[j][iz]], [A[j + 1][ix], ys[j + 1], A[j + 1][iz]], 0.2); }
  for (let j = 0; j + 2 < n; j += 3) { if (ys[j] === null || ys[j + 2] === null || Math.hypot(A[j][2] - A[j][0], A[j][3] - A[j][1]) < 0.6) continue; line([A[j][0], ys[j], A[j][1]], [A[j + 2][2], ys[j + 2], A[j + 2][3]], 0.45); } }
// (a gantry before a diverge - see w86Gantries: its legs on the parapets, its beam, a board over each way on - none where
// a deck over the road leaves no room; in a tunnel each board hung from the roof)
function w86DrawGantry(B, W, o, t) {
  const C = W86COL, F = W86F, R = o.R, k = o.k, h = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), lx = Math.cos(h), lz = -Math.sin(h), fx = Math.sin(h), fz = Math.cos(h), el = R.el[k], er = R.er[k], y = R.y[k], tu = !!R.tu;
  const P = l => [R.x[k] + lx * l, R.z[k] + lz * l], hit = [];
  if (!tu) for (const l of [-er * 0.6, 0, el * 0.6]) { const [x, z] = P(l); for (const r of W.inRoad(x, z, 1.0, hit)) if (r.y > y + 2 && r.y < y + 9) return; const yc = W.courseAt(x, z, 1); if (yc !== null && yc > y + 2 && yc < y + 9) return; }
  const nb = o.boards.length, wr = el + er, bw = Math.min(tu ? 2.2 : 4.6, clamp((wr - 0.6) / nb - 0.3, 2.2, 4.6));
  const Fs = o.boards.map(b => { const opt = Object.assign({}, b, { w: +bw.toFixed(2) }), key = 'rw84b:JP:' + JSON.stringify(opt), had = !!TEX[key], F2 = rw84Board('JP', opt); let r = W.bref.get(key); if (!r) W.bref.set(key, r = { n: 0, own: !had }); r.n++; (t.bk || (t.bk = [])).push(key); return F2; });
  const hm = Math.max(...Fs.map(F2 => F2.h)), yb = tu ? y + W86D.tun - 0.2 - hm : y + 5.6, by = yb + hm * 0.5 - 0.45;
  if (!tu) { for (const sd of [1, -1]) { const e = sd > 0 ? el : er, w = R.f[k] & (sd > 0 ? F.WL : F.WR), ye = y + R.cs[k] * sd * e, [x, z] = P(sd * (e + (w ? 0.3 : 0.7))), base = w ? ye + 1.05 : ye - 0.3; B.box('steel', x, base, z, 0.42, 0.42, by + 1.0 - base, h, C.galv); }
    const [bx, bz] = P((el - er) / 2); B.box('steel', bx, by, bz, wr + 1.2, 0.55, 0.9, h, C.galv); }
  Fs.forEach((F2, i) => { const lat = nb === 1 ? (el - er) / 2 : el - 0.3 - bw / 2 - i * (wr - 0.6 - bw) / (nb - 1), [x, z] = P(lat);
    B.box('steel', x - fx * 0.28, yb, z - fz * 0.28, F2.w, 0.08, F2.h, h, C.grey); if (tu) B.box('steel', x - fx * 0.2, yb + F2.h, z - fz * 0.2, 0.12, 0.12, y + W86D.tun - yb - F2.h, h, C.galv);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(F2.w, F2.h), new THREE.MeshLambertMaterial({ map: F2.tex })); m.position.set(x - fx * 0.36, yb + F2.h / 2, z - fz * 0.36); m.rotation.set(0, h + Math.PI, 0); m.userData.own = 1; m.userData.rw = 'w86'; t.g.add(m); });
}
// The gantries before the network's diverges: where one road in splits into two or three drawn on, 180 m before the
// split on the road in (none where that is the course's own: its junctions have theirs, rw84HwProps). A board over each
// way on, left to right as they go: the way straight on (its route's number, an arrow up), a junction's way (the number
// and name of the route it goes to), an exit (its name and 出口, from the map's junction names along it).
function w86Gantries(W, N) {
  const WS = W.ways, F = W86F, out = [], ins = new Map(), outs = new Map(), names = new Map(), push = (M, k, v) => { let A = M.get(k); if (!A) M.set(k, A = []); A.push(v); };
  for (const R of WS) { if (R.n1) push(ins, R.n1, R); if (R.n0) push(outs, R.n0, R); }
  for (const [wi, k, nm] of N.names || []) { const R = WS[wi]; if (R) push(names, R, { k, nm }); }
  const short = nm => String(nm || '').replace(/^首都高速(道路)?/, '').replace(/^[A-Z]?\d+号/, '').trim();
  const onTo = (R, d) => { if (R.src.ref) return R; if (d > 3) return null; for (const R2 of outs.get(R.n1) || []) { const r = onTo(R2, d + 1); if (r) return r; } return null; };
  const named = (R, d) => { const A = names.get(R); if (A && A.length) return A.slice().sort((a, b) => a.k - b.k)[0].nm; if (d > 2) return null; for (const R2 of outs.get(R.n1) || []) { const r = named(R2, d + 1); if (r) return r; } return null; };
  const drv = R => !!((R.f[0] & F.DRV) || (R.n > 4 && (R.f[3] & F.DRV)));
  for (const [nd, O] of outs) { const I = (ins.get(nd) || []).filter(R => R.f[R.n - 2] & F.DRV); if (I.length !== 1) continue; const Rin = I[0], L = O.filter(drv); if (L.length < 2 || L.length > 3) continue;
    const sEnd = Rin.s[Rin.n - 1]; if (sEnd < 70) continue; const sg = Math.max(8, sEnd - W86D.gan); let k = 0; while (k + 2 < Rin.n && Rin.s[k + 1] < sg) k++; if (!(Rin.f[k] & F.DRV)) continue;
    const n1 = Rin.n - 1, a0 = Math.max(0, n1 - 4), fl = Math.hypot(Rin.x[n1] - Rin.x[a0], Rin.z[n1] - Rin.z[a0]) || 1, fx = (Rin.x[n1] - Rin.x[a0]) / fl, fz = (Rin.z[n1] - Rin.z[a0]) / fl, hin = Math.atan2(fx, fz);
    const BR = L.map(R => { let k2 = 0; while (k2 + 1 < R.n - 1 && R.s[k2] < 60) k2++; return { R, lat: (R.x[k2] - Rin.x[n1]) * fz - (R.z[k2] - Rin.z[n1]) * fx, turn: Math.abs(wrapAngle(Math.atan2(R.x[k2] - R.x[0], R.z[k2] - R.z[0]) - hin)) }; }).sort((a, b) => b.lat - a.lat);
    let up = null; for (const b of BR) if (b.R.src.ref && b.R.src.ref === Rin.src.ref && (!up || b.turn < up.turn)) up = b;
    const boards = []; for (const b of BR) { const R = b.R, arrow = b === up ? 'up' : b.lat >= 0 ? 'left' : 'right', to = onTo(R, 0);
      if (to) { const nm = short(to.src.nm) || to.src.nm; boards.push(nm ? { dest: [nm], refs: [to.src.ref], arrow } : { refs: [to.src.ref], arrow }); continue; }
      let nm = named(R, 0); if (!nm) continue; const jct = /JCT|ジャンクション/.test(nm); nm = nm.replace(/(出口|入口|ランプ)$/, '').replace(/ジャンクション$/, 'JCT'); boards.push(jct ? { dest: [nm], arrow } : { ex: '出口', dest: [nm], arrow }); }
    if (boards.length >= 2) out.push({ R: Rin, k, boards, x: Rin.x[k], z: Rin.z[k] }); }
  return out;
}
// (the day's layers on a square's roads: the figures the course's road carries off its line, at its point nearest the
// square - as its side roads have them, spurLay - into the road's attributes)
function w86LayAttrs(W, geo, key) {
  const n = geo.attributes.position.count, T = W.T, L = T && T.lay, TL = W86C.tile, a = Math.floor(key / 4096) - 2048, b = key % 4096 - 2048; let v = null;
  if (L && L.A) { const g = rw84Pt(T, (a + 0.5) * TL, (b + 0.5) * TL), i = g ? g.i : (T.startIdx || 0), k = clamp(2 * i, 0, L.NR - 1), c = L.line[k] > 0 ? 1 : LAY_NC - 2, o = (k * LAY_NC + c) * LAY_CH; v = []; for (let j = 0; j < 8; j++) v.push(L.A[o + j] | 0); }
  for (const [nm, o] of [['aLA', 0], ['aTA', 0], ['aLB', 4], ['aTB', 4]]) { let at = geo.attributes[nm]; if (!at) { at = new THREE.BufferAttribute(new Uint8Array(n * 4), 4, true); geo.setAttribute(nm, at); } const A = at.array; if (v) for (let q = 0; q < n; q++) for (let j = 0; j < 4; j++) A[q * 4 + j] = v[o + j]; at.needsUpdate = true; }
}
