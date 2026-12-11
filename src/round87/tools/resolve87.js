// Round 87: the Shuto network made drivable everywhere (work/r86/world/shuto_net.json -> work/r87/world/shuto_net.json).
// The roads as tools/world86.js laid them still lay into each other where the map draws them closer than they are wide
// or the solution stacked them at the wrong heights: a parapet in another road's lane, a deck a metre over another, a
// kerb-high step. Done again from the finished roads, as a car would meet them:
// 1. Side by side. Two roads running together (within 35 degrees) that only overlap at their edges - opposite ways (a
//    dual carriageway drawn too close), or ways that do not meet (a parallel road, or a slip road at another level) - are
//    each cut back to its share of the space between their lines, leaving 0.8 m of median for both parapets. Roads that
//    lie over most of each other are not side by side: they are one surface or stacked (2).
// 2. Heights, all at once. Every point's height moved as little as it can from the solution's (and the measured decks',
//    PLATEAU's, held hardest; the game's four Shuto courses' own roads hardest of all, so the network meets them as they
//    are) while: roads meeting at a node meet; a road over another - where their surfaces overlap and they are not one
//    surface - clears it by 5.6 m (4.5 m clearance and the deck), the one on top chosen by the measured decks, then
//    GSI's survey (lvOrder), then the map's layers, then the solution; roads running together and meeting (a slip road on
//    its main road's widened deck, a merge) are one surface; a slip road held under its main road to its nose lies on
//    it; every stretch within its grade (8 %, a slip road's 9 %); smooth. Solved by repeated projection.
// 3. Parapets where the drivable surface ends: none where another road's surface goes on from the edge at its level the
//    same way or across (a junction), one where nothing does or the road beyond runs the other way (the median), and
//    none ever in another road's lane - each road's stretches split where that changes along them.
// usage: node tools/resolve87.js [in] [out]
const fs = require('fs'), path = require('path'), W = p => path.join(__dirname, '..', p);
const IN = process.argv[2] || W('work/r86/world/shuto_net.json'), OUT = process.argv[3] || W('work/r87/world/shuto_net.json');
const N = JSON.parse(fs.readFileSync(IN, 'utf8')), log = (...a) => console.log(...a), t0 = Date.now();
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const dd = (A, q) => { const o = new Float64Array(A.length); let p = 0; for (let k = 0; k < A.length; k++) { p += A[k]; o[k] = p / q; } return o; };
const unrle = (A, n, q) => { const o = new Float64Array(n); let k = 0; for (let j = 0; j + 1 < A.length; j += 2) for (let c = 0; c < A[j + 1] && k < n; c++) o[k++] = A[j] / q; return o; };
const HID = 1, WL = 2, WR = 4;
let WS = N.ways.map((w, i) => { const x = dd(w.x, 100), z = dd(w.z, 100), y = dd(w.y, 100), g = dd(w.g, 10), cs = dd(w.cs, 1000), n = x.length, f = new Uint8Array(Math.max(1, n - 1)); for (let k = 0; k + 1 < n; k++) f[k] = +w.f[k];
  return { i, w, id: w.id, main: !!w.m, ln: w.ln || 1, tu: !!w.tu, br: !!w.br, ly: w.ly | 0, n0: w.n0, n1: w.n1, n, x, z, y, g, cs, el: unrle(w.el, n, 100), er: unrle(w.er, n, 100), f }; });
const frame = R => { R.s = new Float64Array(R.n); R.h = new Float64Array(R.n); for (let k = 1; k < R.n; k++) R.s[k] = R.s[k - 1] + Math.hypot(R.x[k] - R.x[k - 1], R.z[k] - R.z[k - 1]);
  for (let k = 0; k < R.n; k++) { const a = Math.max(0, k - 1), b = Math.min(R.n - 1, k + 1); R.h[k] = Math.atan2(R.x[b] - R.x[a], R.z[b] - R.z[a]); } R.len = R.s[R.n - 1]; };
WS.forEach(frame);
const drv = (R, k) => k >= 0 && k < R.n - 1 && !(R.f[k] & HID);
const rank = R => (R.main ? 100 : 0) + R.ln * 10;
// ---- the roads that meet: at their ends' nodes, and where one ends on another's line ----
const adj = new Map(), link = (A, B) => { if (A === B) return; (adj.get(A) || adj.set(A, new Set()).get(A)).add(B); (adj.get(B) || adj.set(B, new Set()).get(B)).add(A); };
const nodeAt = new Map(); for (const R of WS) for (const [nd, k] of [[R.n0, 0], [R.n1, R.n - 1]]) { if (!nd) continue; let A = nodeAt.get(nd); if (!A) nodeAt.set(nd, A = []); A.push([R, k]); }
for (const A of nodeAt.values()) for (let a = 0; a < A.length; a++) for (let b = a + 1; b < A.length; b++) link(A[a][0], A[b][0]);
const C = 16, key = (a, b) => a * 131072 + b; let cells = new Map(), vcells = new Map();
const vgrid = () => { vcells = new Map(); for (const R of WS) for (let k = 0; k < R.n; k++) { const kk = key(Math.floor(R.x[k] / C), Math.floor(R.z[k] / C)); let A = vcells.get(kk); if (!A) vcells.set(kk, A = []); A.push([R, k]); } };
vgrid(); const endOn = []; // (a way's end on another's point, not at a shared node: [R, k, Q, j])
for (const R of WS) for (const k of [0, R.n - 1]) { const A = vcells.get(key(Math.floor(R.x[k] / C), Math.floor(R.z[k] / C))) || []; for (const [Q, j] of A) { if (Q === R) continue; if (Math.hypot(Q.x[j] - R.x[k], Q.z[j] - R.z[k]) > 0.6) continue; if ((j === 0 && Q.n0 && Q.n0 === (k ? R.n1 : R.n0)) || (j === Q.n - 1 && Q.n1 && Q.n1 === (k ? R.n1 : R.n0))) continue; endOn.push([R, k, Q, j]); link(R, Q); } }
// (where each two meeting roads meet: their shared node, one's end on the other, or a short road between them)
const JP = new Map(), jk = (A, B) => A.i < B.i ? A.i * 65536 + B.i : B.i * 65536 + A.i, addJ = (A, B, x, z) => { if (A === B) return; const kk = jk(A, B); let L = JP.get(kk); if (!L) JP.set(kk, L = []); L.push([x, z]); };
const nearJ = (A, B, x, z, r) => { const L = JP.get(jk(A, B)); return !!L && L.some(p => Math.hypot(p[0] - x, p[1] - z) < r); };
const connected = (A, B) => { if (A === B) return false; const S = adj.get(A); if (!S) return false; if (S.has(B)) return true; for (const M of S) if (M.len < 90 && adj.get(M) && adj.get(M).has(B)) return true; return false; };
for (const A of nodeAt.values()) for (let a = 0; a < A.length; a++) for (let b = a + 1; b < A.length; b++) { const [R, k] = A[a]; addJ(R, A[b][0], R.x[k], R.z[k]); }
for (const [R, k, Q] of endOn) addJ(R, Q, R.x[k], R.z[k]);
for (const M of WS) { if (M.len >= 90 || !adj.get(M)) continue; const L = [...adj.get(M)]; for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) for (const k of [0, M.n >> 1, M.n - 1]) addJ(L[a], L[b], M.x[k], M.z[k]); }
// (every drivable stretch, and every held one, in cells of 16 m; the surfaces over a point)
const grid = withHidden => { cells = new Map(); for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!withHidden && !drv(R, k)) continue; const r = Math.max(R.el[k], R.er[k], R.el[k + 1], R.er[k + 1]) + 0.5;
    for (let a = Math.floor((Math.min(R.x[k], R.x[k + 1]) - r) / C); a <= Math.floor((Math.max(R.x[k], R.x[k + 1]) + r) / C); a++) for (let b = Math.floor((Math.min(R.z[k], R.z[k + 1]) - r) / C); b <= Math.floor((Math.max(R.z[k], R.z[k + 1]) + r) / C); b++) { const kk = key(a, b); let A = cells.get(kk); if (!A) cells.set(kk, A = []); A.push(R.i * 65536 + k); } } };
const surfs = (x, z, out, pad, Y, tpad) => { out.length = 0; const A = cells.get(key(Math.floor(x / C), Math.floor(z / C))); if (!A) return out; pad = pad || 0; const tp = tpad || 0.01;
  for (const e of A) { const R = WS[e >>> 16], k = e & 65535, ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez; if (L2 < 1e-6) continue; const t = ((x - ax) * ex + (z - az) * ez) / L2; if (t < -tp || t > 1 + tp) continue;
    const tc = clamp(t, 0, 1), L = Math.sqrt(L2), lat = ((x - ax) * ez - (z - az) * ex) / L, el = R.el[k] + (R.el[k + 1] - R.el[k]) * tc, er = R.er[k] + (R.er[k + 1] - R.er[k]) * tc; if (lat > el + pad || -lat > er + pad) continue;
    const yy = Y ? Y : R.y, o = Y ? R.o : 0, latc = clamp(lat, -er, el), cs = R.cs[k] + (R.cs[k + 1] - R.cs[k]) * tc;
    out.push({ R, k, t: tc, t0: t, L, lat: latc, cs, y: yy[o + k] + (yy[o + k + 1] - yy[o + k]) * tc + cs * latc, h: Math.atan2(ex, ez), inL: el - lat, inR: er + lat }); }
  return out; };
const T = { trim: 0, merge: 0, stack: 0, hold: 0, node: 0, open: 0, shut: 0, split: 0 }, tmp = [], tmp2 = [], SJ = +(process.env.SJ || 60); // (SJ: a crossing within this of where the two roads meet is not stacked - left to the edges and parapets)

// ---- 1. side by side ----
const sideBySide = (extend, minDy) => { grid(false); minDy = minDy || 0; const EL = WS.map(R => Float64Array.from(R.el)), ER = WS.map(R => Float64Array.from(R.er));
  for (const R of WS) for (let v = 0; v < R.n; v++) { if (!drv(R, Math.min(v, R.n - 2)) && !drv(R, v - 1)) continue; const x = R.x[v], z = R.z[v], h = R.h[v], lx = Math.cos(h), lz = -Math.sin(h), A = cells.get(key(Math.floor(x / C), Math.floor(z / C))); if (!A) continue;
    const best = new Map(); // (each other road's nearest point to this one: its stretch, where along it, how far)
    for (const e of A) { const Q = WS[e >>> 16], j = e & 65535; if (Q === R) continue; const ax = Q.x[j], az = Q.z[j], ex = Q.x[j + 1] - ax, ez = Q.z[j + 1] - az, L2 = ex * ex + ez * ez; if (L2 < 1e-6) continue;
      const tc = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), dist = Math.hypot(ax + ex * tc - x, az + ez * tc - z), b = best.get(Q); if (!b || dist < b[2]) best.set(Q, [j, tc, dist]); }
    for (const [Q, [j, tc]] of best) { const ax = Q.x[j], az = Q.z[j], ex = Q.x[j + 1] - ax, ez = Q.z[j + 1] - az; if ((tc <= 0 && j === 0) || (tc >= 1 && j === Q.n - 2)) continue; // (past its end: not beside it)
      const px = ax + ex * tc, pz = az + ez * tc, d = (px - x) * lx + (pz - z) * lz;
      const ang = Math.abs(wrap(h - Math.atan2(ex, ez))), same = ang < 0.61, opp = ang > Math.PI - 0.61; if (!same && !opp) continue;
      const yQ = Q.y[j] + (Q.y[j + 1] - Q.y[j]) * tc, dy = yQ - R.y[v]; if (Math.abs(dy) >= 6 || Math.abs(dy) < minDy) continue; const conn = connected(R, Q); if (same && conn && Math.abs(dy) < 0.5) continue; // (one surface)
      const qe = d > 0 ? (same ? Q.er[j] + (Q.er[j + 1] - Q.er[j]) * tc : Q.el[j] + (Q.el[j + 1] - Q.el[j]) * tc) : (same ? Q.el[j] + (Q.el[j + 1] - Q.el[j]) * tc : Q.er[j] + (Q.er[j + 1] - Q.er[j]) * tc), mine = d > 0 ? R.el[v] : R.er[v];
      if (mine + qe <= Math.abs(d) - 0.8) continue; if (Math.abs(d) < 0.55 * (mine + qe)) continue; // (over most of each other: not side by side)
      const share = Math.abs(d) * mine / (mine + qe), lim = Math.max(1.1, share - 0.4); if (d > 0) { if (lim < EL[R.i][v] - 0.01) { EL[R.i][v] = lim; T.trim++; } } else if (lim < ER[R.i][v] - 0.01) { ER[R.i][v] = lim; T.trim++; } } }
  // (a road cut back on one side only is its own width still: the map's line is off its middle - carried out on the other side, up to 2.5 m)
  for (const R of WS) { const el = EL[R.i], er = ER[R.i]; if (extend) for (let v = 0; v < R.n; v++) { const dl = R.el[v] - el[v], dr = R.er[v] - er[v]; if (dl > 0.01 && dr <= 0.01) er[v] = R.er[v] + Math.min(2.5, dl); else if (dr > 0.01 && dl <= 0.01) el[v] = R.el[v] + Math.min(2.5, dr); } R.el = el; R.er = er; }
  log('side by side: edges cut back at', T.trim, 'points'); };
sideBySide(true); sideBySide(false);
// (a stretch held under another road's deck to a nose - not drawn, driven on the deck - that no drivable deck covers: a
// hole in the road. Opened, drawn and driven as its own)
const openHeld = () => { grid(false); let nO = 0; const tmp3 = [];
  for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (drv(R, k)) continue; let unc = 0;
    for (const t of [0.25, 0.5, 0.75]) { const x = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z = R.z[k] + (R.z[k + 1] - R.z[k]) * t, y = R.y[k] + (R.y[k + 1] - R.y[k]) * t; if (!surfs(x, z, tmp3).some(q => q.R !== R && Math.abs(q.y - y) < 1.5)) unc++; }
    if (unc >= 2) { R.f[k] &= ~HID; nO++; } }
  T.openHeld = (T.openHeld || 0) + nO; log('held stretches no deck covers, opened', nO); };
openHeld(); // (before the heights: an opened stretch joins its neighbours' surfaces or clears them like any road)

// ---- 2. heights ----
// (the measured decks, the courses' roads; GSI's levels)
const O = N.o, RR = 6378137, D2R = Math.PI / 180, merc = (lat, lon) => { const f = clamp(lat, -85.05, 85.05) * D2R; return [RR * lon * D2R, RR * Math.log(Math.tan(Math.PI / 4 + f / 2))]; }, m0 = merc(O[0], O[1]), c0 = Math.cos(O[0] * D2R), toXZ = (la, lo) => { const m = merc(la, lo); return [(m[0] - m0[0]) * c0, -(m[1] - m0[1]) * c0]; };
const OB = new Map(), OC = 4, okey = (x, z) => Math.floor(x / OC) * 1048576 + Math.floor(z / OC);
const addObs = (x, z, y, wt) => { const kk = okey(x, z); let A = OB.get(kk); if (!A) OB.set(kk, A = []); A.push([x, z, y, wt]); };
for (const o of JSON.parse(fs.readFileSync(W('work/r86/obs_shuto.json')))) { const [x, z] = toXZ(o[0], o[1]); addObs(x, z, o[2], 8); } // (for the order of two stacked roads only: the solution already holds its heights to them)
const CP = new Map(), cpk = (x, z) => Math.floor(x / 8) * 1048576 + Math.floor(z / 8); // (the courses' own roads: [x, z, y, heading])
for (const nm of ['shuto_c1_out', 'shuto_c1_in', 'shuto_bay', 'shuto_wangan']) { const fn = W('work/r87/course/' + nm + '.json'); if (!fs.existsSync(fn)) continue; const c = JSON.parse(fs.readFileSync(fn)); for (const p of c.pts) { const kk = cpk(p[0], p[1]); let A = CP.get(kk); if (!A) CP.set(kk, A = []); A.push(p); } }
const courseAt = (x, z, h, y) => { let best = null; for (let a = Math.floor((x - 3) / 8); a <= Math.floor((x + 3) / 8); a++) for (let b = Math.floor((z - 3) / 8); b <= Math.floor((z + 3) / 8); b++) for (const p of CP.get(a * 1048576 + b) || []) { const d = Math.hypot(p[0] - x, p[1] - z); if (d > 2.2 || Math.abs(wrap(p[4] - h)) > 0.4 || Math.abs(p[2] - y) > 6) continue; if (!best || d < best[1]) best = [p[2], d]; } return best ? best[0] : null; };
const obsAt = (x, z, near, r) => { let best = null; for (let a = Math.floor((x - r) / OC); a <= Math.floor((x + r) / OC); a++) for (let b = Math.floor((z - r) / OC); b <= Math.floor((z + r) / OC); b++) { const A = OB.get(a * 1048576 + b); if (!A) continue; for (const o of A) { if (Math.hypot(o[0] - x, o[1] - z) > r || Math.abs(o[2] - near) > 4) continue; if (!best || o[3] > best[1] || (o[3] === best[1] && Math.abs(o[2] - near) < Math.abs(best[0] - near))) best = [o[2], o[3]]; } } return best; };
const GL = new Map(), gkey = (x, z) => Math.floor(x / 8) * 1048576 + Math.floor(z / 8);
{ const gf = W('work/r87/gsi_mw.json'); if (fs.existsSync(gf)) for (const l of JSON.parse(fs.readFileSync(gf)).lines) for (let q = 0; q + 1 < l.xz.length; q++) { const [ax, az] = l.xz[q], [bx, bz] = l.xz[q + 1], kk = gkey((ax + bx) / 2, (az + bz) / 2); let A = GL.get(kk); if (!A) GL.set(kk, A = []); A.push([ax, az, bx, bz, l.lv]); } }
const gsiLv = (x, z, h) => { const lv = new Set(); for (let a = Math.floor((x - 8) / 8); a <= Math.floor((x + 8) / 8); a++) for (let b = Math.floor((z - 8) / 8); b <= Math.floor((z + 8) / 8); b++) for (const s of GL.get(a * 1048576 + b) || []) { const ex = s[2] - s[0], ez = s[3] - s[1], L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - s[0]) * ex + (z - s[1]) * ez) / L2, 0, 1), d = Math.hypot(x - s[0] - ex * t, z - s[1] - ez * t); if (d > 4) continue; const a2 = Math.abs(wrap(Math.atan2(ex, ez) - h)); if (a2 > 0.45 && a2 < Math.PI - 0.45) continue; lv.add(s[4]); } return lv.size === 1 ? [...lv][0] : null; };
// (all points' heights in one array; each road's first point at R.o)
let M = 0; for (const R of WS) { R.o = M; M += R.n; }
const Y = new Float64Array(M), Y0 = new Float64Array(M), IM = new Float64Array(M).fill(1), TG = new Float64Array(M), TW = new Float64Array(M);
let nObs = 0, nCourse = 0;
for (const R of WS) for (let k = 0; k < R.n; k++) { const v = R.o + k; Y[v] = Y0[v] = R.y[k]; TG[v] = R.y[k]; TW[v] = 0.02;
  const cy = courseAt(R.x[k], R.z[k], R.h[k], R.y[k]); if (cy != null) { TG[v] = cy; TW[v] = 0.6; nCourse++; } // (the network's copy of a course: as the course lies)
  else if (obsAt(R.x[k], R.z[k], R.y[k], 2.0)) { TW[v] = 0.3; nObs++; } } // (on a measured deck: held there harder)
log('points', M, 'on measured decks', nObs, 'on the courses', nCourse);
const CON = { node: [], merge: [], stack: [] };
for (const A of nodeAt.values()) for (let a = 1; a < A.length; a++) CON.node.push([A[0][0].o + A[0][1], A[a][0].o + A[a][1]]);
for (const [R, k, Q, j] of endOn) CON.node.push([R.o + k, Q.o + j]);
// (where surfaces overlap: one surface, or one over the other)
grid(true); const pairSeen = new Map(); let nUndec = 0;
const upperOf = (sa, sb, x, z) => { // (which of two overlapping roads is on top: 1 sb, -1 sa)
  const oa = obsAt(x, z, sa.y, 2.0), ob = obsAt(x, z, sb.y, 2.0); if (oa && ob && Math.abs(oa[0] - ob[0]) > 2) return ob[0] > oa[0] ? 1 : -1;
  if (Math.abs(sb.y - sa.y) > 2) return sb.y > sa.y ? 1 : -1; // (the solution's order, from the measures and the layers, where it is clear)
  const ga = gsiLv(x, z, sa.h), gb = gsiLv(x, z, sb.h); if (ga != null && gb != null && ga !== gb) return gb > ga ? 1 : -1;
  if (sa.R.tu !== sb.R.tu) return sa.R.tu ? 1 : -1; if (sa.R.ly !== sb.R.ly) return sb.R.ly > sa.R.ly ? 1 : -1;
  if (Math.abs(sb.y - sa.y) > 0.3) return sb.y > sa.y ? 1 : -1; nUndec++; return rank(sb.R) < rank(sa.R) ? 1 : -1; };
for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { const L = Math.hypot(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]); if (L < 0.05) continue; const ux = (R.x[k + 1] - R.x[k]) / L, uz = (R.z[k + 1] - R.z[k]) / L, lx = uz, lz = -ux, h = Math.atan2(ux, uz), hid = !drv(R, k);
  for (let u = Math.min(1, L / 2); u < L; u += 2) { const t = u / L, el = R.el[k] + (R.el[k + 1] - R.el[k]) * t, er = R.er[k] + (R.er[k + 1] - R.er[k]) * t;
    for (const lat of hid ? [0] : [0, el * 0.7, -er * 0.7]) { const x = R.x[k] + ux * u + lx * lat, z = R.z[k] + uz * u + lz * lat;
      for (const s of surfs(x, z, tmp, -0.2)) { if (s.R === R && Math.abs(R.s[k] - R.s[s.k]) < 60) continue; if (!drv(s.R, s.k) && !hid) continue; if (hid && !drv(s.R, s.k)) continue;
        const pk = R.i * 65536 + k, qk = s.R.i * 65536 + s.k, pr = pk < qk ? pk * 4e9 + qk : qk * 4e9 + pk, cnt = pairSeen.get(pr) || 0; if (cnt >= 2) continue; pairSeen.set(pr, cnt + 1);
        const me = { R, k, t, lat, cs: R.cs[k] + (R.cs[k + 1] - R.cs[k]) * t, y: R.y[k] + (R.y[k + 1] - R.y[k]) * t, h }, ang = Math.abs(wrap(h - s.h)), dy = s.y - (me.y + me.cs * lat);
        if (hid) { if (ang < 0.61 && Math.abs(dy) < 3) { CON.merge.push([me, s]); T.hold++; } continue; } // (held under a main road's deck: on it)
        const nj30 = nearJ(R, s.R, x, z, 30), nj150 = nj30 || nearJ(R, s.R, x, z, 150), along = ang < 0.61 || ang > Math.PI - 0.61;
        if ((ang < 1.3 && Math.abs(dy) < 1.5 && nj30) || (ang < 0.61 && Math.abs(dy) < +(process.env.MDY || 4.5) && nj150) || (ang < 0.61 && Math.abs(dy) < 0.3)) { CON.merge.push([me, s]); T.merge++; continue; } // (where they meet - at any angle right there, running together near it - or running on at one level: one surface)
        if (Math.abs(dy) >= 7.5) continue; // (well apart already; kept so by the smoothness and the measures)
        if ((along && nj150) || (!along && SJ > 0 && nearJ(R, s.R, x, z, SJ))) { T.nearJ = (T.nearJ || 0) + 1; continue; } // (running together by where they meet - a slip road climbing away from its main road - one cannot climb clear of the other there: left to the edges and parapets; one crossing another there, though, crosses over it)
        const up = upperOf(me, s, x, z); CON.stack.push(up > 0 ? [me, s] : [s, me]); T.stack++; } } } }
log('constraints: nodes', CON.node.length, 'one surface', T.merge, 'held', T.hold, 'stacked', T.stack, '(undecided order', nUndec + ')');
// (a point of a road's surface: its two points' indices and weights, its crossfall's share)
// (a point of a road's surface: its two points' indices and weights, its crossfall's part of its height)
const pt = s => { const a = s.R.o + s.k; return [a, a + 1, 1 - s.t, s.t, s.cs * s.lat]; };
const MER = CON.merge.map(([a, b]) => [pt(a), pt(b)]), STK = CON.stack.map(([lo, up]) => [pt(lo), pt(up)]);
const hAt = p => Y[p[0]] * p[2] + Y[p[1]] * p[3] + p[4];
const GMAX = WS.map(R => R.main ? 0.08 : 0.09);
// The heights as the least squares of weighted terms, each a few points' heights in a line: each point by its target
// (the solution's, a measured deck's, a course's, the ground's), each road smooth (a point on the line through its
// neighbours), each node one height, each one-surface pair one height, and - where they are not met - each stacked pair
// 5.6 m apart and each stretch within its grade (an active set, found again after each solve). Solved by conjugate
// gradients with the diagonal as preconditioner.
const rows = []; // ([idx..], [coef..], b, w)
const addRow = (I, A, b, w) => rows.push([I, A, b, w]);
for (let v = 0; v < M; v++) addRow([v], [1], TG[v], TW[v] >= 0.6 ? 40 : TW[v] >= 0.3 ? 4 : 0.6);
for (const R of WS) for (let k = 1; k + 1 < R.n; k++) { const ds1 = R.s[k] - R.s[k - 1], ds2 = R.s[k + 1] - R.s[k]; if (ds1 < 0.05 || ds2 < 0.05) continue; const m = ds1 + ds2, w = 6 / Math.max(4, m * m / 4); addRow([R.o + k - 1, R.o + k, R.o + k + 1], [-ds2 / m, 1, -ds1 / m], 0, w * 60); }
for (const [a, b] of CON.node) addRow([a, b], [1, -1], 0, 1e4);
for (const [pa, pb] of MER) addRow([pa[0], pa[1], pb[0], pb[1]], [pa[2], pa[3], -pb[2], -pb[3]], pb[4] - pa[4], 1e3);
const fixed = rows.length;
const solve = (iters) => { const nR = rows.length, Ad = new Float64Array(M); for (const [I, A, , w] of rows) for (let q = 0; q < I.length; q++) Ad[I[q]] += w * A[q] * A[q];
  const Av = (x, out) => { out.fill(0); for (const [I, A, , w] of rows) { let r = 0; for (let q = 0; q < I.length; q++) r += A[q] * x[I[q]]; r *= w; for (let q = 0; q < I.length; q++) out[I[q]] += A[q] * r; } return out; };
  const rhs = new Float64Array(M); for (const [I, A, b, w] of rows) for (let q = 0; q < I.length; q++) rhs[I[q]] += A[q] * w * b;
  const r = new Float64Array(M), z = new Float64Array(M), p = new Float64Array(M), Ap = new Float64Array(M); Av(Y, Ap); for (let v = 0; v < M; v++) { r[v] = rhs[v] - Ap[v]; z[v] = r[v] / (Ad[v] || 1); p[v] = z[v]; }
  let rz = 0; for (let v = 0; v < M; v++) rz += r[v] * z[v];
  for (let it = 0; it < iters; it++) { Av(p, Ap); let pAp = 0; for (let v = 0; v < M; v++) pAp += p[v] * Ap[v]; if (pAp <= 1e-30) break; const al = rz / pAp; let rr = 0;
    for (let v = 0; v < M; v++) { Y[v] += al * p[v]; r[v] -= al * Ap[v]; z[v] = r[v] / (Ad[v] || 1); rr += r[v] * r[v]; } let rz2 = 0; for (let v = 0; v < M; v++) rz2 += r[v] * z[v]; const be = rz2 / rz; rz = rz2; for (let v = 0; v < M; v++) p[v] = z[v] + be * p[v]; if (rr < 1e-8) break; } };
let viol = {};
const measure = round => { let mN = 0, mM = 0, mS = 0, nS = 0, mG = 0, nG = 0; for (const [a, b] of CON.node) mN = Math.max(mN, Math.abs(Y[a] - Y[b])); for (const [pa, pb] of MER) mM = Math.max(mM, Math.abs(hAt(pa) - hAt(pb)));
  for (const [lo, up] of STK) { const gap = hAt(up) - hAt(lo); if (gap < 5.5) { nS++; mS = Math.max(mS, 5.6 - gap); } }
  for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { const ds = R.s[k + 1] - R.s[k]; if (ds > 0.5) { const g = Math.abs(Y[R.o + k + 1] - Y[R.o + k]) / ds; if (g > GMAX[R.i] + 0.01) nG++; mG = Math.max(mG, g); } }
  viol = { round, node: +mN.toFixed(3), merge: +mM.toFixed(3), stackShort: nS, stackWorst: +mS.toFixed(2), steep: nG, grade: +mG.toFixed(3) }; log('heights', JSON.stringify(viol)); };
solve(400); measure(0);
// (once met, a stacked pair or a steep stretch stays in the set: no going back and forth)
const actS = new Map(), actG = new Map();
for (let round = 1; round <= 10; round++) { rows.length = fixed; let nNew = 0;
  STK.forEach(([lo, up], i) => { const gap = hAt(up) - hAt(lo); if (gap < 5.6 && !actS.has(i)) { actS.set(i, 1); nNew++; } if (actS.has(i)) addRow([up[0], up[1], lo[0], lo[1]], [up[2], up[3], -lo[2], -lo[3]], Math.max(5.65, gap) - up[4] + lo[4], 300); });
  for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { const v = R.o + k, ds = R.s[k + 1] - R.s[k], d = Y[v + 1] - Y[v], lim = GMAX[R.i] * Math.max(ds, 0.2); if (Math.abs(d) > lim && !actG.has(v)) { actG.set(v, 1); nNew++; } if (actG.has(v)) addRow([v + 1, v], [1, -1], clamp(d, -lim * 0.98, lim * 0.98), 300); }
  solve(300); measure(round); if (!nNew) break; }
if (process.env.DBG) { const who = v => { for (const R of WS) if (v >= R.o && v < R.o + R.n) return R.id + ':' + (v - R.o) + '/' + R.n + (R.main ? 'm' : 'l') + (R.tu ? 't' : '') + ' tg' + TG[v].toFixed(1) + ' y' + Y[v].toFixed(1) + ' @' + Math.round(R.x[v - R.o]) + ',' + Math.round(R.z[v - R.o]); return '?'; };
  const nv = CON.node.map(([a, b]) => [Math.abs(Y[a] - Y[b]), a, b]).sort((p, q) => q[0] - p[0]).slice(0, 4); for (const [d, a, b] of nv) log('node', d.toFixed(2), who(a), '|', who(b));
  const mv = MER.map((m, i) => [Math.abs(hAt(m[0]) - hAt(m[1])), i]).sort((p, q) => q[0] - p[0]).slice(0, 4); for (const [d, i] of mv) { const [a, b] = CON.merge[i]; log('merge', d.toFixed(2), who(a.R.o + a.k), '|', who(b.R.o + b.k)); }
  const gv = []; for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { const ds = R.s[k + 1] - R.s[k]; if (ds > 0.5) gv.push([Math.abs(Y[R.o + k + 1] - Y[R.o + k]) / ds, R.o + k]); } gv.sort((p, q) => q[0] - p[0]); for (const [g, v] of gv.slice(0, 6)) log('grade', g.toFixed(2), who(v), '|', who(v + 1));
  const sv = STK.map((m, i) => [5.6 - (hAt(m[1]) - hAt(m[0])), i]).sort((p, q) => q[0] - p[0]).slice(0, 4); for (const [d, i] of sv) { const [a, b] = CON.stack[i]; log('stack short', d.toFixed(2), who(a.R.o + a.k), '|', who(b.R.o + b.k)); } }
let moved = 0, big = 0; for (const R of WS) for (let k = 0; k < R.n; k++) { const d = Y[R.o + k] - Y0[R.o + k]; if (Math.abs(d) > 0.1) moved++; if (Math.abs(d) > 5) big++; R.y[k] = Y[R.o + k]; }
log('heights moved at', moved, 'points,', big, 'by over 5 m');
// (and side by side again, for two roads the heights left at different levels - 0.6 m or more apart - where they only
// overlap at their edges: each cut back to its share, a deck no longer over the other's lane)
sideBySide(true, 0.6);
openHeld(); // (again, after the edges were cut back once more)

// ---- 3. parapets where the drivable surface ends, each road's stretches split where that changes ----
const edgeOpen = (R, k, t, sd) => { const L = Math.hypot(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]); if (L < 1e-6) return { open: false }; const ux = (R.x[k + 1] - R.x[k]) / L, uz = (R.z[k + 1] - R.z[k]) / L, lx = uz, lz = -ux, h = Math.atan2(ux, uz);
  const e = sd > 0 ? R.el[k] + (R.el[k + 1] - R.el[k]) * t : R.er[k] + (R.er[k + 1] - R.er[k]) * t, y0 = R.y[k] + (R.y[k + 1] - R.y[k]) * t + (R.cs[k] + (R.cs[k + 1] - R.cs[k]) * t) * sd * e, bx = R.x[k] + ux * L * t, bz = R.z[k] + uz * L * t;
  const tall = R.tu ? 5.4 : 1.05; let inLane = false, beyond = 0;
  for (const off of [-0.25, -0.1, 0.05, 0.2, 0.35, 0.5, 0.62]) for (const s of surfs(bx + lx * sd * (e + off), bz + lz * sd * (e + off), tmp)) { if (s.R === R && Math.abs(R.s[k] - R.s[s.k]) < 12) continue; if (s.y > y0 - 1.85 && s.y < y0 + tall - 0.3 && Math.min(s.inL, s.inR) > 0.25) inLane = true; } // (another road's lane - 0.25 m in from its edges - within a car's reach of the wall, either side of it, at a height a car on it would strike it)
  for (const s of surfs(bx + lx * sd * (e + 0.45), bz + lz * sd * (e + 0.45), tmp)) { if (s.R === R && Math.abs(R.s[k] - R.s[s.k]) < 12) continue; if (Math.abs(s.y - y0) > 0.6) continue; beyond = Math.max(beyond, Math.abs(wrap(h - s.h)) > 2.1 ? 1 : 2); }
  return { open: inLane || beyond === 2 }; };
grid(false);
for (let ri = 0; ri < WS.length; ri++) { const R = WS[ri]; const cuts = []; // (where along each stretch the open or shut of either side changes: cut there)
  for (let k = 0; k + 1 < R.n; k++) { if (!drv(R, k)) continue; const L = Math.hypot(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), m = Math.max(1, Math.round(L / 1)); let prev = null;
    for (let q = 0; q < m; q++) { const t = (q + 0.5) / m, st = (edgeOpen(R, k, t, 1).open ? 1 : 0) | (edgeOpen(R, k, t, -1).open ? 2 : 0); if (prev !== null && st !== prev) cuts.push([k, q / m]); prev = st; } }
  if (!cuts.length) continue; // (the road's points again, with the cuts as new points between)
  const nx = [], nz = [], ny = [], ng = [], ncs = [], nel = [], ner = [], nf = [], remap = new Int32Array(R.n); let c = 0;
  for (let k = 0; k < R.n; k++) { remap[k] = nx.length; nx.push(R.x[k]); nz.push(R.z[k]); ny.push(R.y[k]); ng.push(R.g[k]); ncs.push(R.cs[k]); nel.push(R.el[k]); ner.push(R.er[k]); if (k + 1 < R.n) nf.push(R.f[k]);
    while (c < cuts.length && cuts[c][0] === k) { const t = cuts[c][1], lerp = (A) => A[k] + (A[k + 1] - A[k]) * t; nx.push(lerp(R.x)); nz.push(lerp(R.z)); ny.push(lerp(R.y)); ng.push(lerp(R.g)); ncs.push(lerp(R.cs)); nel.push(lerp(R.el)); ner.push(lerp(R.er)); nf.push(R.f[k]); c++; T.split++; } }
  R.remap = remap; R.x = Float64Array.from(nx); R.z = Float64Array.from(nz); R.y = Float64Array.from(ny); R.g = Float64Array.from(ng); R.cs = Float64Array.from(ncs); R.el = Float64Array.from(nel); R.er = Float64Array.from(ner); R.f = Uint8Array.from(nf); R.n = nx.length; frame(R); }
grid(false);
for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!drv(R, k)) continue; for (const [sd, bit] of [[1, WL], [-1, WR]]) { let o = 0; for (const t of [0.04, 0.3, 0.5, 0.7, 0.96]) if (edgeOpen(R, k, t, sd).open) o++; const had = !!(R.f[k] & bit); if (o >= 1) { R.f[k] &= ~bit; if (had) T.open++; } else { R.f[k] |= bit; if (!had) T.shut++; } } }
log('parapets: stretches split', T.split, 'opened', T.open, 'added', T.shut);
// (last, as a car would strike them - the game's parapet pieces, each carried 0.4 m on into the next piece of parapet
// (see w86WallOf), against every other road's lane: a piece any lane reaches - 0.05 m in from its edges, at a height a car
// on it would strike the piece - is opened. Whatever else decided it, no parapet stands in a lane)
{ grid(false); let nOpen = 0;
  for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!drv(R, k)) continue; for (const [sd, bit] of [[1, WL], [-1, WR]]) { if (!(R.f[k] & bit)) continue;
      const ax = R.x[k], az = R.z[k], bx = R.x[k + 1], bz = R.z[k + 1], L = Math.hypot(bx - ax, bz - az); if (L < 1e-6) continue; const ux = (bx - ax) / L, uz = (bz - az) / L, ox = uz * sd, oz = -ux * sd, tall = R.tu ? 5.4 : 1.05;
      const ea = sd > 0 ? R.el[k] : R.er[k], eb = sd > 0 ? R.el[k + 1] : R.er[k + 1], ya = R.y[k] + R.cs[k] * sd * ea, yb = R.y[k + 1] + R.cs[k + 1] * sd * eb, bot = Math.min(ya, yb) - 1.0, top = Math.max(ya, yb) + tall;
      const e0 = k > 0 && (R.f[k - 1] & bit) && drv(R, k - 1) ? 0.4 : 0, e1 = k + 2 < R.n && (R.f[k + 1] & bit) && drv(R, k + 1) ? 0.4 : 0; let hit = false;
      const Ax = ax - ux * e0 + ox * ea, Az = az - uz * e0 + oz * ea, Bx = bx + ux * e1 + ox * eb, Bz = bz + uz * e1 + oz * eb, m = Math.max(2, Math.ceil(Math.hypot(Bx - Ax, Bz - Az) / 0.2)); // (the piece's own line, end to end: where its edge narrows fast it runs across the road)
      for (let j = 0; j <= m && !hit; j++) { const px = Ax + (Bx - Ax) * j / m, pz = Az + (Bz - Az) * j / m; for (const w of [0, 0.175, 0.35]) { const x = px + ox * w, z = pz + oz * w;
          for (const q of surfs(x, z, tmp, 0.1, null, 0.35)) { if (q.R === R && Math.abs(R.s[k] - R.s[q.k]) < 3 * Math.max(1, L)) continue; if (q.t0 < -0.27 / q.L && !drv(q.R, q.k - 1)) continue; if (q.t0 > 1 + 0.27 / q.L && !drv(q.R, q.k + 1)) continue; /* (past a stretch's end: within a tyre's reach of where its lane begins or ends, or on a bend's outside, the road going on) */ if (Math.min(q.inL, q.inR) < -0.08) continue; const ym = q.y + 0.55; if (ym < bot - 0.25 || ym > top + 0.25) continue; hit = true; break; } if (hit) break; } }
      if (hit) { R.f[k] &= ~bit; nOpen++; } } }
  T.openLane = nOpen; log('parapets in a lane opened', nOpen); }
// (the network's other records point at a road's points: moved with the cuts)
for (const arr of [N.close || [], N.toll || [], N.names || []]) for (const c of arr) { const R = WS[c[0]]; if (R && R.remap) c[1] = R.remap[clamp(c[1], 0, R.remap.length - 1)]; }
const dq = (A, q) => { const o = []; let p = 0; for (const v of A) { const n = Math.round(v * q); o.push(n - p); p = n; } return o; };
const rle = (A, q) => { const o = []; for (const v of A) { const n = Math.round(v * q); if (o.length && o[o.length - 2] === n) o[o.length - 1]++; else o.push(n, 1); } return o; };
for (const R of WS) { const w = R.w; w.x = dq(R.x, 100); w.z = dq(R.z, 100); w.y = dq(R.y, 100); w.g = dq(R.g, 10); w.cs = dq(R.cs, 1000); w.el = rle(R.el, 100); w.er = rle(R.er, 100); let f = ''; for (let k = 0; k + 1 < R.n; k++) f += String(R.f[k] & 7); w.f = f; }
N.made = new Date().toISOString().slice(0, 10); N.r87 = Object.assign({}, T, { viol }); fs.mkdirSync(path.dirname(OUT), { recursive: true }); const txt = JSON.stringify(N); fs.writeFileSync(OUT, txt);
log('written', (txt.length / 1e6).toFixed(2), 'MB in', ((Date.now() - t0) / 1000).toFixed(1), 's');
