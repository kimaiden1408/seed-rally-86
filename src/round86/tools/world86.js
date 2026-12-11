// Round 86: the Shuto Expressway network for the game, from the map (work/r86/net/shuto.json) and the one height
// solution over it (work/r86/solve86.json, tools/solve86.js): every carriageway and slip road as the game drives and
// draws it - its line, its deck's height, its crossfall, its two edges, which stretches are drawn and which of its edges
// have a parapet - with every junction built as round 85 builds the course's (see hw85junc.js), here between any two of
// the network's roads: where a road diverges from another or merges into it, the main road widened by its
// speed-change lane and the slip road's lane beside it to the slip road's nose, the slip road held level with the main
// road to its nose and eased into its own heights after, its own deck and parapets beginning at the nose, a crash
// cushion there; the main road's parapet on that side at its widened edge. A parapet stands at every edge but where
// another of the network's roads runs on beside it, the same way and level with it (one deck: the lanes are open to each
// other). The network's ends closed: a slip road where it reaches the street, a road where another operator's begins.
// Writes work/r86/world/shuto_net.json (see the runtime, w86world.js, for its form). usage: node tools/world86.js
const fs = require('fs'), path = require('path'), W = p => path.join(__dirname, '..', p);
const D2R = Math.PI / 180, clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const NET = JSON.parse(fs.readFileSync(W('work/r86/net/shuto.json'))), SOL = JSON.parse(fs.readFileSync(W('work/r86/solve86.json')));
const PTS = JSON.parse(fs.readFileSync(W('work/r86/osm/points.json')));
const RW85 = { nose: 1.2, look: 700, wl: 3.25 }, LENS = { Ld: 50, La: 90, Lt: 30 }; // (round 85's: Japan's urban expressways, design speed under 80 km/h)
const RW_R = 6378137; function rwMerc(lat, lon) { const f = clamp(lat, -85.05, 85.05) * D2R; return [RW_R * lon * D2R, RW_R * Math.log(Math.tan(Math.PI / 4 + f / 2))]; }
const O = SOL.o, M0 = rwMerc(O[0], O[1]), C0 = Math.cos(O[0] * D2R), xz = (la, lo) => { const m = rwMerc(la, lo); return [(m[0] - M0[0]) * C0, -(m[1] - M0[1]) * C0]; };
const log = (...a) => console.log(...a);

// ---- the ways ----
// (each resampled to points at most 6 m apart, the solver's own kept; its width as round 85 builds an urban expressway:
// 3.25 m lanes and 0.85 m shoulders on a main road, a slip road's lanes 3.5 m and its shoulders a metre)
const WAYS = [], byId = new Map();
for (const w of NET.ways) {
  const S = SOL.ways[w.id]; if (!S || S.V.length < 2) continue; const t = w.tags, main = t.highway === 'motorway';
  const lnT = parseInt(t.lanes, 10), ln = lnT > 0 && lnT < 9 ? lnT : main ? 2 : 1;
  const wd = main ? clamp(ln * 3.25 + 1.7, 5, 24) : lnT > 0 ? clamp(ln * 3.5 + 2.0, 5, 16) : 6.2;
  const X = [], Z = [], Y = [], G = [], N = []; const V = S.V;
  for (let k = 0; k < V.length; k++) {
    if (k) { const d = Math.hypot(V[k][0] - V[k - 1][0], V[k][1] - V[k - 1][1]), m = Math.ceil(d / 6); for (let q = 1; q < m; q++) { const f = q / m; X.push(V[k - 1][0] + (V[k][0] - V[k - 1][0]) * f); Z.push(V[k - 1][1] + (V[k][1] - V[k - 1][1]) * f); Y.push(V[k - 1][3] + (V[k][3] - V[k - 1][3]) * f); G.push(V[k - 1][4] + (V[k][4] - V[k - 1][4]) * f); N.push(0); } }
    X.push(V[k][0]); Z.push(V[k][1]); Y.push(V[k][3]); G.push(V[k][4]); N.push(V[k][5] || 0); }
  const n = X.length, s = [0]; for (let k = 1; k < n; k++) s.push(s[k - 1] + Math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]));
  const R = { i: WAYS.length, id: w.id, main, ref: t.ref || '', nm: t.name || '', ln, w: wd, br: S.br, tu: S.tu, L: S.L, x: X, z: Z, y: Y, y0: Y.slice(), g: G, nd: N, s, n,
    el: new Float64Array(n).fill(wd / 2), er: new Float64Array(n).fill(wd / 2), hid: new Uint8Array(Math.max(1, n - 1)), cs: new Float64Array(n), hold: null, len: s[n - 1] };
  R.h = new Float64Array(n); for (let k = 0; k < n; k++) { const a = Math.max(0, k - 1), b = Math.min(n - 1, k + 1); R.h[k] = Math.atan2(X[b] - X[a], Z[b] - Z[a]); }
  WAYS.push(R); byId.set(w.id, R);
}
log('ways', WAYS.length, 'points', WAYS.reduce((a, r) => a + r.n, 0));
// (crossfall: the superelevation a curve is built with for 60 km/h, at most 6 %, eased in along 30 m; - toward the inside)
for (const R of WAYS) { const n = R.n, k0 = new Float64Array(n);
  for (let k = 1; k < n - 1; k++) { const ds = (R.s[k + 1] - R.s[k - 1]) || 1; k0[k] = wrap(Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]) - Math.atan2(R.x[k] - R.x[k - 1], R.z[k] - R.z[k - 1])) / (ds / 2); }
  for (let k = 0; k < n; k++) { let a = 0, c = 0; for (let j = k - 1; j >= 0 && R.s[k] - R.s[j] < 15; j--) { a += k0[j]; c++; } for (let j = k; j < n && R.s[j] - R.s[k] < 15; j++) { a += k0[j]; c++; } const kap = c ? a / c : 0; R.cs[k] = -Math.sign(kap) * Math.min(0.06, 278 * Math.abs(kap) / 9.81 * 0.5); } }

// ---- the solution's steep steps eased: each road's profile kept within its class's grade (7 %, a slip road's 8 %) - its
// ends and every node it shares with another road held where the solution put them; where two held points are
// further apart than the grade allows, the steepest even grade between them (the solution meets an anchor there it
// could not reach: a slip road's deck kept over the street to its very end, a tube's end held at its portal) ----
{ const shared = new Map(); for (const R of WAYS) for (let k = 0; k < R.n; k++) if (R.nd[k]) shared.set(R.nd[k], (shared.get(R.nd[k]) || 0) + 1); let nEased = 0;
  for (const R of WAYS) { const pin = new Uint8Array(R.n); pin[0] = pin[R.n - 1] = 1; for (let k = 1; k + 1 < R.n; k++) if (R.nd[k] && shared.get(R.nd[k]) > 1) pin[k] = 1;
    const gmax = R.main ? 0.07 : 0.08, Y = R.y, before = Float64Array.from(Y);
    for (let a = 0; a < R.n - 1;) { let b = a + 1; while (b < R.n - 1 && !pin[b]) b++; const need = Math.abs(Y[b] - Y[a]) / Math.max(1, R.s[b] - R.s[a]), g = Math.max(gmax, need * 1.0001);
      for (let it = 0; it < 4; it++) { for (let k = a + 1; k < b; k++) { const ds = R.s[k] - R.s[k - 1]; Y[k] = clamp(Y[k], Y[k - 1] - g * ds, Y[k - 1] + g * ds); } for (let k = b - 1; k > a; k--) { const ds = R.s[k + 1] - R.s[k]; Y[k] = clamp(Y[k], Y[k + 1] - g * ds, Y[k + 1] + g * ds); } }
      a = b; }
    for (let k = 0; k < R.n; k++) if (Math.abs(Y[k] - before[k]) > 0.05) { nEased++; } R.y0 = Float64Array.from(Y); }
  log('points eased to the grade', nEased); }

// ---- the graph: the ways' points at the map's nodes ----
const byNode = new Map(); for (const R of WAYS) for (let k = 0; k < R.n; k++) if (R.nd[k]) { let A = byNode.get(R.nd[k]); if (!A) byNode.set(R.nd[k], A = []); A.push([R, k]); }
// (the roads that leave a node and come into it: each an arm - its way, its point there, the way it runs from the node
// along the way's points, whether the traffic on it comes in or goes out, its heading as the traffic runs, 12 m from the node)
function armsAt(nd) { const out = [];
  for (const [R, k] of byNode.get(nd) || []) for (const dir of [1, -1]) { const k2 = k + dir; if (k2 < 0 || k2 >= R.n) continue; let j = k; while (j + dir >= 0 && j + dir < R.n && Math.abs(R.s[j] - R.s[k]) < 12) j += dir;
    const io = dir > 0 ? 'out' : 'in', hf = io === 'out' ? Math.atan2(R.x[j] - R.x[k], R.z[j] - R.z[k]) : Math.atan2(R.x[k] - R.x[j], R.z[k] - R.z[j]); out.push({ R, k, dir, io, hf }); }
  return out; }
const contScore = (a, b) => Math.abs(wrap(b.hf - a.hf)) + (a.R.ref === b.R.ref ? 0 : 0.6) + (a.R.main === b.R.main ? 0 : 0.3) + (a.k != null && b.k != null ? Math.min(3, Math.abs(a.R.y0[a.k] - b.R.y0[b.k])) : 0); // (and level with each other: a road the map joins at a node to one over or under it does not run on into it)
// (the way on from a way's end, the traffic's way (down: 1) or against it (-1): the arm there that runs on straightest)
function onFrom(R, k, down) { const nd = R.nd[k]; if (!nd) return null; const here = { R, hf: down > 0 ? Math.atan2(R.x[k] - R.x[Math.max(0, k - 2)], R.z[k] - R.z[Math.max(0, k - 2)]) : Math.atan2(R.x[Math.min(R.n - 1, k + 2)] - R.x[k], R.z[Math.min(R.n - 1, k + 2)] - R.z[k]) };
  let best = null; for (const a of armsAt(nd)) { if (a.R === R) continue; if (down > 0 ? a.io !== 'out' : a.io !== 'in') continue; const sc = contScore(here, a); if (sc > 1.3) continue; if (!best || sc < best.sc) best = { a, sc }; } return best ? best.a : null; }
// a walk along the network from a point of a way, with the traffic (down 1) or against it, as far as len: its points [{R, k, x, z, u}]
function walk(R0, k0, down, len) { const out = []; let R = R0, k = k0, u = 0, guard = 0, seen = new Set();
  while (R && guard++ < 60) { seen.add(R);
    for (; k >= 0 && k < R.n; k += down) { if (out.length) { const p = out[out.length - 1]; u += Math.hypot(R.x[k] - p.x, R.z[k] - p.z); if (u === p.u && p.R !== R) continue; } out.push({ R, k, x: R.x[k], z: R.z[k], u }); if (u > len) return out; }
    k -= down; const a = onFrom(R, k, down); if (!a || seen.has(a.R)) break; R = a.R; k = a.k; }
  return out; }

// ---- the junctions ----
const JS = [];
for (const [nd, list] of byNode) { if (list.length < 2) continue; const arms = armsAt(nd), ins = arms.filter(a => a.io === 'in'), outs = arms.filter(a => a.io === 'out'); if (ins.length + outs.length < 3 || !ins.length || !outs.length) continue;
  let best = null; for (const i of ins) for (const o of outs) { if (i.R === o.R && i.k === o.k && i.R.n > 2 && list.length > 2 && false) continue; const sc = contScore(i, o); if (!best || sc < best.sc) best = { i, o, sc }; }
  for (const o of outs) if (o !== best.o) JS.push({ kind: 'div', nd, mi: best.i, mo: best.o, m: o });
  for (const i of ins) if (i !== best.i) JS.push({ kind: 'mrg', nd, mi: best.i, mo: best.o, m: i }); }
log('junctions', JS.length, 'diverges', JS.filter(j => j.kind === 'div').length);
// (the main road through a junction as one line: its points from 900 m before the node to 900 m after, u from the node)
function mainLine(J) { const up = walk(J.mi.R, J.mi.k, -1, 900), dn = walk(J.mo.R, J.mo.k, 1, 900); const L = [];
  for (let q = up.length - 1; q >= 1; q--) L.push(Object.assign({}, up[q], { u: -up[q].u })); for (const p of dn) L.push(p); return L; }
function project(L, x, z, hint) { let best = null; const a0 = Math.max(0, hint - 40), a1 = Math.min(L.length - 2, hint + 40);
  for (let q = a0; q <= a1; q++) { const A = L[q], B = L[q + 1], ex = B.x - A.x, ez = B.z - A.z, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - A.x) * ex + (z - A.z) * ez) / L2, 0, 1), px = A.x + ex * t, pz = A.z + ez * t, d2 = (x - px) ** 2 + (z - pz) ** 2;
    if (!best || d2 < best.d2) { const h = Math.atan2(ex, ez); best = { q, t, d2, u: A.u + (B.u - A.u) * t, lat: (x - px) * Math.cos(h) - (z - pz) * Math.sin(h), h }; } }
  return best; }
// (a main road's half width and height at a point of its line - its own, before any widening - and its crossfall)
const hwAt = (L, q, t) => { const A = L[q], B = L[Math.min(L.length - 1, q + 1)]; return (A.R.w + (B.R.w - A.R.w) * t) / 2; };
const yAt = (L, q, t, lat) => { const A = L[q], B = L[Math.min(L.length - 1, q + 1)], ya = A.R.y[A.k] + A.R.cs[A.k] * lat, yb = B.R.y[B.k] + B.R.cs[B.k] * lat; return ya + (yb - ya) * t; };
const csAt = (L, q, t) => { const A = L[q], B = L[Math.min(L.length - 1, q + 1)]; return A.R.cs[A.k] + (B.R.cs[B.k] - A.R.cs[A.k]) * t; };
const skipped = {}, skip = (J, why) => { skipped[why] = (skipped[why] || 0) + 1; J.bad = why; };
const FEAT = { cushions: [], gores: [] };
function plan(J) {
  { const ys = [J.mi.R.y0[J.mi.k], J.mo.R.y0[J.mo.k], J.m.R.y0[J.m.k]]; if (Math.max(...ys) - Math.min(...ys) > 0.5) return skip(J, 'level'); } // (the map joins them at a node, the solution has them apart: one over the other, not a junction)
  const L = mainLine(J); if (L.length < 4) return skip(J, 'short main');
  let i0 = L.findIndex(p => p.u >= 0); if (i0 < 0) i0 = 0;
  // (the slip road walked from the node: with the traffic from a diverge, against it from a merge; every metre)
  const ch = walk(J.m.R, J.m.k, J.kind === 'div' ? 1 : -1, RW85.look + 20); if (ch.length < 2) return skip(J, 'short slip');
  const S = [], after = []; let hint = i0, sd = 0, sSep = -1, sNose = -1, bad = false;
  // (the nose: where the slip road's inner edge has drawn RW85.nose clear of the main road's edge; or - the map drawing the
  // two side by side, a slip road climbing or falling beside the main road on its own structure - where their edges meet,
  // 30 m on at least, or where its own height has left the main road's by 0.8 m, its edge no more than 1.5 m over the
  // main road's: their decks side by side from there, trimmed apart where they overlap - see the overlaps below)
  for (let c = 0; c + 1 < ch.length && !bad; c++) { const A = ch[c], B = ch[c + 1], seg = B.u - A.u; if (seg <= 0) continue;
    for (let u = Math.ceil(A.u); u < B.u; u++) { const f = (u - A.u) / seg, x = A.x + (B.x - A.x) * f, z = A.z + (B.z - A.z) * f, p = project(L, x, z, hint); if (!p) { bad = true; break; } hint = p.q;
      if (p.q === 0 && p.t === 0 || p.q === L.length - 2 && p.t === 1) { bad = 'off'; break; }
      const d = Math.abs(p.lat), hw = hwAt(L, p.q, p.t), wm = (A.R.w + (B.R.w - A.R.w) * f), e = d - hw - wm / 2, yo = A.R.y0[A.k] + (B.R.y0[B.k] - A.R.y0[A.k]) * f, dy = yo - yAt(L, p.q, p.t, p.lat);
      const o = { u, x, z, q: p.q, t: p.t, um: p.u, lat: p.lat, d, hw, wm, e, R: (f < 0.5 ? A : B).R, k: f < 0.5 ? A.k : B.k };
      if (sNose >= 0) { if (e > 1.6 || u > sNose + 300) { c = ch.length; break; } after.push(o); continue; }
      if (!sd && d > 1.0) sd = p.lat >= 0 ? 1 : -1;
      S.push(o); if (sSep < 0 && e >= 0) sSep = u;
      if (sd && (e >= RW85.nose || (u >= 30 && e >= -0.4) || (u >= 20 && Math.abs(dy) >= 0.8 && e >= -1.5))) sNose = u; } }
  if (bad) return skip(J, bad === 'off' ? 'off the main line' : 'walk');
  if (sNose < 0 && S.length) { const z0 = S[S.length - 1]; if (z0.e >= -1.5 && z0.u >= 20) { sNose = z0.u; if (!sd) sd = z0.lat >= 0 ? 1 : -1; } }
  if (sSep < 0) sSep = sNose;
  if (sNose < 0 || !sd) return skip(J, 'no nose');
  if (S.some(o => o.u >= 12 && Math.sign(o.lat) !== sd && o.d > o.hw)) return skip(J, 'crosses');
  // (its way along the main road: on from a diverge, back from a merge)
  const sN = S[S.length - 1]; if (J.kind === 'div' ? sN.um <= 0 : sN.um >= 0) return skip(J, 'backward');
  Object.assign(J, { L, ch, S, sd, sSep, sNose, after, i0 });
  // (a lane the map already drops or adds there: the main road's own width is it)
  const wIn = J.mi.R.w, wOut = J.mo.R.w; J.own = J.kind === 'div' ? wIn > wOut + 1 : wOut > wIn + 1; J.hwO = Math.max(wIn, wOut) / 2;
}
for (const J of JS) plan(J);
log('junctions planned', JS.filter(j => !j.bad).length, 'skipped', JSON.stringify(skipped));

// ---- the main roads widened: each slip road's lane to its nose, its speed-change lane before (after) the node ----
// (the main road's points either side of where a slip road's point lies along it raised to its edge - but none past the
// nose: the main road's own width is back to itself from there, the slip road's deck beside it)
function widen(L, q, sd, need, uN, kind) { for (const p of [L[q], L[Math.min(L.length - 1, q + 1)]]) { if (uN != null && (kind === 'div' ? p.u > uN + 0.5 : p.u < uN - 0.5)) continue; const A = sd > 0 ? p.R.el : p.R.er; if (need > A[p.k]) A[p.k] = need; } }
for (const J of JS) { if (J.bad) continue; const { L, S, sd } = J;
  const uN = S[S.length - 1].um; for (const o of S) widen(L, o.q, sd, Math.max(o.d + o.wm / 2, J.own ? J.hwO : o.hw + RW85.wl), uN, J.kind);
  if (!J.own) { const Lp = J.kind === 'div' ? LENS.Ld : LENS.La, Lt = LENS.Lt, sg = J.kind === 'div' ? -1 : 1;
    for (let q = 0; q < L.length - 1; q++) { const u = L[q].u * sg; if (u < 0 || u > Lp + Lt) continue; const hw = L[q].R.w / 2, f = u <= Lp ? 1 : 1 - smooth(0, 1, (u - Lp) / Lt); widen(L, q, sd, hw + RW85.wl * f); } }
  // (the slip road to its nose: not drawn, no parapets - the main road's widened deck is it)
  let hidden = 0; for (let c = 0; c + 1 < J.ch.length; c++) { const A = J.ch[c], B = J.ch[c + 1]; if (A.R !== B.R) continue; if (Math.max(A.u, B.u) > J.sNose) break; A.R.hid[Math.min(A.k, B.k)] = 1; hidden++; }
  J.hidden = hidden;
  // (the main road's edge where it steps back in from the slip road's lane at the nose - and out to it at a merge's: open,
  // the way onto the slip road; its parapet ends at the nose, where the slip road's outer one goes on)
  { const o = S[S.length - 1]; for (let dq = -1; dq <= 1; dq++) { const q = clamp(o.q + dq, 0, L.length - 2), A = L[q], B = L[q + 1]; if (A.R !== B.R) continue; const k = Math.min(A.k, B.k); (sd > 0 ? (A.R.ol || (A.R.ol = new Set())) : (A.R.or || (A.R.or = new Set()))).add(k); } }
  // (past the nose, while the two run close: a parapet on both facing edges, whatever else - the nose is where they part)
  for (const o of J.after) { const k = Math.min(o.k, o.R.n - 2); (sd > 0 ? (o.R.fr || (o.R.fr = new Set())) : (o.R.fl || (o.R.fl = new Set()))).add(k); if (o.k > 0) (sd > 0 ? o.R.fr : o.R.fl).add(o.k - 1);
    for (const p of [L[o.q], L[Math.min(L.length - 1, o.q + 1)]]) { const kk = Math.min(p.k, p.R.n - 2); (sd > 0 ? (p.R.fl || (p.R.fl = new Set())) : (p.R.fr || (p.R.fr = new Set()))).add(kk); } }
  // (its painted gore, from where the two part to the nose: the main road's edge and the slip road's inner edge)
  const g = S.filter(o => o.u >= J.sSep); if (g.length > 1) FEAT.gores.push({ sd, a: g.map(o => { const p = J.L[o.q], h = Math.atan2(J.L[o.q + 1].x - p.x, J.L[o.q + 1].z - p.z), px = p.x + (J.L[o.q + 1].x - p.x) * o.t, pz = p.z + (J.L[o.q + 1].z - p.z) * o.t, ox = Math.cos(h), oz = -Math.sin(h), inner = o.d - o.wm / 2;
    return [px + ox * sd * o.hw, pz + oz * sd * o.hw, px + ox * sd * inner, pz + oz * sd * inner, o.q, o.t, o.lat]; }), J });
  if (J.kind === 'div' && S[S.length - 1].e >= 0.6) { const o = S[S.length - 1], p = J.L[o.q], h = Math.atan2(J.L[o.q + 1].x - p.x, J.L[o.q + 1].z - p.z), px = p.x + (J.L[o.q + 1].x - p.x) * o.t, pz = p.z + (J.L[o.q + 1].z - p.z) * o.t, mid = o.d - o.wm / 2 - Math.min(RW85.nose, o.e) / 2; // (in the gore between the two, as wide as the gap is there)
    FEAT.cushions.push({ x: px + Math.cos(h) * sd * mid, z: pz - Math.sin(h) * sd * mid, h, J, q: o.q, t: o.t }); }
}

// ---- heights: each slip road held level with its main road to its nose, eased into its own after ----
// (three times round: a main road that is itself held somewhere is held first)
for (let pass = 0; pass < 3; pass++) for (const J of JS) { if (J.bad) continue; const { L, S, ch, sNose } = J, yN = yAt(L, S[S.length - 1].q, S[S.length - 1].t, S[S.length - 1].lat);
  const Ez = (() => { const far = ch.find(p => p.u >= sNose + 50) || ch[ch.length - 1], yF = far.R.y0[far.k]; return clamp(Math.abs(yF - yN) / 0.05, 25, 160); })();
  let hint = J.i0; for (const p of ch) { const u = p.u, R = p.R; if (u > sNose + Ez) break; // (looked for along the main road from the node: see plan)
    if (u <= sNose) { const pr = project(L, p.x, p.z, hint); if (!pr) continue; hint = pr.q; R.y[p.k] = yAt(L, pr.q, pr.t, pr.lat); R.cs[p.k] = csAt(L, pr.q, pr.t); R.held = 1; }
    else { const f = smooth(0, 1, (u - sNose) / Ez); R.y[p.k] = yN + (R.y0[p.k] - yN) * f; } } }

// ---- the heights agreed at every node: where a hold changed one of the roads meeting at a node, the others eased onto it
// (a slip road's walk stopped short of its ease's end, a branch leaving the held stretch), along a length that keeps the
// change within 4 % of grade, on into the next roads where they are shorter ----
function agree() { let eased = 0; for (let pass = 0; pass < 5; pass++) { let n = 0;
  for (const [nd, list] of byNode) { if (list.length < 2) continue; let tgt = null, y00 = null; for (const [R, k] of list) if (Math.abs(R.y[k] - R.y0[k]) > 0.02) { tgt = R.y[k]; y00 = R.y0[k]; break; } if (tgt === null) continue;
    for (const [R, k] of list) { const d = tgt - R.y[k]; if (Math.abs(d) < 0.02 || Math.abs(R.y0[k] - y00) > 0.3) continue; // (only where the solution had them meet: a node it left apart - a road over another - is not a meeting)
      const D = clamp(Math.abs(d) / 0.04, 30, 400);
      for (const dir of (k === 0 ? [1] : k === R.n - 1 ? [-1] : [1, -1])) for (let j = dir > 0 || k === R.n - 1 ? k : k - 1; j >= 0 && j < R.n; j += dir) { const u = Math.abs(R.s[j] - R.s[k]); if (u > D) break; R.y[j] += d * (1 - smooth(0, 1, u / D)); } // (its own point once)
      n++; eased++; } }
  if (!n) break; } log('heights eased at nodes', eased); }
agree();

// ---- the parapets: at every edge, but where another road runs on beside it the same way and level ----
const CELL = 16, cells = new Map(), ck = (x, z) => Math.floor(x / CELL) * 100003 + Math.floor(z / CELL);
for (const R of WAYS) for (let k = 0; k + 1 < R.n; k++) { const r = Math.max(R.el[k], R.er[k], R.el[k + 1], R.er[k + 1]) + 1, x0 = Math.min(R.x[k], R.x[k + 1]) - r, x1 = Math.max(R.x[k], R.x[k + 1]) + r, z0 = Math.min(R.z[k], R.z[k + 1]) - r, z1 = Math.max(R.z[k], R.z[k + 1]) + r;
  for (let a = Math.floor(x0 / CELL); a <= Math.floor(x1 / CELL); a++) for (let b = Math.floor(z0 / CELL); b <= Math.floor(z1 / CELL); b++) { const key = a * 100003 + b; let A = cells.get(key); if (!A) cells.set(key, A = []); A.push(R.i * 65536 + k); } }
// (the road surfaces at (x, z): way, segment, height, heading)
function surfAt(x, z, notR) { const out = []; for (const e of cells.get(ck(x, z)) || []) { const R = WAYS[Math.floor(e / 65536)], k = e % 65536; if (R === notR) continue;
  const ex = R.x[k + 1] - R.x[k], ez = R.z[k + 1] - R.z[k], L2 = ex * ex + ez * ez || 1e-9, t = ((x - R.x[k]) * ex + (z - R.z[k]) * ez) / L2; if (t < -0.02 || t > 1.02) continue;
  const tc = clamp(t, 0, 1), px = R.x[k] + ex * tc, pz = R.z[k] + ez * tc, h = Math.atan2(ex, ez), lat = (x - px) * Math.cos(h) - (z - pz) * Math.sin(h), el = R.el[k] + (R.el[k + 1] - R.el[k]) * tc, er = R.er[k] + (R.er[k + 1] - R.er[k]) * tc;
  if (lat > el || -lat > er) continue; const y = R.y[k] + (R.y[k + 1] - R.y[k]) * tc + (R.cs[k] + (R.cs[k + 1] - R.cs[k]) * tc) * lat; out.push({ R, k, y, h }); } return out; }
// ---- two roads crossing within a deck's clearance of each other's height - the map's layers the same, so the solution
// laid them as if apart - the one over raised by what the clearance asks (6.4 m between the two decks' tops), smoothly
// along it (2.5 % at most each side) and on into the roads it runs on into; not where the two share a node near by
// (a junction's slip road leaving its main road) ----
{ const ends = new Map(); for (const R of WAYS) for (const [nd, e] of [[R.nd[0], 0], [R.nd[R.n - 1], 1]]) { if (!nd) continue; let A = ends.get(nd); if (!A) ends.set(nd, A = []); A.push([R, e]); }
  const nodesOf = R => { const S = new Set(); for (let k = 0; k < R.n; k++) if (R.nd[k]) S.add(R.nd[k]); return S; };
  const add = new Map(), put = (R, k, v) => { let A = add.get(R); if (!A) add.set(R, A = new Float64Array(R.n)); if (v > A[k]) A[k] = v; };
  const run = (R, k, d, dir, D, used, depth, seen) => { let rest = used; for (let kk = k; kk >= 0 && kk < R.n; kk += dir) { const u = Math.abs(R.s[kk] - R.s[k]) + used; if (u > D) return; put(R, kk, d * (1 - smooth(0, 1, u / D))); rest = u; }
    if (depth > 5) return; const nd = dir > 0 ? R.nd[R.n - 1] : R.nd[0]; for (const [R2, e] of ends.get(nd) || []) { if (R2 === R || seen.has(R2)) continue; seen.add(R2); run(R2, e ? R2.n - 1 : 0, d, e ? -1 : 1, D, rest, depth + 1, seen); } };
  let nX = 0; const near = (A, B, x, z) => { for (const R of [A, B]) for (let k = 0; k < R.n; k++) if (R.nd[k] && Math.hypot(R.x[k] - x, R.z[k] - z) < 45 && (R === A ? B : A).nd.includes(R.nd[k])) return true; return false; };
  for (const A of WAYS) for (let k = 0; k + 1 < A.n; k++) { if (A.hid[k]) continue; const ax = A.x[k], az = A.z[k], bx = A.x[k + 1], bz = A.z[k + 1];
    for (const e of cells.get(ck((ax + bx) / 2, (az + bz) / 2)) || []) { const B = WAYS[Math.floor(e / 65536)], j = e % 65536; if (B.i <= A.i || B.hid[j]) continue;
      const cx = B.x[j], cz = B.z[j], dx = B.x[j + 1], dz = B.z[j + 1], den = (bx - ax) * (dz - cz) - (bz - az) * (dx - cx); if (Math.abs(den) < 1e-9) continue;
      const t = ((cx - ax) * (dz - cz) - (cz - az) * (dx - cx)) / den, u = ((cx - ax) * (bz - az) - (cz - az) * (bx - ax)) / den; if (t < 0 || t > 1 || u < 0 || u > 1) continue;
      const ang = Math.abs(wrap(Math.atan2(bx - ax, bz - az) - Math.atan2(dx - cx, dz - cz))); if (ang < 0.35 || ang > Math.PI - 0.35) continue;
      const ya = A.y[k] + (A.y[k + 1] - A.y[k]) * t, yb = B.y[j] + (B.y[j + 1] - B.y[j]) * u, dy = Math.abs(ya - yb); if (dy >= 6.4) continue;
      const x = ax + (bx - ax) * t, z = az + (bz - az) * t; if (near(A, B, x, z)) continue;
      // (the one over: the higher, or on a level the map's higher layer, or the slip road over the main road)
      const upA = ya > yb + 0.3 ? true : yb > ya + 0.3 ? false : (A.L || 0) !== (B.L || 0) ? (A.L || 0) > (B.L || 0) : !A.main, U = upA ? A : B, ku = upA ? (t < 0.5 ? k : k + 1) : (u < 0.5 ? j : j + 1), need = 6.4 - dy;
      if (U.tu) continue; const D = Math.max(50, need / 0.025), seen = new Set([U]); run(U, ku, need, 1, D, 0, 0, seen); run(U, ku, need, -1, D, 0, 0, new Set([U])); nX++; } }
  for (const [R, A] of add) for (let k = 0; k < R.n; k++) R.y[k] += A[k];
  log('near-level crossings lifted apart', nX); agree(); }

// ---- last, every road's grade kept drivable: where the holds, the node agreement and the crossings' lifts left a step
// (a slip road held to a main road's deck from where it meets a road below it), the steepest even grade between the
// points held fast - each way's ends, its nodes shared with another road, and its stretch held under the main road's
// deck to its nose ----
{ const shared = new Map(); for (const R of WAYS) for (let k = 0; k < R.n; k++) if (R.nd[k]) shared.set(R.nd[k], (shared.get(R.nd[k]) || 0) + 1); let nFix = 0, nWay = 0;
  for (const R of WAYS) { const pin = new Uint8Array(R.n); pin[0] = pin[R.n - 1] = 1; for (let k = 1; k + 1 < R.n; k++) if ((R.nd[k] && shared.get(R.nd[k]) > 1) || R.hid[k] || R.hid[k - 1]) pin[k] = 1;
    const gmax = 0.10, Y = R.y, before = Float64Array.from(Y);
    for (let a = 0; a < R.n - 1;) { let b = a + 1; while (b < R.n - 1 && !pin[b]) b++; const need = Math.abs(Y[b] - Y[a]) / Math.max(1, R.s[b] - R.s[a]), g = Math.max(gmax, need * 1.0001);
      if (b > a + 1) for (let it = 0; it < 4; it++) { for (let k = a + 1; k < b; k++) { const ds = R.s[k] - R.s[k - 1]; Y[k] = clamp(Y[k], Y[k - 1] - g * ds, Y[k - 1] + g * ds); } for (let k = b - 1; k > a; k--) { const ds = R.s[k + 1] - R.s[k]; Y[k] = clamp(Y[k], Y[k + 1] - g * ds, Y[k + 1] + g * ds); } }
      a = b; }
    let c = 0; for (let k = 0; k < R.n; k++) if (Math.abs(Y[k] - before[k]) > 0.05) c++; if (c) { nFix += c; nWay++; } }
  log('steps eased to a drivable grade', nFix, 'points on', nWay, 'roads'); }

// (two decks the map draws overlapping - a slip road beside its main road past the nose, two carriageways close together,
// two slip roads side by side - each trimmed back on its facing edge to meet the other 0.4 m apart, to 1.6 m from its line at most;
// none where one is held under the other's widened deck to its nose, nor where they pass over or under each other)
let nTrim = 0; for (const R of WAYS) { R.el0 = Float64Array.from(R.el); R.er0 = Float64Array.from(R.er); }
for (const A of WAYS) for (let k = 0; k + 1 < A.n; k++) { if (A.hid[k]) continue; const ha = Math.atan2(A.x[k + 1] - A.x[k], A.z[k + 1] - A.z[k]), xm = (A.x[k] + A.x[k + 1]) / 2, zm = (A.z[k] + A.z[k + 1]) / 2, ym = (A.y[k] + A.y[k + 1]) / 2, ox = Math.cos(ha), oz = -Math.sin(ha);
  for (const e of cells.get(ck(xm, zm)) || []) { const B = WAYS[Math.floor(e / 65536)], j = e % 65536; if (B === A || B.hid[j]) continue;
    const ex = B.x[j + 1] - B.x[j], ez = B.z[j + 1] - B.z[j], L2 = ex * ex + ez * ez || 1e-9, t = ((xm - B.x[j]) * ex + (zm - B.z[j]) * ez) / L2; if (t < 0 || t > 1) continue;
    const hb = Math.atan2(ex, ez), dh = Math.abs(wrap(hb - ha)); if (dh > 0.5 && dh < Math.PI - 0.5) continue;
    const px = B.x[j] + ex * t, pz = B.z[j] + ez * t, yb = B.y[j] + (B.y[j + 1] - B.y[j]) * t; if (Math.abs(yb - ym) > 2.5) continue;
    const lat = (px - xm) * ox + (pz - zm) * oz, sa = lat >= 0 ? 1 : -1, ea = sa > 0 ? (A.el[k] + A.el[k + 1]) / 2 : (A.er[k] + A.er[k + 1]) / 2;
    const ob = Math.cos(hb), oq = -Math.sin(hb), latB = (xm - px) * ob + (zm - pz) * oq, sb = latB >= 0 ? 1 : -1, eb = sb > 0 ? (B.el[j] + B.el[j + 1]) / 2 : (B.er[j] + B.er[j + 1]) / 2;
    const over = ea + eb + 0.4 - Math.abs(lat); if (over <= 0 || Math.abs(lat) < 2.5) continue; // (two lines within 2.5 m of each other: one road drawn twice, or one over the other)
    const cut = over / 2; for (const kk of [k, k + 1]) { const E = sa > 0 ? A.el : A.er; E[kk] = Math.max(1.6, Math.min(E[kk], ea - cut)); }
    nTrim++; } }
log('trimmed overlaps', nTrim);
// (a trim tapered in and out along 8 m for each metre it takes, not stepped: the edge and its parapet drawn in smoothly)
for (const R of WAYS) for (const [E, E0] of [[R.el, R.el0], [R.er, R.er0]]) { const t = new Float64Array(R.n); for (let k = 0; k < R.n; k++) t[k] = Math.max(0, E0[k] - E[k]);
  for (let k = 1; k < R.n; k++) t[k] = Math.max(t[k], t[k - 1] - (R.s[k] - R.s[k - 1]) / 8); for (let k = R.n - 2; k >= 0; k--) t[k] = Math.max(t[k], t[k + 1] - (R.s[k + 1] - R.s[k]) / 8);
  for (let k = 0; k < R.n; k++) if (t[k] > 0 && (E0[k] <= R.w / 2 + 0.3 || E0[k] - E[k] > 0.01)) E[k] = Math.max(1.6, Math.min(E[k], E0[k] - t[k])); } // (never into a stretch widened for a junction's lane: the slip road held under it would be bare)
// (the edges eased: a single point's notch or spike from the trims taken out, three points' median)
for (const R of WAYS) for (const E of [R.el, R.er]) { const c = Float64Array.from(E); for (let k = 1; k + 1 < R.n; k++) { const a = c[k - 1], b = c[k], d = c[k + 1]; E[k] = Math.max(Math.min(a, b), Math.min(Math.max(a, b), d)); } }
let nWall = 0, nOpen = 0;
for (const R of WAYS) { R.wl = new Uint8Array(Math.max(1, R.n - 1)); R.wr = new Uint8Array(Math.max(1, R.n - 1));
  for (let k = 0; k + 1 < R.n; k++) { if (R.hid[k]) continue; const h = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), ox = Math.cos(h), oz = -Math.sin(h);
    for (const sd of [1, -1]) { let open = 0;
      for (const f of [0.15, 0.5, 0.85]) { const xm = R.x[k] + (R.x[k + 1] - R.x[k]) * f, zm = R.z[k] + (R.z[k + 1] - R.z[k]) * f, e = sd > 0 ? R.el[k] + (R.el[k + 1] - R.el[k]) * f : R.er[k] + (R.er[k + 1] - R.er[k]) * f, ym = R.y[k] + (R.y[k + 1] - R.y[k]) * f + R.cs[k] * sd * e;
        const px = xm + ox * sd * (e + 0.6), pz = zm + oz * sd * (e + 0.6); if (surfAt(px, pz, R).some(o => Math.abs(o.y - ym) < 0.8 && Math.abs(wrap(o.h - h)) < 1.1)) open++; }
      const forced = sd > 0 ? R.fl && R.fl.has(k) : R.fr && R.fr.has(k), opened = sd > 0 ? R.ol && R.ol.has(k) : R.or && R.or.has(k);
      // (the stretches either side of a nose on the main road's edge: open - see the junctions above)
      const wall = (open >= 2 || opened) && !(forced && !opened) ? 0 : 1; (sd > 0 ? R.wl : R.wr)[k] = wall; if (wall) nWall++; else nOpen++; } } }
log('parapet stretches', nWall, 'open', nOpen);

// ---- the network's ends: closed ----
const CLOSE = [];
for (const e of NET.ends) { const R = byId.get(e.way); if (!R) continue; const atEnd = e.at > 0, k = atEnd ? R.n - 1 : 0, back = atEnd ? -1 : 1;
  // (25 m in from the end, a row of barriers across it and a board facing the network; where the road is shorter, at its middle)
  const want = Math.min(e.kind === 'street' ? 25 : 12, R.len / 2); let j = k; while (j + back >= 0 && j + back < R.n && Math.abs(R.s[j] - R.s[k]) < want) j += back;
  CLOSE.push({ w: R.i, k: j, kind: e.kind, face: -back, x: R.x[j], z: R.z[j] }); }
log('closures', CLOSE.length);
// ---- toll booths on the network (the map's), each at its way's point ----
const TOLL = []; { const tn = new Map(); for (const e of PTS.elements) if (e.type === 'node' && e.tags && (e.tags.barrier === 'toll_booth' || e.tags.highway === 'toll_gantry')) tn.set(e.id, e.tags.highway === 'toll_gantry' ? 'gantry' : 'booth');
  for (const [nd, list] of byNode) { const kind = tn.get(nd); if (!kind) continue; const [R, k] = list[0]; TOLL.push({ w: R.i, k, kind }); } }
log('tolls', TOLL.length);
// ---- the junctions' and exits' names (the map's motorway_junction nodes), for the boards ----
const NAMES = []; for (const e of PTS.elements) if (e.type === 'node' && e.tags && e.tags.highway === 'motorway_junction' && e.tags.name) { const L = byNode.get(e.id); if (L) NAMES.push({ w: L[0][0].i, k: L[0][1], nm: e.tags.name }); }

// ---- out ----
// (each way's points delta-coded in centimetres - x, z, y - its ground in decimetres, its crossfall in thousandths; its
// edges run-length coded in centimetres; one character a stretch for what is drawn and walled: 1 held under another's
// deck (not drawn), 2 a parapet on its left, 4 on its right)
const dq = (A, q) => { const o = []; let p = 0; for (const v of A) { const n = Math.round(v * q); o.push(n - p); p = n; } return o; };
const rle = (A, q) => { const o = []; for (const v of A) { const n = Math.round(v * q); if (o.length && o[o.length - 2] === n) o[o.length - 1]++; else o.push(n, 1); } return o; };
const flags = R => { let f = ''; for (let k = 0; k + 1 < R.n; k++) f += String(R.hid[k] | (R.wl[k] << 1) | (R.wr[k] << 2)); return f; };
const r2 = v => Math.round(v * 100) / 100;
const out = { v: 1, o: O, made: new Date().toISOString().slice(0, 10), lens: LENS, ways: WAYS.map(R => ({ id: R.id, m: R.main ? 1 : 0, ref: R.ref, nm: R.nm, ln: R.ln, w: r2(R.w), br: R.br, tu: R.tu, ly: R.L,
  n0: R.nd[0], n1: R.nd[R.n - 1], x: dq(R.x, 100), z: dq(R.z, 100), y: dq(R.y, 100), g: dq(R.g, 10), cs: dq(R.cs, 1000), el: rle(R.el, 100), er: rle(R.er, 100), f: flags(R) })),
  cushions: FEAT.cushions.map(c => { const A = c.J.L[c.q], B = c.J.L[Math.min(c.J.L.length - 1, c.q + 1)], ya = A.R.y[A.k], yb = B.R.y[B.k]; return [r2(c.x), r2(c.z), Math.round(c.h * 1000) / 1000, r2(ya + (yb - ya) * c.t)]; }), // (and the main road's height at the nose: the cushion's level, where roads stack)
  gores: FEAT.gores.map(g => ({ sd: g.sd, a: g.a.map(p => [r2(p[0]), r2(p[1]), r2(p[2]), r2(p[3])]) })),
  close: CLOSE.map(c => [c.w, c.k, c.kind === 'street' ? 0 : 1, c.face]), toll: TOLL.map(t => [t.w, t.k, t.kind === 'gantry' ? 1 : 0]), names: NAMES.map(n => [n.w, n.k, n.nm]) };
fs.mkdirSync(W('work/r86/world'), { recursive: true }); const txt = JSON.stringify(out); fs.writeFileSync(W('work/r86/world/shuto_net.json'), txt);
log('written', (txt.length / 1e6).toFixed(2), 'MB');
// (a report on the junctions left as the map has them, for checking: node, kind, why, where)
if (process.env.REPORT) { const rows = JS.filter(J => J.bad).map(J => { const p = J.m.R, ll = [p.x[J.m.k], p.z[J.m.k]]; return [J.bad, J.kind, J.mi.R.ref + '/' + J.mi.R.nm.slice(0, 12), J.m.R.main ? 'main' : 'link', J.m.R.ref + '/' + J.m.R.nm.slice(0, 10), Math.round(ll[0]), Math.round(ll[1]), Math.round(J.m.R.len)].join(' '); }); console.log(rows.slice(0, +process.env.REPORT).join('\n')); }
if (process.env.TRACE) { for (const J of JS) { if (!J.bad || !(J.m.R.nm.includes(process.env.TRACE))) continue; const L = mainLine(J), ch = walk(J.m.R, J.m.k, J.kind === 'div' ? 1 : -1, 400); let hint = Math.max(0, L.findIndex(p => p.u >= 0)), rows = [];
  for (const p of ch) { const pr = project(L, p.x, p.z, hint); if (!pr) break; hint = pr.q; const hw = hwAt(L, pr.q, pr.t); rows.push([Math.round(p.u), p.R.nm.slice(0, 6), pr.lat.toFixed(1), (Math.abs(pr.lat) - hw - p.R.w / 2).toFixed(1), (p.R.y0[p.k] - yAt(L, pr.q, pr.t, 0)).toFixed(1), p.R.br ? 'br' : p.R.tu ? 'tu' : 'gr'].join(' ')); }
  console.log(J.bad, J.kind, J.mi.R.nm, '->', J.m.R.nm, 'main w', J.mi.R.w, 'slip w', J.m.R.w, '\n  ' + rows.join(' | ')); } }
if (process.env.NODE) { for (const J of JS) { if (String(J.nd) !== process.env.NODE) continue; console.log('junction', J.kind, 'bad', J.bad || '-', 'major in', J.mi.R.id, J.mi.R.ref, 'major out', J.mo.R.id, J.mo.R.ref, 'minor', J.m.R.id, J.m.R.ref, J.m.R.main, 'nose', J.sNose, 'sep', J.sSep, 'hidden', J.hidden, 'own', J.own);
  const L = mainLine(J), ch = walk(J.m.R, J.m.k, J.kind === 'div' ? 1 : -1, 300); let hint = Math.max(0, L.findIndex(p => p.u >= 0)), rows = [];
  for (const p of ch) { const pr = project(L, p.x, p.z, hint); if (!pr) break; hint = pr.q; rows.push([Math.round(p.u), p.R.id % 1000, pr.lat.toFixed(1), (Math.abs(pr.lat) - hwAt(L, pr.q, pr.t) - p.R.w / 2).toFixed(1), (p.R.y0[p.k] - yAt(L, pr.q, pr.t, 0)).toFixed(2)].join(' ')); }
  console.log('  ' + rows.join(' | ')); }
  for (const R of WAYS) if (R.nd.includes(+process.env.NODE)) console.log('way', R.id, R.ref, R.main, 'n', R.n, 'node at', R.nd.indexOf(+process.env.NODE), 'len', Math.round(R.len), 'hid', Array.from(R.hid).join('').slice(0, 60)); }
// (a way's profile, for checking: WAY=<id> - each point's distance, the solution's height, the final one, its node and
// how many roads share it, whether the stretch after it is held under another's deck)
if (process.env.WAY) { const R = byId.get(+process.env.WAY); if (R) { const sh = new Map(); for (const Q of WAYS) for (let k = 0; k < Q.n; k++) if (Q.nd[k]) sh.set(Q.nd[k], (sh.get(Q.nd[k]) || 0) + 1);
  console.log('way', R.id, R.ref, R.nm, 'main', R.main, 'br', R.br, 'tu', R.tu, 'held', R.held || 0, 'n', R.n);
  for (let k = 0; k < R.n; k++) console.log(k, R.s[k].toFixed(1), (R.y0[k] != null ? (+R.y0[k]).toFixed(1) : '-'), R.y[k].toFixed(1), R.nd[k] || '', R.nd[k] ? sh.get(R.nd[k]) : '', R.hid[Math.min(k, R.n - 2)]); } }
