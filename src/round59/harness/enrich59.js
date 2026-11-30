// Round 59: the game's real courses brought up to date with what the pack builder (rwBuildPack) now keeps - the map's
// buildings' tags and parts, car parks and their bays, every point that stands by the roads with its road and the way it
// faces, the power lines with their towers and poles (rw59Extras), and the skyline's turbines and tall towers from 12 km
// round (rw59Wide) - fetched now in the boxes the pack's own were (rwSvBoxes). On the Ring's courses, the state survey's
// 3D buildings (work/r59/l2, harness/lod2_59.py) added as the pack's l2, each matched to the map's outline it stands
// for: where the survey covers a map outline the survey's is drawn (b.l2c), where the map's outline is drawn the survey's
// building in it is left out (skip), and a grandstand stays the game's stand at the survey's height. Everything else in
// the pack (its line, roads, land, pits, T13) is left as it was. Writes work/r59/packs/<name>.json and prints what each
// course has. NAMES env: the packs (default all)
const L = require('./lib50'), fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '../work/site58/real'), OUT = path.join(__dirname, '../work/r59/packs'), L2 = path.join(__dirname, '../work/r59/l2');
const NAMES = (process.env.NAMES || fs.readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => f.replace('.json', '')).join(' ')).split(/\s+/).filter(Boolean);
const L2SRC = '©GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet]';

// ---- geometry for the survey's matching (in the pack's frame, metres) ----
const inRing = (x, z, X, Z) => { let c = false; for (let k = 0, j = X.length - 1; k < X.length; j = k++) if ((Z[k] > z) !== (Z[j] > z) && x < (X[j] - X[k]) * (z - Z[k]) / (Z[j] - Z[k]) + X[k]) c = !c; return c; };
const bbox = (X, Z) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let k = 0; k < X.length; k++) { a = Math.min(a, X[k]); b = Math.max(b, X[k]); c = Math.min(c, Z[k]); d = Math.max(d, Z[k]); } return [a, b, c, d]; };
// (points spread over an outline, about one every s metres, at most n: for how much of it lies inside another)
function samples(X, Z, s, n) { const [x0, x1, z0, z1] = bbox(X, Z); let st = s; while (((x1 - x0) / st + 1) * ((z1 - z0) / st + 1) > n) st *= 1.4; const out = [];
  for (let x = x0 + st / 2; x < x1; x += st) for (let z = z0 + st / 2; z < z1; z += st) if (inRing(x, z, X, Z)) out.push([x, z]);
  if (!out.length) { let cx = 0, cz = 0; for (let k = 0; k < X.length; k++) { cx += X[k]; cz += Z[k]; } out.push([cx / X.length, cz / X.length]); } return out; }
class Grid { constructor(c) { this.c = c; this.m = new Map(); } add(bb, v) { const c = this.c; for (let i = Math.floor(bb[0] / c); i <= Math.floor(bb[1] / c); i++) for (let j = Math.floor(bb[2] / c); j <= Math.floor(bb[3] / c); j++) { const k = i + ',' + j; (this.m.get(k) || this.m.set(k, []).get(k)).push(v); } }
  at(x, z) { return this.m.get(Math.floor(x / this.c) + ',' + Math.floor(z / this.c)) || []; } }


// (a map outline's part the survey's buildings leave out: the cells of 0.5 m inside it and outside them, opened by 2 m - a
// sliver narrower than 4 m, where the two outlines are a metre or two apart, goes - each part left of 60 m2 or more
// traced round its cells' edges and simplified to 0.6 m)
function remainders(b, near) {
  const C = 0.5, ER = 4, x0 = Math.min(...b.x), x1 = Math.max(...b.x), z0 = Math.min(...b.z), z1 = Math.max(...b.z), nx = Math.ceil((x1 - x0) / C), nz = Math.ceil((z1 - z0) / C);
  if (nx * nz > 400000) return []; const M = new Uint8Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let k = 0; k < nx; k++) { const x = x0 + (k + 0.5) * C, z = z0 + (j + 0.5) * C; if (inRing(x, z, b.x, b.z) && !near.some(r => inRing(x, z, r[0], r[1]))) M[j * nx + k] = 1; }
  const morph = (A, all) => { const B = new Uint8Array(A.length); for (let j = 0; j < nz; j++) for (let k = 0; k < nx; k++) { let a1 = 1, a0 = 0; for (let dj = -ER; dj <= ER && (all ? a1 : !a0); dj++) for (let dk = -ER; dk <= ER; dk++) { const jj = j + dj, kk = k + dk, v = jj < 0 || jj >= nz || kk < 0 || kk >= nx ? 0 : A[jj * nx + kk]; if (v) a0 = 1; else a1 = 0; } B[j * nx + k] = all ? a1 : a0; } return B; };
  const O = morph(morph(M, true), false); for (let q = 0; q < O.length; q++) O[q] = O[q] & M[q];
  // (each region's cells' outer edges, linked into loops: the filled cell on the left)
  const out = [], seen = new Uint8Array(O.length);
  for (let s0 = 0; s0 < O.length; s0++) { if (!O[s0] || seen[s0]) continue; const cells = [], st = [s0]; seen[s0] = 1;
    while (st.length) { const c = st.pop(); cells.push(c); const j = (c / nx) | 0, k = c % nx; for (const [dj, dk] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const jj = j + dj, kk = k + dk; if (jj < 0 || jj >= nz || kk < 0 || kk >= nx) continue; const t = jj * nx + kk; if (O[t] && !seen[t]) { seen[t] = 1; st.push(t); } } }
    if (cells.length * C * C < 60) continue; const inC = new Set(cells), E = new Map(), key = (k, j) => k + ',' + j, add = (a, b2) => { const k0 = key(...a); (E.get(k0) || E.set(k0, []).get(k0)).push(b2); };
    for (const c of cells) { const j = (c / nx) | 0, k = c % nx, f = (jj, kk) => jj >= 0 && jj < nz && kk >= 0 && kk < nx && inC.has(jj * nx + kk);
      if (!f(j - 1, k)) add([k, j], [k + 1, j]); if (!f(j, k + 1)) add([k + 1, j], [k + 1, j + 1]); if (!f(j + 1, k)) add([k + 1, j + 1], [k, j + 1]); if (!f(j, k - 1)) add([k, j + 1], [k, j]); }
    let best = null; while (E.size) { const [k0, L] = E.entries().next().value; let cur = k0.split(',').map(Number), loop = [cur];
      for (let g = 0; g < 200000; g++) { const ks = key(...cur), L2 = E.get(ks); if (!L2 || !L2.length) break; const nx2 = L2.pop(); if (!L2.length) E.delete(ks); cur = nx2; if (cur[0] === loop[0][0] && cur[1] === loop[0][1]) break; loop.push(cur); }
      let A = 0; for (let q = 0, w = loop.length - 1; q < loop.length; w = q++) A += (loop[w][0] + loop[q][0]) * (loop[w][1] - loop[q][1]); A = Math.abs(A / 2) * C * C; if (!best || A > best.A) best = { loop, A }; }
    if (!best || best.A < 60) continue;
    // (simplified: Douglas-Peucker to 0.6 m, in metres)
    const P = best.loop.map(([k, j]) => [x0 + k * C, z0 + j * C]), dp = (a, b2) => { let m = -1, md = 0; const ax = P[a][0], az = P[a][1], ex = P[b2][0] - ax, ez = P[b2][1] - az, L = Math.hypot(ex, ez) || 1e-9;
      for (let q = a + 1; q < b2; q++) { const d = Math.abs((P[q][0] - ax) * ez - (P[q][1] - az) * ex) / L; if (d > md) { md = d; m = q; } } return md > 0.6 ? dp(a, m).concat(dp(m, b2).slice(1)) : [a, b2]; };
    const half = P.length >> 1, idx = dp(0, half).concat(dp(half, P.length - 1).slice(1)), R = idx.map(q => P[q]); if (R.length > 3 && R[0][0] === R[R.length - 1][0] && R[0][1] === R[R.length - 1][1]) R.pop();
    if (R.length >= 3) out.push({ x: R.map(p => Math.round(p[0] * 10) / 10), z: R.map(p => Math.round(p[1] * 10) / 10), a: Math.round(best.A) }); }
  return out;
}
function addL2(K, units) {
  const B = K.bld || [], rings = u => [u.g || []].concat(u.g2 || []).filter(g => g.length >= 6).map(g => { const X = [], Z = []; for (let k = 0; k + 1 < g.length; k += 2) { X.push(u.c[0] + g[k] / 10); Z.push(u.c[1] + g[k + 1] / 10); } return [X, Z]; });
  const UG = new Grid(25), BG = new Grid(25), UR = units.map(rings);
  units.forEach((u, k) => { for (const [X, Z] of UR[k]) UG.add(bbox(X, Z), [k, X, Z]); });
  B.forEach((b, k) => BG.add(bbox(b.x, b.z), k));
  const inUnit = (x, z) => UG.at(x, z).some(([, X, Z]) => inRing(x, z, X, Z)), inBld = (x, z) => { for (const k of BG.at(x, z)) if (inRing(x, z, B[k].x, B[k].z)) return k; return -1; };
  // (how much of each map outline the survey's buildings cover; how much of each survey building lies in which outline)
  const cov = B.map(b => { const S = samples(b.x, b.z, 1.0, 600); return S.filter(([x, z]) => inUnit(x, z)).length / S.length; });
  const isStand = b => b.u === 'stand' || b.k === 8 && /stand|tribüne|tribune/i.test(b.name || '');
  // (what the game draws in its own way: T13's stand, what stands in its stop area)
  const own = []; for (const st of K.stand || []) own.push([[st.fx[0], st.fx[1], st.bx[1], st.bx[0]], [st.fz[0], st.fz[1], st.bz[1], st.bz[0]]]);
  for (const o of K.obj || []) if (o.k === 'cabin' || o.k === 'pump' || o.k === 'footbridge') { const P = o.k === 'footbridge' ? [o.a, o.b] : [o.a, o.b]; const h = Math.atan2(P[1][0] - P[0][0], P[1][1] - P[0][1]), lx = Math.cos(h), lz = -Math.sin(h), w = (o.w || 2) / 2 + 1.5;
    own.push([[P[0][0] - lx * w, P[1][0] - lx * w, P[1][0] + lx * w, P[0][0] + lx * w], [P[0][1] - lz * w, P[1][1] - lz * w, P[1][1] + lz * w, P[0][1] + lz * w]]); }
  const st = { units: units.length, matched: 0, l2c: 0, skipOsm: 0, skipStand: 0, skipOwn: 0, alone: 0, parts: 0 }; // (skipOsm, skipStand: survey buildings whose most is under a map outline drawn, a grandstand - drawn but for their faces there)
  for (const [k, u] of units.entries()) {
    const S = [].concat(...UR[k].map(([X, Z]) => samples(X, Z, 1.0, 300))), cnt = new Map(); for (const [x, z] of S) { const bi = inBld(x, z); if (bi >= 0) cnt.set(bi, (cnt.get(bi) || 0) + 1); }
    let bi = -1, bc = 0; for (const [i, c] of cnt) if (c > bc) { bc = c; bi = i; } if (bi >= 0 && bc / S.length >= 0.3) { u.bi = bi; st.matched++; } else st.alone++;
    if (own.some(([X, Z]) => S.filter(([x, z]) => inRing(x, z, X, Z)).length >= 0.3 * S.length)) { u.skip = 1; st.skipOwn++; continue; } }
  // (an outline the survey covers for the most part, or by more than a quarter with a survey building's middle in it: the survey's drawn)
  B.forEach((b, i) => { delete b.l2c; if (isStand(b)) return; const mids = units.some(u => u.bi === i); if (cov[i] >= 0.4 || cov[i] >= 0.25 && mids) { b.l2c = 1; st.l2c++; } });
  // (a survey building is drawn but for its faces inside a map outline the game draws - see rw59L2Draw: an outline the
  // survey covers too little of, a grandstand, a pit building - so one survey building over several outlines keeps its
  // part over each that is the survey's: the ring°werk's, 23,000 m2 under the BMW stand, the boulevard and the arena)
  for (const u of units) { if (u.skip || !(u.bi >= 0)) continue; const b = B[u.bi]; if (isStand(b)) st.skipStand++; else if (!b.l2c) st.skipOsm++;
    if (!b.l2c) continue; const o = {}; if (b.u) o.u = b.u; if (b.col) o.col = b.col; if (b.rcol) o.rcol = b.rcol; if (b.name) o.n = b.name; if (Object.keys(o).length) u.o = o; }
  // (a grandstand as tall as the survey's roof over its own outline)
  B.forEach((b, i) => { if (!isStand(b)) return; let top = 0; units.forEach((u, k) => { if (u.skip) return; for (const A of u.r || []) for (let q = 0; q + 2 < A.length; q += 3) { const x = u.c[0] + A[q] / 10, z = u.c[1] + A[q + 2] / 10; if (inRing(x, z, b.x, b.z)) top = Math.max(top, A[q + 1] / 10); } });
    if (top > 3) b.hs = Math.round(top * 10) / 10; });
  // (what of a covered map outline the survey leaves out - a part as big as a room or more, not a sliver - drawn from the map)
  st.rem = 0; st.remA = 0; for (const b of B) { delete b.rem; if (!b.l2c || b.pit) continue; const bb = bbox(b.x, b.z);
    const near2 = []; units.forEach((u, k) => { if (u.skip) return; for (const [X, Z] of UR[k]) { const ub = bbox(X, Z); if (ub[1] >= bb[0] && ub[0] <= bb[1] && ub[3] >= bb[2] && ub[2] <= bb[3]) near2.push([X, Z]); } });
    const R = remainders(b, near2); if (R.length) { b.rem = R; st.rem += R.length; st.remA += R.reduce((a2, r) => a2 + r.a, 0); } }
  // (the map's building parts over the survey's buildings: the survey's drawn)
  for (const p of K.bpart || []) { delete p.l2c; const bi = inBld(p.cx, p.cz); if (bi >= 0 && B[bi].l2c || inUnit(p.cx, p.cz) && units.some((u, k) => !u.skip && UR[k].some(([X, Z]) => inRing(p.cx, p.cz, X, Z)))) { p.l2c = 1; st.parts++; } }
  K.l2 = units; if (!/LVermGeoRP/.test(K.src || '')) K.src = (K.src || '') + '; buildings (3D): ' + L2SRC;
  return st;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(path.join(__dirname, '../work/site59/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rw59Extras === 'function' && typeof RWNet === 'object', { timeout: 120000 });
  for (const name of NAMES) {
    const txt = fs.readFileSync(path.join(SRC, name + '.json'), 'utf8'), t0 = Date.now();
    const r = await H.page.evaluate(async (txt) => {
      const K = JSON.parse(txt), F = rwFrame(K.o[0], K.o[1]), RX = K.r.x, RZ = K.r.z;
      // (the course's line as rwBuildPack's nearLine has it)
      const SH = new SHash(40); for (let k = 0; k < RX.length - 1; k++) { const L = Math.hypot(RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]); for (let d = 0; d <= L; d += 10) { const f = L ? d / L : 0; SH.add(RX[k] + (RX[k + 1] - RX[k]) * f, RZ[k] + (RZ[k + 1] - RZ[k]) * f, k); } }
      const nearLine = (x, z, r) => { let best = 1e9; SH.query(x, z, r, (k) => { const ax = RX[k], az = RZ[k], ex = RX[k + 1] - ax, ez = RZ[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); best = Math.min(best, Math.hypot(x - ax - ex * t, z - az - ez * t)); }); return best; };
      const els = new Map(); let nb = 0;
      for (const bx of rwSvBoxes(RX, RZ, F, RW_COR + 40, 2500)) { const bb = bx.map(v => v.toFixed(5)).join(','); const J = await RWNet.overpass(rw59Query(bb), 240000); for (const el of J.elements || []) els.set(el.type[0] + el.id, el); nb++; }
      const look = rwLookFor(K.o[0], K.o[1], 0, false), bld0 = (K.bld || []).length;
      const ex = rw59Extras(els, F, (x, z) => nearLine(x, z, RW_COR + 320), RW_COR, K.bld, look);
      const old = { pt: (K.pt || []).length, pw: (K.pw || []).length };
      K.pt = ex.pt; K.pw = ex.pw; K.bpart = ex.bpart; K.pk = ex.pk; K.ps = ex.ps;
      // (each car park's land cover as the map surfaces it: the pack's paved areas matched to the car parks by their middles and size)
      const ring = (X, Z) => { let a = 0, cx = 0, cz = 0; for (let k = 0, j = X.length - 1; k < X.length; j = k++) { a += (X[j] + X[k]) * (Z[j] - Z[k]); cx += X[k]; cz += Z[k]; } return [Math.abs(a / 2), cx / X.length, cz / X.length]; }; let lcN = 0;
      const PK = K.pk.filter(p => rw59ParkLc(p.sf) !== 'paved').map(p => [p, ...ring(p.x, p.z)]);
      for (const A of K.lc || []) { if (A.k !== 'paved' || !A.o || !A.o.length) continue; const [a, cx, cz] = ring(A.o[0][0], A.o[0][1]);
        for (const [p, a2, x2, z2] of PK) if (Math.hypot(x2 - cx, z2 - cz) < Math.max(4, Math.sqrt(a) * 0.1) && a2 > a * 0.7 && a2 < a * 1.4) { A.k = rw59ParkLc(p.sf); lcN++; break; } }
      // (the skyline: 12 km round the course's extent)
      let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (let k = 0; k < RX.length; k += 5) { const q = F.ll(RX[k], RZ[k]); a0 = Math.min(a0, q[0]); a1 = Math.max(a1, q[0]); b0 = Math.min(b0, q[1]); b1 = Math.max(b1, q[1]); }
      const dla = 12000 / 110574, dlo = 12000 / (111320 * Math.cos(K.o[0] * Math.PI / 180)), J = await RWNet.overpass(rw59WideQuery([a0 - dla, b0 - dlo, a1 + dla, b1 + dlo].map(v => v.toFixed(5)).join(',')), 240000), m = new Map();
      for (const el of J.elements || []) m.set(el.type[0] + el.id, el); const W = rw59Wide(m, F, rw59NearFar(RX, RZ), 12000); K.wt = W.wt; K.lm = W.lm; K.r59 = 1;
      const kinds = {}; for (const p of K.pt) kinds[p.k] = (kinds[p.k] || 0) + 1;
      const uses = {}; for (const b of K.bld) if (b.u) uses[b.u] = (uses[b.u] || 0) + 1;
      const roofs = { rd: K.bld.filter(b => b.rd != null).length, ro: K.bld.filter(b => b.ro).length, rs: K.bld.filter(b => b.rs).length, bp: K.bld.filter(b => b.bp).length, id: K.bld.filter(b => b.id).length };
      const pwS = {}; for (const l of K.pw) for (const v of l.s || []) pwS[v] = (pwS[v] || 0) + 1;
      return { json: JSON.stringify(K), out: { lcParks: lcN, boxes: nb, els: els.size, bld: bld0, matched: roofs.id, uses, roofs, parts: K.bpart.length, pk: K.pk.length, ps: K.ps.length, pt: [old.pt, K.pt.length], kinds, pw: [old.pw, K.pw.length], supports: pwS, wt: K.wt.length, lm: K.lm.length, lmK: K.lm.map(l => l.k + ':' + Math.round(l.h)).slice(0, 12) } };
    }, txt);
    let K = JSON.parse(r.json), l2 = null;
    const f2 = path.join(L2, name + '.json'); if (fs.existsSync(f2)) l2 = addL2(K, JSON.parse(fs.readFileSync(f2, 'utf8')));
    // (the roofs' colours from the state's aerial photo, where harness/roof59.py measured them)
    const f3 = path.join(__dirname, '../work/r59/rc', name + '.json'); let rcN = null; if (fs.existsSync(f3)) { const RC = JSON.parse(fs.readFileSync(f3, 'utf8')); rcN = [0, 0];
      for (const u of K.l2 || []) { delete u.rc; if (RC.l2[u.id]) { u.rc = RC.l2[u.id]; rcN[0]++; } }
      (K.bld || []).forEach((b, i) => { delete b.rcp; if (RC.bld[String(i)]) { b.rcp = RC.bld[String(i)]; rcN[1]++; } });
      if (!/roofs' colours/.test(K.src || '')) K.src = (K.src || '') + '; roofs\' colours: aerial photo ' + L2SRC; }
    fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify(K));
    console.log(name.padEnd(13), ((Date.now() - t0) / 1000).toFixed(0) + ' s', (fs.statSync(path.join(OUT, name + '.json')).size / 1e6).toFixed(2) + ' MB', JSON.stringify(r.out), l2 ? 'l2 ' + JSON.stringify(l2) : '', rcN ? 'roof colours ' + JSON.stringify(rcN) : '');
  }
  console.log('net', JSON.stringify(L.stats), 'errors', H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4));
  await H.close();
})();
