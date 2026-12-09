// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====
// What a motorway has that a country road has not, drawn on a course built from the map whose own road is a motorway or
// a trunk road (hw84 in its pack: courses built from round 84 on; every course built before is as it was):
//   - its direction signs, from the map's junctions (motorway_junction: the exit's number and name) and the destinations
//     the map gives the slip road that leaves there (destination, destination:ref) and the main road after it: the
//     advance board 500 m before the exit (at the roadside; overhead where the road is on a structure or in a tunnel,
//     as the Shuto's are), and the gantry 200 m before it, the exit's board over the lanes on its side, the main road's
//     over the others where the map gives where it goes. In each country's colours: blue on the German, Austrian and
//     French motorways and in Dubai, green in Japan, Italy and Switzerland, white letters, the exit's number in a box
//     (yellow boxes for German federal roads' numbers). The boards are the game's own drawing, to the countries' rules;
//     the letters the device's own type;
//   - its toll plazas (barrier=toll_booth on the course: a canopy over the road, a booth on an island between each pair
//     of lanes, the islands solid) and toll gantries (highway=toll_gantry: a frame over the road);
//   - its emergency phones where the map has them (emergency=phone), and on German and Austrian motorways where it has
//     none every 2 km, as the rules space them: an orange column at the roadside, a green box on the wall in Japan;
//   - delineator posts every 50 m on both edges where no rail or wall runs (German, Austrian, French, Italian and Swiss
//     motorways: a white post, its black band and reflector);
//   - its great bridges' towers and cables, as their kind is built (the map's bridge outlines, man_made=bridge, whose
//     bridge:structure is suspension or cable-stayed - the Rainbow Bridge, which the map calls cable-stayed, is the
//     suspension bridge it is);
//   - its lamps where the map has the road lit (lit=yes; in Japan and Dubai, where the city expressways are lit end to end,
//     unless it says lit=no) and the map has no lamps of its own: a mast every 40 m on the near side (on the parapet where
//     the road is on a structure), in the median with two arms in Dubai; alight after dark.
const RW84_HW = { adv: 500, gan: 200, gap: 140, lamp: 40, post: 50, sos: 2000 };
// the great bridges on the game's highways, as built: their spans in order (m), their towers' tops above the sea (top) or
// their masts' height over the deck (mast). The Rainbow Bridge: a suspension bridge, its main span 570 m between side
// spans of 114 m, its towers 126 m tall. The Tsurumi Tsubasa Bridge: cable-stayed, a 510 m main span between 255 m side
// spans, its towers 183 m tall. The Millau Viaduct: cable-stayed, eight spans (204 m, six of 342 m, 204 m), a mast 87 m
// tall over the deck on each of its seven inner piers
const RW84_GREAT = [{ re: /レインボーブリッジ|Rainbow Bridge/, spans: [114, 570, 114], top: 126 }, { re: /鶴見つばさ橋|Tsurumi Tsubasa/, spans: [255, 510, 255], top: 183 },
  { re: /Viaduc de Millau|Millau Viaduct/, spans: [204, 342, 342, 342, 342, 342, 342, 204], mast: 87 }];
const RW84_BOARD = { DE: ['#1a5ca8', '#ffffff'], AT: ['#1a5ca8', '#ffffff'], FR: ['#1f4f9a', '#ffffff'], AE: ['#1d58a8', '#ffffff'], NL: ['#1a5ca8', '#ffffff'], BE: ['#1a5ca8', '#ffffff'],
  JP: ['#0a7a46', '#ffffff'], IT: ['#0f7a3c', '#ffffff'], CH: ['#0f7a3c', '#ffffff'], KR: ['#0a6f9e', '#ffffff'], US: ['#0f6b3a', '#ffffff'], GB: ['#1a4f9c', '#ffffff'] };
const RW84_FONT = cc => cc === 'JP' ? '"Hiragino Sans", "Noto Sans JP", "Noto Sans CJK JP", "Yu Gothic", Meiryo, sans-serif' : cc === 'AE' ? '"Noto Sans Arabic", "Saira Condensed", Arial, sans-serif' : '"Saira Condensed", "Arial Narrow", Arial, sans-serif';
// (a direction board: its lines of places, the exit's number in a box, the roads' numbers, an arrow, a distance; its
// width and height in metres, as such boards are made - about 4.5 to 6 m across)
function rw84Board(cc, o) {
  const key = 'rw84b:' + cc + ':' + JSON.stringify(o); if (TEX[key]) return TEX[key];
  const [bg, fg] = RW84_BOARD[cc] || RW84_BOARD.DE, F = RW84_FONT(cc), lines = (o.dest || []).slice(0, 3), refs = (o.refs || []).slice(0, 3);
  const rows = Math.max(1, lines.length) + (refs.length || o.dist ? 1 : 0), Wc = 512, Hc = 96 + rows * 78, [cv, g] = cnv(Wc, Hc);
  const fit = (s, size, maxW, wt) => { let sz = size; g.font = (wt || 700) + ' ' + sz + 'px ' + F; while (sz > 18 && g.measureText(s).width > maxW) { sz -= 3; g.font = (wt || 700) + ' ' + sz + 'px ' + F; } return sz; };
  g.fillStyle = bg; g.fillRect(0, 0, Wc, Hc); g.strokeStyle = fg; g.lineWidth = 7; g.strokeRect(10, 10, Wc - 20, Hc - 20);
  g.textBaseline = 'middle'; g.textAlign = 'left'; let x0 = 34, y = 56;
  // (the exit's number: a box of the board's own colour in a white frame - JP: a yellow tag, black letters)
  if (o.ex) { const s = String(o.ex).slice(0, 6), jp = cc === 'JP'; fit(s, 46, 120, 800); const tw = Math.max(64, g.measureText(s).width + 26);
    if (jp) { g.fillStyle = '#f2c414'; g.fillRect(x0, y - 30, tw, 60); g.fillStyle = '#141414'; } else { g.strokeStyle = fg; g.lineWidth = 5; g.strokeRect(x0, y - 30, tw, 60); g.fillStyle = fg; }
    g.fillText(s, x0 + 13, y + 2); x0 += tw + 18; }
  const arrowW = o.arrow ? 86 : 0, maxW = Wc - x0 - 34 - arrowW;
  g.fillStyle = fg; for (let k = 0; k < Math.max(1, lines.length); k++) { const s = String(lines[k] || o.name || '').slice(0, 40); fit(s, 58, k ? Wc - 68 - arrowW : maxW); g.fillText(s, k ? 34 : x0, y + 2); y += 78; }
  // (the roads' numbers: German federal roads (B) yellow, motorways' (A) blue on white frame; others white with the board's colour)
  if (refs.length || o.dist) { let x = 34; const yy = y - 6;
    for (const r of refs) { const s = String(r).slice(0, 10), fed = /^B\s?\d/.test(s) && (cc === 'DE' || cc === 'AT'); fit(s, 40, 160, 800); const tw = g.measureText(s).width + 24;
      g.fillStyle = fed ? '#f2c414' : '#ffffff'; g.fillRect(x, yy - 26, tw, 52); g.fillStyle = fed ? '#141414' : bg; g.fillText(s, x + 12, yy + 2); x += tw + 14; }
    if (o.dist) { g.fillStyle = fg; fit(o.dist, 44, 160); g.textAlign = 'right'; g.fillText(o.dist, Wc - 34, yy + 2); g.textAlign = 'left'; } }
  // (the arrow: up for the road ahead, slanting off to the exit's side for the exit)
  if (o.arrow) { const ax = Wc - 34 - 36, ay = 64, sl = o.arrow === 'up' ? 0 : o.arrow === 'right' ? 0.7 : -0.7; g.save(); g.translate(ax, ay); g.rotate(sl); g.fillStyle = fg;
    g.beginPath(); g.moveTo(0, -38); g.lineTo(26, -6); g.lineTo(9, -6); g.lineTo(9, 36); g.lineTo(-9, 36); g.lineTo(-9, -6); g.lineTo(-26, -6); g.closePath(); g.fill(); g.restore(); }
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8; const w = o.w || 4.8; return TEX[key] = { tex, w, h: w * Hc / Wc };
}
// (the course's own point nearest (x, z), on a structure or not - the road field reaches only the roads that shape the
// ground, so an elevated expressway's junctions and plazas were never found by it - the first time round on a circuit,
// as its roadside solids are kept; in cells of 32 m)
function rw84Pt(T, x, z) {
  const P = T.pts, n = Math.min(P.length, colLP(T) || P.length); let G = T._r84pg;
  if (!G || G.n !== n || G.P !== P) { const m = new Map(); for (let i = 0; i < n; i++) { const k = Math.floor(P[i].x / 32) * 65536 + Math.floor(P[i].z / 32); let A = m.get(k); if (!A) m.set(k, A = []); A.push(i); } G = T._r84pg = { m, n, P }; }
  const a0 = Math.floor(x / 32), b0 = Math.floor(z / 32); let bi = -1, bd = 1e18;
  for (let a = a0 - 1; a <= a0 + 1; a++) for (let b = b0 - 1; b <= b0 + 1; b++) { const A = G.m.get(a * 65536 + b); if (A) for (const i of A) { const d = (P[i].x - x) * (P[i].x - x) + (P[i].z - z) * (P[i].z - z); if (d < bd) { bd = d; bi = i; } } }
  return bi < 0 ? null : { i: bi, d: Math.sqrt(bd), p: P[bi] };
}
// the highway's things along a course (from rwProps)
function rw84HwProps(ctx, H) {
  const { T, gY, G } = ctx, C = T.real, P = T.pts, N = P.length; if (!C || !C.hw84 || N < 10) return null;
  const B = H.B, cc = (C.cc || '').toUpperCase(), lht = RW59_LHT.test(cc), near = lht ? 1 : -1, loop = C.kind === 'loop', st = { boards: 0, gantries: 0, tolls: 0, booths: 0, phones: 0, posts: 0, lamps: 0, at: [] };
  const col = h => new THREE.Color(h), galv = col('#a3a8ab'), grey = col('#5f6366'), white = col('#efede6'), black = col('#1b1b1b'), conc = col('#c3beb4'), orange = col('#e2701c'), roof = col('#e8e8e4'), glass = col('#5e7e8e'), refl = col('#f4d23a'), boothC = col('#d8d6cf');
  const at = i => loop ? ((i % N) + N) % N : i, ok = i => loop || (i >= 2 && i < N - 2), step = Math.max(1, STEP);
  const solid = (x, z, r) => { const g = rw84Pt(T, x, z), gi = g && g.d < g.p.w / 2 + 6 ? g.i : -1; if (gi >= 0) (T.colAt[gi] || (T.colAt[gi] = [])).push({ i: gi, x, z, r, kind: 'post' }); };
  const side = (p, L) => [p.x + Math.cos(p.h) * L, p.z - Math.sin(p.h) * L], surf = (i, L) => roadSurfY(T, i * STEP, L, P[i].w);
  const tagsOf = i => { const p = P[clamp(i, 0, N - 1)], wi = C.r && C.r.w ? C.r.w[p.rwv] : -1, W = wi != null && wi >= 0 ? (C.ways || [])[wi] : null; return W ? { t: W.t || {}, id: W.id } : { t: {}, id: null }; };
  const mats = []; const panel = (F, x, y, z, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(F.w, F.h), new THREE.MeshLambertMaterial({ map: F.tex })); m.position.set(x, y, z); m.rotation.set(0, h + Math.PI, 0); G.add(m); mats.push(m); };
  // (boards over the road at course point i: a gantry's two legs and beam - none in a tunnel, the boards hung from its roof)
  const gantry = (i, boards) => { const p = P[i], fx = Math.sin(p.h), fz = Math.cos(p.h), yR = surf(i, 0), tun = !!p.rwtu, deck = p.tag === 'bridge' || !!p.wall;
    const hm = boards.length ? Math.max(...boards.map(b => b.F.h)) : 1.2, yb = yR + (tun ? 4.9 : 5.5), half = p.w / 2 + (deck ? 0.55 : 1.3), by = yb + hm * 0.5 - 0.45;
    if (!tun) { for (const sd of [1, -1]) { const [x, z] = side(p, half * sd), g = deck ? surf(i, sd * p.w / 2) + 0.9 : Math.min(gY(x, z), yR); B.box(x, g, z, 0.42, 0.42, by + 1.0 - g, p.h, galv, galv, g - 0.4); if (!deck) solid(x, z, 0.35); }
      B.box(p.x, by, p.z, 2 * half + 0.42, 0.55, 0.9, p.h, galv, galv, by); }
    for (const b of boards) { const [x, z] = side(p, b.lat); B.box(x - fx * 0.28, yb, z - fz * 0.28, b.F.w, 0.08, b.F.h, p.h, grey, grey, yb); panel(b.F, x - fx * 0.36, yb + b.F.h / 2, z - fz * 0.36, p.h);
      if (tun) B.box(x - fx * 0.2, yb + b.F.h, z - fz * 0.2, 0.12, 0.12, 0.8, p.h, galv, galv, yb + b.F.h); st.boards++; }
    st.gantries++; if (st.at.length < 60) st.at.push(['g', i, +p.x.toFixed(1), +yb.toFixed(1), +p.z.toFixed(1), boards.length]); };
  // (a board at the roadside on its exit side: on two posts, its foot 2 m up; overhead where there is no roadside to stand on)
  const roadside = (i, F, sd) => { const p = P[i]; if (p.rwtu || p.tag === 'bridge' || p.wall) return gantry(i, [{ F, lat: sd * (p.w / 2 - F.w / 2 - 0.3) }]);
    const L = sd * ((sd > 0 ? p.rl : p.rr) ? railLat(T, p) + 1.1 : p.w / 2 + 2.2), fx = Math.sin(p.h), fz = Math.cos(p.h), yR = surf(i, sd * p.w / 2), yb = yR + 2.0;
    const [cx, cz] = side(p, L + sd * F.w / 2);
    for (const u of [-0.35, 0.35]) { const [x, z] = side(p, L + sd * F.w / 2 + u * F.w), g = Math.min(gY(x, z), yR); B.box(x, g, z, 0.14, 0.14, yb + F.h - g - 0.1, p.h, galv, galv, g - 0.4); solid(x, z, 0.12); }
    B.box(cx, yb, cz, F.w, 0.08, F.h, p.h, grey, grey, yb); panel(F, cx - fx * 0.06, yb + F.h / 2, cz - fz * 0.06, p.h); st.boards++; if (st.at.length < 60) st.at.push(['r', i, +cx.toFixed(1), +yb.toFixed(1), +cz.toFixed(1)]); };
  const placed = []; const free = (i, r) => !placed.some(j => Math.abs(j - i) * step < r);
  // ---- the exits: each junction on the course's own carriageway with the slip road that leaves it going the course's way
  const links = (C.net || []).filter(L => /_link$/.test(L.hw || '') && L.x && L.x.length > 1), nt = C.nt || {};
  const ex = [];
  // (the slip road: one leaving the course's carriageway going its way, from the junction's node or - where the map has
  // the junction a little before the slip road's first node, at the gore - from up to 90 m on along the course)
  const LPn = colLP(T) || N, used = new Set();
  for (const q of C.sg || []) { if (q.k !== 'mj') continue; const f = rw84Pt(T, q.x, q.z); if (!f || f.d > f.p.w / 2 + 4) continue; const i = f.i, p = f.p;
    let lk = null, lkD = 1e18; for (const L of links) { if (used.has(L.id)) continue; const dx = L.x[0] - q.x, dz = L.z[0] - q.z, d2 = dx * dx + dz * dz; if (d2 > 8100 || d2 >= lkD) continue; const k = Math.min(L.x.length - 1, 3), hx = L.x[k] - L.x[0], hz = L.z[k] - L.z[0], hl = Math.hypot(hx, hz) || 1; if ((hx * Math.sin(p.h) + hz * Math.cos(p.h)) / hl < 0.5) continue;
      if (d2 > 16) { const g = rw84Pt(T, L.x[0], L.z[0]); if (!g || g.d > g.p.w / 2 + 6) continue; let dj = g.i - i; if (loop) { if (dj > LPn / 2) dj -= LPn; if (dj < -LPn / 2) dj += LPn; } if (dj < -5 || dj * step > 90) continue; }
      lk = L; lkD = d2; }
    if (!lk) continue; used.add(lk.id); const e = Math.min(lk.x.length - 1, 8), lat = (lk.x[e] - p.x) * Math.cos(p.h) - (lk.z[e] - p.z) * Math.sin(p.h), sd = lat >= 0 ? 1 : -1;
    const tg = nt[lk.id] || nt[String(lk.id)] || {}, dest = String(tg.ds || q.nm || '').split(';').map(s => s.trim()).filter(Boolean).slice(0, 3), refs = String(tg.dr || '').split(';').map(s => s.trim()).filter(Boolean).slice(0, 2);
    if (!dest.length) continue; ex.push({ i, sd, dest, refs, rf: q.rf, nm: q.nm }); }
  ex.sort((a, b) => a.i - b.i);
  for (const E of ex) { const ia = at(E.i - Math.round(RW84_HW.adv / step)), ig = at(E.i - Math.round(RW84_HW.gan / step));
    if (ok(ia) && (loop || E.i - Math.round(RW84_HW.adv / step) >= 2) && free(ia, RW84_HW.gap)) { roadside(ia, rw84Board(cc, { ex: E.rf, dest: E.dest, refs: E.refs, dist: '500 m' }), E.sd); placed.push(ia); }
    if (ok(ig) && (loop || E.i - Math.round(RW84_HW.gan / step) >= 2) && free(ig, 60)) { const p = P[ig], Fx = rw84Board(cc, { ex: E.rf, dest: E.dest, refs: E.refs, arrow: E.sd > 0 ? 'left' : 'right' }), boards = [{ F: Fx, lat: E.sd * Math.max(0, p.w / 2 - Fx.w / 2 - 0.2) }];
      const T2 = tagsOf(at(E.i + 30)), o2 = T2.id != null ? nt[T2.id] || nt[String(T2.id)] || {} : {}, d2 = String(o2.ds || '').split(';').map(s => s.trim()).filter(Boolean).slice(0, 2);
      if (d2.length && p.w > Fx.w * 2 + 1) { const F2 = rw84Board(cc, { dest: d2, refs: String(o2.dr || T2.t.ref || '').split(';').map(s => s.trim()).filter(Boolean).slice(0, 1), arrow: 'up' }); boards.push({ F: F2, lat: -E.sd * Math.max(0, p.w / 2 - F2.w / 2 - 0.2) }); }
      gantry(ig, boards); placed.push(ig); } }
  // ---- the toll plazas: the map's booths on the course, gathered within 80 m
  const plazas = [];
  // (a main line's plaza has its booths on the course's own way - within a couple of metres of its line; the booths of the
  // slip roads beside it, which the map has a few metres off, are the slip roads' own)
  for (const q of C.sg || []) { if (q.k !== 'toll' && q.k !== 'tgan') continue; const f = rw84Pt(T, q.x, q.z); if (!f || f.d > 2.5) continue; const i = f.i;
    let g = plazas.find(o => o.k === q.k && Math.abs(o.i - i) * step < 80); if (!g) plazas.push(g = { k: q.k, i, n: 0 }); g.n++; }
  for (const g of plazas) { const p = P[g.i], fx = Math.sin(p.h), fz = Math.cos(p.h), W = p.w, yR = surf(g.i, 0);
    if (g.k === 'tgan') { gantry(g.i, []); for (let k = -1; k <= 1; k++) { const [x, z] = side(p, k * W / 3); B.box(x, yR + 5.9, z, 0.6, 0.5, 0.35, p.h, grey); } st.tolls++; continue; }
    const nl = Math.max(1, Math.round(W / 3.6)), lw = W / nl, roofY = yR + 5.6;
    B.box(p.x, roofY, p.z, W + 3, 14, 0.9, p.h, roof, roof, roofY); // (the canopy)
    for (const sd of [1, -1]) { const [x, z] = side(p, sd * (W / 2 + 1.0)), g0 = Math.min(gY(x, z), surf(g.i, sd * W / 2)); for (const u of [-5, 5]) B.cyl(x + fx * u, g0, z + fz * u, 0.3, roofY - g0, 8, conc, false, g0 - 0.3); }
    for (let k = 1; k < nl; k++) { const L = -W / 2 + k * lw, [x, z] = side(p, L), y = surf(g.i, L);
      B.box(x, y, z, 1.1, 16, 0.25, p.h, conc, conc, y - 0.2); B.box(x, y + 0.25, z, 1.3, 2.4, 2.5, p.h, boothC, roof, y + 0.25); B.box(x, y + 1.2, z, 1.34, 1.6, 1.0, p.h, glass, false, y + 1.2);
      for (const u of [-5, 5]) B.cyl(x + fx * u, y + 0.25, z + fz * u, 0.22, roofY - y - 0.25, 8, conc, false, y);
      for (const u of [-7, -3.5, 0, 3.5, 7]) solid(x + fx * u, z + fz * u, 0.62); st.booths++; }
    st.tolls++; }
  // ---- emergency phones: the map's on the course's own side; on German and Austrian motorways where it has none, every 2 km
  const sos = [];
  for (const q of C.sg || []) { if (q.k !== 'sos') continue; const f = rw84Pt(T, q.x, q.z); if (!f || f.d > f.p.w / 2 + 14) continue; const p = f.p, lat = (q.x - p.x) * Math.cos(p.h) - (q.z - p.z) * Math.sin(p.h); if (lat * near < 0) continue; sos.push(f.i); }
  if (!sos.length && (cc === 'DE' || cc === 'AT')) for (let s = 1000; s < N * step - 200; s += RW84_HW.sos) sos.push(Math.round(s / step));
  for (const i0 of sos) { const i = at(i0); if (!ok(i)) continue; const p = P[i]; if (p.tag === 'bridge' || p.rwtu) continue;
    if (cc === 'JP') { if (!p.wall && !p.rl && !p.rr) continue; const L = near * (p.w / 2 + 0.35), [x, z] = side(p, L), y = surf(i, L); B.box(x, y + 0.9, z, 0.08, 0.7, 0.9, p.h, col('#2f7d4b')); st.phones++; continue; }
    const L = near * ((p.rl || p.rr ? railLat(T, p) : p.w / 2) + 1.2), [x, z] = side(p, L), g = gY(x, z); B.box(x, g, z, 0.42, 0.32, 1.25, p.h, orange, orange, g - 0.3); B.box(x, g + 1.25, z, 0.48, 0.38, 0.08, p.h, grey); solid(x, z, 0.3); st.phones++; }
  // ---- delineator posts
  if (/^(DE|AT|FR|IT|CH)$/.test(cc)) for (let s = 25; s < N * step - 10; s += RW84_HW.post) { const i = at(Math.round(s / step)); if (!ok(i)) continue; const p = P[i]; if (p.tag === 'bridge' || p.rwtu || p.wall) continue;
    for (const sd of [1, -1]) { if (sd > 0 ? p.rl : p.rr) continue; const L = sd * (p.w / 2 + 0.75), [x, z] = side(p, L), g = gY(x, z), y = Math.max(g, surf(i, sd * p.w / 2) - 0.1);
      B.box(x, y, z, 0.12, 0.1, 1.0, p.h, white, white, g - 0.3); B.box(x, y + 0.72, z, 0.13, 0.11, 0.22, p.h, black, black, y + 0.72); B.box(x - Math.sin(p.h) * 0.055, y + 0.76, z - Math.cos(p.h) * 0.055, 0.06, 0.01, 0.12, p.h, sd === near ? refl : white, false, y + 0.76); st.posts++; } }
  // ---- the great bridges (the map's bridge outlines, man_made=bridge, of a suspension or cable-stayed bridge, or the
  // course's own way's bridge:structure): their towers and cables. The three on the game's highways as they were built
  // (RW84_GREAT: their spans and towers as published); any other sized from its length as such bridges are built (a
  // suspension bridge's main span 0.71 of it, its towers 0.13 of the main span over the deck; a cable-stayed bridge's
  // main span half of it, towers 0.27 of it over the deck; over 1.4 km, a mast on every pier 340 m apart). Laid on the
  // straightest stretch of the course's run over it, its middle beside the course's carriageway on the far side
  { const runs = [], GB = (C.sg || []).filter(q => q.k === 'gbr' && q.X && q.X.length > 2).sort((a, b) => (a.nm ? 0 : 1) - (b.nm ? 0 : 1)), /* (a named outline first: where an unnamed one overlaps it, the named one is the bridge) */
      hit = i => { const p = P[i]; for (const q of GB) if (rw82InRing(p.x, p.z, q.X, q.Z)) return q; const k = tagsOf(i).t['bridge:structure']; return /^(suspension|cable-stayed)$/.test(k || '') ? { st: k, nm: tagsOf(i).t['bridge:name'] || '' } : null; };
    for (let i = 0; i < N; i++) { if (P[i].tag !== 'bridge') continue; const q = hit(i); if (!q) continue; let j = i; while (j + 1 < N && P[j + 1].tag === 'bridge' && hit(j + 1) === q) j++; if ((j - i) * step > 150) runs.push({ a: i, b: j, k: q.st, nm: q.nm || '' }); i = j; }
    const steel = col('#e2e4e0'), cab = col('#d9dcd8'), beam = (a, b, r, c) => rw59Beam(B, a, b, r, c), off = -near, y0 = C.y0 || 0;
    const at = (i, L) => { const p = P[clamp(Math.round(i), 0, N - 1)], [x, z] = side(p, L); return [x, p.y, z]; };
    for (const R of runs) { const G = RW84_GREAT.find(g => g.re.test(R.nm)), Lr = (R.b - R.a) * step;
      const L = G ? G.spans.reduce((a, b) => a + b, 0) : Lr, w = Math.min(Lr, L) / step;
      // (the straightest window as long as the bridge: its middle)
      let best = (R.a + R.b) / 2, bc = 1e9; for (let c = R.a + w / 2; c <= R.b - w / 2; c += 5) { const h0 = P[Math.round(c - w / 2)].h, h1 = P[Math.round(c + w / 2)].h; let tc = 0; for (let k = Math.round(c - w / 2) + 5; k <= Math.round(c + w / 2); k += 5) tc += Math.abs(Math.atan2(Math.sin(P[k].h - P[k - 5].h), Math.cos(P[k].h - P[k - 5].h))); if (tc < bc) { bc = tc; best = c; } }
      const pm = P[Math.round(best)], W = pm.w, cL = off * (W / 2 + 1.5), half = W + 2.5, c0 = best - L / 2 / step; st.great = (st.great || 0) + 1;
      const towerTop = (t, above) => { const d = P[clamp(Math.round(t), 0, N - 1)].y; return G && G.top ? Math.max(d + 25, G.top - y0) : d + above; };
      if (R.k === 'suspension') { const main = G ? G.spans[1] : Math.min(0.71 * L, 600), sideL = G ? G.spans[0] : (L - main) / 2, t0 = c0 + sideL / step, t1 = t0 + main / step, ta = c0, tb = c0 + L / step, Hab = 0.13 * main + 10;
        for (const sd of [1, -1]) { const lat = cL + sd * half;
          for (const t of [t0, t1]) { const [x, y, z] = at(t, lat), g = Math.min(gY(x, z), y - 8), yt = towerTop(t, Hab); B.box(x, g, z, 3.4, 4.4, yt - g, P[Math.round(t)].h, steel, steel, g - 1); }
          const cable = (tA, tB, yA, yB, sag) => { let prev = null; for (let k = 0; k <= 18; k++) { const u = k / 18, t = tA + (tB - tA) * u, [x, y, z] = at(t, lat), yy = yA + (yB - yA) * u - sag * 4 * u * (1 - u), q = [x, yy, z]; if (prev) beam(prev, q, 0.45, cab); prev = q; if (k > 0 && k < 18 && yy > y + 2) beam([x, y + 1.6, z], q, 0.07, cab); } };
          const yT0 = towerTop(t0, Hab), yT1 = towerTop(t1, Hab), mid = P[Math.round((t0 + t1) / 2)].y + 3;
          cable(ta, t0, P[Math.round(ta)].y + 2, yT0, -4); cable(t0, t1, yT0, yT1, (yT0 + yT1) / 2 - mid); cable(t1, tb, yT1, P[clamp(Math.round(tb), 0, N - 1)].y + 2, -4); }
        for (const t of [t0, t1]) { const [x, y, z] = at(t, cL), h = P[Math.round(t)].h, yt = towerTop(t, Hab); B.box(x, yt - 7, z, 2 * half + 3.4, 3.2, 3.0, h, steel, steel, yt - 7); B.box(x, (y + yt) / 2, z, 2 * half + 3.4, 3.2, 2.6, h, steel, steel, (y + yt) / 2); B.box(x, y - 4.5, z, 2 * half + 3.4, 3.2, 2.4, h, steel, steel, y - 4.5); } }
      else { const spans = G ? G.spans : (L > 1400 ? Array(Math.max(2, Math.round(L / 342))).fill(L / Math.max(2, Math.round(L / 342))) : [L / 4, L / 2, L / 4]);
        const multi = spans.length > 3, masts = []; let acc = 0; for (let k = 0; k < spans.length - 1; k++) { acc += spans[k]; masts.push({ t: c0 + acc / step, span: Math.max(spans[k], spans[k + 1]) }); }
        for (const M of masts) { const [x, y, z] = at(M.t, cL), h = P[Math.round(M.t)].h, Hab = G && G.mast ? G.mast : (multi ? 0.25 : 0.27) * M.span + 6, yt = towerTop(M.t, Hab), g = Math.min(gY(x, z), y - 6);
          if (multi) { B.box(x, y, z, 2.4, 4.0, yt - y, h, steel, steel, y - 0.5); } else { B.box(x, g, z, 4.2, 6.2, yt - g, h, steel, steel, g - 1); B.box(x, y - 3.4, z, 2 * half, 4.0, 2.4, h, steel, steel, y - 3.4); }
          const reach = (multi ? 0.42 : 0.45) * M.span; for (const sd of [1, -1]) for (let d = 16; d <= reach; d += multi ? 15 : 14) { const u = d / reach, [px, py, pz] = at(M.t + sd * d / step, cL); beam([x, yt - (yt - y) * 0.34 * (1 - u) - 1, z], [px, py + 1.2, pz], 0.12, cab); } } } } }
  // ---- lamps along the lit stretches the map has no lamps on
  const mapLamps = (C.pt || []).filter(o => o.k === 'lamp'), hasLamp = (x, z) => mapLamps.some(o => (o.x - x) ** 2 + (o.z - z) ** 2 < 900), glow = T.rw84Lamps = [];
  for (let s = 20; s < N * step - 10; s += RW84_HW.lamp) { const i = at(Math.round(s / step)); if (!ok(i)) continue; const p = P[i]; if (p.rwtu) continue; const tg = tagsOf(i); if (!(tg.t.lit === 'yes' || (tg.t.lit !== 'no' && (cc === 'JP' || cc === 'AE')))) continue; // (Japan's city expressways and Dubai's are lit end to end, whatever the map says)
    const med = cc === 'AE', sd = med ? -near : near, deck = p.tag === 'bridge' || !!p.wall, L = sd * (deck ? p.w / 2 + 0.35 : (p.rl || p.rr ? railLat(T, p) + 0.5 : p.w / 2 + 1.0)), [x, z] = side(p, L);
    if (hasLamp(x, z)) continue; const base = deck ? surf(i, sd * p.w / 2) + 0.9 : Math.min(gY(x, z), surf(i, sd * p.w / 2)), hh = med ? 13 : 10, lx = Math.cos(p.h), lz = -Math.sin(p.h);
    B.cyl(x, base, z, med ? 0.14 : 0.11, hh, 6, galv, null, base - 0.4);
    for (const a of med ? [1, -1] : [1]) { const ax = -sd * a * lx, az = -sd * a * lz, ry = Math.atan2(ax, az); B.box(x + ax * 1.1, base + hh - 0.15, z + az * 1.1, 0.1, 2.2, 0.1, ry, galv, galv, base + hh - 0.25); B.box(x + ax * 2.2, base + hh - 0.35, z + az * 2.2, 0.32, 0.7, 0.2, ry, col('#d9d6cc'), galv, base + hh - 0.5); glow.push({ x: x + ax * 2.2, y: base + hh - 0.55, z: z + az * 2.2 }); }
    if (!deck) solid(x, z, 0.15); st.lamps++; }
  return st;
}
// (their light after dark: one warm glow at each lamp's head, as the turbines' red lamps are drawn - see rw59LmMerge)
function rw84LampGlow(T, G, out) {
  if (!out || !T.rw84Lamps || !T.rw84Lamps.length || typeof lmGlowTex !== 'function') return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(T.rw84Lamps.flatMap(l => [l.x, l.y, l.z]), 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ map: lmGlowTex(), color: 0xffd7a0, size: 9, sizeAttenuation: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: true }));
  p.frustumCulled = false; p.visible = false; G.add(p); out.glowStreet = p;
}
// (on a course built from round 84 on, the sea is where the map has it - its sea's areas - and never in a tunnel's tube:
// the Shuto's trench through Ginza runs below the sea's level, the Wangan's and the Aqua-Line's tunnels far below it, and
// the game had taken every place below the sea's level for the sea - its sheet drawn over them, the car drowned in them.
// Its sea is drawn as the map's sea areas, not as a sheet 9 km across over everything. Each 8 m square's answer kept)
function rw84SeaHere(T, x, z) {
  const K = T.real; if (!K || !K.hzc) return true; // (a course built before round 84: the sea as it was, everywhere below its level)
  if (T.rwTun && !_rwTunOff && rwTunFloor(T, x, z) !== null) return false;
  const C = T._r84sea || (T._r84sea = { L: [], m: new Map() }); if (!C.L.length && !C.done) { C.done = 1;
    for (const A of K.wat || []) { if (A.wt !== 'sea' || !A.o) continue; for (const R of A.o) { if (!R || !R[0] || R[0].length < 3) continue; const X = R[0], Z = R[1]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < X.length; k++) { x0 = Math.min(x0, X[k]); x1 = Math.max(x1, X[k]); z0 = Math.min(z0, Z[k]); z1 = Math.max(z1, Z[k]); } C.L.push({ X, Z, x0, x1, z0, z1, H: (A.in || []).filter(h => h && h[0] && h[0].length > 2) }); } } }
  const key = Math.floor(x / 8) * 1e6 + Math.floor(z / 8); let v = C.m.get(key); if (v !== undefined) return v; v = false;
  for (const A of C.L) { if (x < A.x0 || x > A.x1 || z < A.z0 || z > A.z1) continue; if (rw82InRing(x, z, A.X, A.Z) && !A.H.some(h => rw82InRing(x, z, h[0], h[1]))) { v = true; break; } }
  if (C.m.size > 200000) C.m.clear(); C.m.set(key, v); return v;
}
function rw84SeaSheets(ctx) {
  const { T, E, G } = ctx, C = T.real; if (!C || !C.hzc || !T.land || !T.land.sea) return 0; let n = 0;
  const mat = new THREE.MeshPhongMaterial({ color: new THREE.Color(E.sea || '#2e6a86'), specular: 0x5a6a78, shininess: 70, transparent: true, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), WP = [], WI = [], y = T.land.sea.y;
  for (const A of C.wat || []) { if (A.wt !== 'sea' || !A.o) continue; for (const R of A.o) { if (!R || !R[0] || R[0].length < 4) continue; const [X, Z] = R, cv = []; let m = X.length; if (m > 3 && X[0] === X[m - 1] && Z[0] === Z[m - 1]) m--; for (let k = 0; k < m; k++) cv.push(new THREE.Vector2(X[k], Z[k]));
    const holes = (A.in || []).filter(h => h && h[0] && h[0].length > 3).map(([hx, hz]) => { const h = []; for (let k = 0; k < hx.length - 1; k++) h.push(new THREE.Vector2(hx[k], hz[k])); return h; });
    let tr; try { tr = THREE.ShapeUtils.triangulateShape(cv, holes); } catch (e) { continue; } const all = cv.concat(...holes), o = WP.length / 3;
    for (const v of all) WP.push(v.x, y, v.y); for (const t of tr) WI.push(o + t[0], o + t[2], o + t[1]); n++; } }
  for (const q of rwSquares(WP, WI, 400)) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q.pos, 3)); g.setIndex(q.idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = 2; G.add(m); }
  return n;
}
// (the convex hull of points [x, z], anticlockwise: a great bridge's outline as the builder keeps it)
function rw84Hull(P) { const Q = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of Q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = Q.length - 1; i >= 0; i--) { const p = Q[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  lo.pop(); up.pop(); return lo.concat(up).map(q => [rwR(q[0]), rwR(q[1])]); }
// (the skyline's towers past the course's own buildings: a building the map gives a height of 150 m or more within 3 km
// of the course - the Burj Khalifa from Sheikh Zayed Road, Toranomon Hills and Roppongi from the C1, Abeno Harukas from
// the Hanshin Loop - kept from the wide query with the turbines and masts (rw59Wide) as a landmark: its outline, made
// simpler, stood up to its height; one over 300 m tall set back twice as it rises, as such towers taper. Where the map
// draws a tower in parts each with its own height (the Burj Khalifa's 49), each part 150 m or taller stands from its
// own foot to its own top, the tower as the map models it; one of 40 storeys or more that the map gives no height,
// 3.4 m a storey)
function rw84SkyOf(el, t, F, D, d, h) {
  if (!(h >= 150) || d > D || d < RW_COR + 40) return null; let g = el.type === 'way' ? el.geometry : null;
  if (el.type === 'relation') { let best = null, ba = 0; for (const m of el.members || []) { if (m.role !== 'outer' || !m.geometry || m.geometry.length < 4) continue; let a = 0; const G2 = m.geometry; for (let k = 0; k < G2.length - 1; k++) a += G2[k].lon * G2[k + 1].lat - G2[k + 1].lon * G2[k].lat; if (Math.abs(a) > ba) { ba = Math.abs(a); best = G2; } } g = best; }
  if (!g || g.length < 4 || g.some(p => !p)) return null; const X0 = [], Z0 = []; for (const p of g) { const q = F.xz(p.lat, p.lon); X0.push(q[0]); Z0.push(q[1]); }
  const [X, Z] = rwSimpRing(X0, Z0, 1.5); if (X.length < 4) return null; X.pop(); Z.pop(); let cx = 0, cz = 0; for (let k = 0; k < X.length; k++) { cx += X[k]; cz += Z[k]; } cx /= X.length; cz /= X.length;
  const mh = t['building:part'] ? rwNum(t.min_height) || 0 : 0; return { k: 'sky', x: rwR(cx), z: rwR(cz), h: Math.round(h), mh: mh > 0 && mh < h ? Math.round(mh) : undefined, pt: t['building:part'] ? 1 : undefined, X: X.slice(0, 40).map(rwR), Z: Z.slice(0, 40).map(rwR), nm: t.name ? String(t.name).slice(0, 30) : undefined };
}
function rw84Sky(B, m, y) {
  const n = m.X.length, wall = new THREE.Color('#8e9fab'), top = new THREE.Color('#5d6870'), secs = m.h > 300 && !m.pt ? [[0, 0.58, 1], [0.58, 0.82, 0.72], [0.82, 1, 0.46]] : [[0, 1, 1]], base = m.mh > 0 ? y + m.mh : y - 2;
  for (const [a, b, s] of secs) { const y0 = base + (y + m.h - base) * a, y1 = y + m.h * b, P = (k) => [m.x + (m.X[k] - m.x) * s, m.z + (m.Z[k] - m.z) * s];
    for (let k = 0; k < n; k++) { const [ax, az] = P(k), [bx, bz] = P((k + 1) % n), nx = bz - az, nz = -(bx - ax); B.quad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], wall, [nx, 0, nz]); B.quad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], wall, [-nx, 0, -nz]); }
    for (let k = 0; k < n; k++) { const [ax, az] = P(k), [bx, bz] = P((k + 1) % n); B.tri([m.x, y1, m.z], [ax, y1, az], [bx, y1, bz], top, [0, 1, 0]); } }
  if (m.h > 300 && !m.pt) B.cyl(m.x, y + m.h, m.z, Math.max(0.6, m.h / 400), m.h * 0.04, 6, wall, false, y + m.h - 1); // (its spire)
}
