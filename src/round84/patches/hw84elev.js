// ==== ROUND 84: THE NETWORK'S HEIGHTS ====
// Every road and railway round a course that is on a structure - a viaduct, a stacked junction, a tunnel - laid at its
// height from what passes under or over it, layer by layer as the map stacks them, and pulled to measured decks where a
// survey gives them (the game's courses in Tokyo and Yokohama: PLATEAU's bridge models, given as spec.obs). Each way is
// laid smooth and within its class's steepest grade (RW_VC), from where it meets what is already laid. The course's own
// ways are among them: its line keeps to their heights (rwHeights, C.yo); the others are drawn at theirs (rwBridges).
// (a deck's top over what passes under it: a street, a railway's wires, another deck, open ground or water; a road in a
// tunnel, its floor under the ground or under another tube - Japanese and German clearances, 4.5-4.7 m, a girder and
// deck of about 2 m, a tube some 7 m high with 1.5 m of cover)
const RW84_CLR = { road: 6.7, rail: 8.5, deck: 6.7, none: 4.5 }, RW84_COV = { ground: 8.3, tube: 9.0 };
function rw84Solve(els, F, y0, hAt, near, obs) {
  const isFoot = /^(footway|path|cycleway|bridleway|steps|pedestrian|sidewalk|corridor|elevator|platform|proposed|construction|abandoned|razed|via_ferrata)$/;
  const W = [], byNode = new Map();
  for (const el of els.values()) {
    if (el.type !== 'way' || !el.geometry || !el.nodes || el.geometry.length < 2 || el.nodes.length !== el.geometry.length) continue;
    const t = el.tags || {}; let kind = null;
    if (t.highway && t.area !== 'yes' && !isFoot.test(t.highway)) kind = 'road';
    else if (t.railway && /^(rail|light_rail|subway|monorail|tram|narrow_gauge|funicular)$/.test(t.railway)) kind = 'rail';
    if (!kind) continue;
    const X = [], Z = []; let any = false; for (const p of el.geometry) { const q = F.xz(p.lat, p.lon); X.push(q[0]); Z.push(q[1]); if (!any && near(q[0], q[1])) any = true; }
    if (!any) continue;
    const br = (rwYes(t.bridge) || t.bridge === 'viaduct' || t.bridge === 'cantilever' || t.bridge === 'movable') ? 1 : 0, tu = !br && (rwYes(t.tunnel) || t.tunnel === 'culvert' || t.covered === 'yes') ? 1 : 0;
    let L = parseInt(t.layer, 10); if (!(L === L)) L = br ? 1 : tu ? -1 : 0; if (br && L < 1) L = 1; if (tu && L > -1) L = -1;
    const hw = kind === 'rail' ? 'rail' : t.highway.replace('_link', ''), hwd = kind === 'rail' ? 2.2 : Math.max(2, rwWidthOf(t, false) / 2);
    // (resampled every 8-12 m, each map node kept with its id)
    const V = []; for (let k = 0; k < X.length; k++) { if (k) { const d = Math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]), m = Math.ceil(d / 12); for (let q = 1; q < m; q++) V.push({ x: X[k - 1] + (X[k] - X[k - 1]) * q / m, z: Z[k - 1] + (Z[k] - Z[k - 1]) * q / m, n: null }); } V.push({ x: X[k], z: Z[k], n: el.nodes[k] }); }
    let s = 0; for (let k = 0; k < V.length; k++) { if (k) s += Math.hypot(V[k].x - V[k - 1].x, V[k].z - V[k - 1].z); const v = V[k]; v.s = s; const h = hAt(v.x, v.z); v.g = h === null ? 0 : h - y0; v.h = NaN; }
    const w = { id: el.id, kind, hw, br, tu, L, V, hwd, len: s, done: false }; W.push(w);
    for (const v of V) if (v.n != null) { let A = byNode.get(v.n); if (!A) byNode.set(v.n, A = []); A.push([w, v]); }
  }
  if (!W.some(w => w.br || w.tu)) return null;
  // (every vertex in cells of 16 m, to find what passes under or over it)
  const S = 16, cells = new Map(), cellOf = (x, z) => Math.floor(x / S) * 65536 + Math.floor(z / S);
  for (const w of W) for (const v of w.V) { const k = cellOf(v.x, v.z); let A = cells.get(k); if (!A) cells.set(k, A = []); A.push([w, v]); }
  const around = (x, z, r, fn) => { const a0 = Math.floor((x - r) / S), a1 = Math.floor((x + r) / S), b0 = Math.floor((z - r) / S), b1 = Math.floor((z + r) / S); for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const A = cells.get(a * 65536 + b); if (A) for (const e of A) fn(e[0], e[1]); } };
  // (the measured decks, in the frame, in cells too)
  const OB = new Map(); if (obs && obs.length) for (const o of obs) { const q = F.xz(o[0], o[1]), k = cellOf(q[0], q[1]); let A = OB.get(k); if (!A) OB.set(k, A = []); A.push([q[0], q[1], o[2] - y0]); }
  const obsAt = (x, z, want) => { let best = null; const a0 = Math.floor((x - 2.5) / S), a1 = Math.floor((x + 2.5) / S), b0 = Math.floor((z - 2.5) / S), b1 = Math.floor((z + 2.5) / S); for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const A = OB.get(a * 65536 + b); if (A) for (const o of A) if (Math.hypot(o[0] - x, o[1] - z) < 2.5 && (best === null || Math.abs(o[2] - want) < Math.abs(best - want))) best = o[2]; } return best; };
  // (at grade: on the ground)
  for (const w of W) if (!w.br && !w.tu) { for (const v of w.V) v.h = v.g; w.done = true; }
  // (one way laid between its ends: an end where it meets what is laid already is held there; within its bounds - a deck
  // at least as high as what it passes over needs, a tube at least as deep - and as the class allows; smooth)
  const lay = (w, bound) => {
    const V = w.V, n0 = V.length, Vc = RW_VC[w.hw] || RW_VC.road, gmx = Vc[1] * 0.9;
    const anc = k => { const v = V[k]; if (v.n == null) return null; for (const [u, q] of byNode.get(v.n) || []) if (u !== w && u.done && q.h === q.h) return q.h; return null; };
    const hA = anc(0), hB = anc(n0 - 1);
    const N = Math.max(2, Math.ceil(w.len / 8) + 1), ds = w.len / (N - 1) || 1, sAt = []; for (let j = 0; j < N; j++) sAt.push(j * ds);
    let p = 0; const at = (s, f) => { while (p < n0 - 2 && V[p + 1].s < s) p++; while (p > 0 && V[p].s > s) p--; const a = V[p], b = V[Math.min(n0 - 1, p + 1)], t = b.s > a.s ? clamp((s - a.s) / (b.s - a.s), 0, 1) : 0; return f(a) + (f(b) - f(a)) * t; };
    const lo = new Float64Array(N), hi = new Float64Array(N), xs = new Float64Array(N), zs = new Float64Array(N);
    for (let j = 0; j < N; j++) { p = 0; xs[j] = at(sAt[j], v => v.x); p = 0; zs[j] = at(sAt[j], v => v.z); const b = bound(xs[j], zs[j], at(sAt[j], v => v.g)); lo[j] = b[0]; hi[j] = b[1]; }
    // (an end held: the bound near it eased to what the grade allows from it)
    for (let j = 0; j < N; j++) { if (hA !== null) { lo[j] = Math.min(lo[j], hA + gmx * sAt[j]); hi[j] = Math.max(hi[j], hA - gmx * sAt[j]); } if (hB !== null) { lo[j] = Math.min(lo[j], hB + gmx * (w.len - sAt[j])); hi[j] = Math.max(hi[j], hB - gmx * (w.len - sAt[j])); } }
    const wt = new Float64Array(N), d = new Float64Array(N), lam = new Float64Array(N).fill(Math.pow(Vc[0] / (2 * Math.PI * ds), 4));
    let held = 0; if (hA !== null) { wt[0] = 1e6; d[0] = hA; held++; } if (hB !== null) { wt[N - 1] = 1e6; d[N - 1] = hB; held++; }
    let nob = 0; if (w.br && OB.size) for (let j = 0; j < N; j++) { const o = obsAt(xs[j], zs[j], lo[j]); if (o !== null && o > lo[j] - 3 && o < lo[j] + 40) { wt[j] = Math.max(wt[j], 30); d[j] = o; nob++; } }
    if (!held && !nob) for (let j = 0; j < N; j++) { wt[j] = 0.3; d[j] = w.br ? lo[j] : hi[j]; } // (held nowhere: at its bound)
    else if (held === 1 && !nob) { const j = hA !== null ? N - 1 : 0; wt[j] = 0.3; d[j] = w.br ? lo[j] : hi[j]; } // (its free end eased to its bound)
    let y = rwWhit(wt, d, lam);
    for (let it = 0; it < 6; it++) { let bad = 0; for (let j = 0; j < N; j++) { if (wt[j] >= 1e6) continue; if (y[j] < lo[j] - 0.05) { wt[j] = Math.max(wt[j], 60); d[j] = lo[j]; bad++; } else if (y[j] > hi[j] + 0.05) { wt[j] = Math.max(wt[j], 60); d[j] = hi[j]; bad++; } } if (!bad) break; y = rwWhit(wt, d, lam); }
    for (let rep = 0; rep < 3; rep++) { for (let j = 1; j < N; j++) y[j] = clamp(y[j], y[j - 1] - gmx * ds * 1.1, y[j - 1] + gmx * ds * 1.1); for (let j = N - 2; j >= 0; j--) y[j] = clamp(y[j], y[j + 1] - gmx * ds * 1.1, y[j + 1] + gmx * ds * 1.1); }
    if (hA !== null) y[0] = hA; if (hB !== null) y[N - 1] = hB;
    for (const v of V) { const f = clamp(v.s / ds, 0, N - 1.0001), j = Math.floor(f); v.h = y[j] + (y[Math.min(N - 1, j + 1)] - y[j]) * (f - j); }
    w.done = true; w.nob = nob;
  };
  // (what a deck at (x, z) must clear: everything laid already that passes within its width and the other's)
  const deckBound = w => (x, z, g) => { let m = g + RW84_CLR.none; around(x, z, w.hwd + 12, (u, q) => { if (u === w || !u.done || u.tu || q.h !== q.h) return; const r = w.hwd + u.hwd; if (Math.hypot(q.x - x, q.z - z) > r) return; if (u.br && u.L >= w.L) return; const c = u.kind === 'rail' ? RW84_CLR.rail : u.br ? RW84_CLR.deck : RW84_CLR.road; m = Math.max(m, q.h + c); }); return [m, 1e9]; };
  const tubeBound = w => (x, z, g) => { let m = g - RW84_COV.ground; around(x, z, w.hwd + 12, (u, q) => { if (u === w || !u.done || !u.tu || q.h !== q.h || u.L <= w.L) return; if (Math.hypot(q.x - x, q.z - z) > w.hwd + u.hwd) return; m = Math.min(m, q.h - RW84_COV.tube); }); return [-1e9, m]; };
  // (bridges from the lowest layer up, tunnels from the highest down; each layer's ways laid from those that meet what is
  // laid, outwards, three times round)
  const layers = [...new Set(W.filter(w => w.br).map(w => w.L))].sort((a, b) => a - b), deep = [...new Set(W.filter(w => w.tu).map(w => w.L))].sort((a, b) => b - a);
  const metLaid = w => [0, w.V.length - 1].some(k => { const v = w.V[k]; return v.n != null && (byNode.get(v.n) || []).some(([u, q]) => u !== w && u.done); });
  for (const [Ls, kind] of [[layers, 'br'], [deep, 'tu']]) for (const Lv of Ls) { const todo = W.filter(w => w[kind] && w.L === Lv);
    for (let pass = 0; pass < 4; pass++) { let any = false; for (const w of todo) { if (w.done) continue; if (pass < 3 && !metLaid(w)) continue; lay(w, kind === 'br' ? deckBound(w) : tubeBound(w)); any = true; } if (!any && pass < 3) continue; } }
  const out = new Map(); let nob = 0; for (const w of W) { if (!w.br && !w.tu) continue; out.set(+w.id, w); nob += w.nob || 0; }
  return { ways: out, all: W, any: out.size > 0, nob };
}
// a way's laid height where a point lies along it (the nearest place on it), null if it is not one laid on a structure
function rw84YAt(S, id, x, z) {
  const w = S && S.ways.get(+id); if (!w) return null; const V = w.V; let best = 1e18, h = null;
  for (let k = 0; k + 1 < V.length; k++) { const a = V[k], b = V[k + 1], ex = b.x - a.x, ez = b.z - a.z, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - a.x) * ex + (z - a.z) * ez) / L2, 0, 1), d = Math.hypot(x - a.x - ex * t, z - a.z - ez * t); if (d < best) { best = d; h = a.h + (b.h - a.h) * t; } }
  return best < 25 ? h : null;
}
// (the map's other roads in the pack: each one on a structure given its heights, point by point - see rwBridges)
function rw84AssignNet(net, S) { let n = 0; for (const L of net) { if (!(L.br || L.tu)) continue; const y = []; let ok = true; for (let k = 0; k < L.x.length; k++) { const h = rw84YAt(S, L.id, L.x[k], L.z[k]); if (h === null) { ok = false; break; } y.push(Math.round(h * 20) / 20); } if (ok) { L.y = y; n++; } } return n; }
// (the course's line, every pds metres: where it is on a structure, the height laid for it; else NaN)
function rw84CourseY(S, RX, RZ, segW, ways, pds, n) {
  const out = new Float32Array(n).fill(NaN); let k = 0, s0 = 0, any = 0;
  for (let j = 0; j < n; j++) { const s = j * pds; while (k < RX.length - 2 && s0 + Math.hypot(RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]) < s) { s0 += Math.hypot(RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]); k++; }
    const L = Math.hypot(RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]) || 1, t = clamp((s - s0) / L, 0, 1), x = RX[k] + (RX[k + 1] - RX[k]) * t, z = RZ[k] + (RZ[k + 1] - RZ[k]) * t, W = ways[segW[Math.min(segW.length - 1, k)]];
    if (!W) continue; const h = rw84YAt(S, W.id, x, z); if (h !== null) { out[j] = h; any++; } }
  return any ? out : null;
}
// (a pack's height along its line from C.yo, interpolated)
function rw84Yo(C, s) { const Y = C.yo; if (!Y) return NaN; const f = s / (C.pds || 2), k = Math.floor(f); if (k < 0 || k + 1 >= Y.length) return NaN; const a = Y[k], b = Y[k + 1]; return a === a && b === b ? a + (b - a) * (f - k) : NaN; }
// (a net road's height along it, s metres from its start: its own laid heights - see rw84AssignNet)
function rw84Ys(L, cum, s) { const Y = L.y; if (!Y) return null; let k = 0; while (k < cum.length - 2 && cum[k + 1] < s) k++; const t = clamp((s - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]), 0, 1); return Y[k] + (Y[k + 1] - Y[k]) * t; }
// (measured buildings - the game's courses in Tokyo and Yokohama: PLATEAU's building models, given as spec.bh - their
// centres in cells of 24 m; a footprint of the map's own takes the height of the measured buildings inside it: their
// upper quartile, so a block's tall parts count, not its courtyard sheds)
function rw84BhIndex(bh, F) { const S = 24, cells = new Map(); for (const b of bh) { const q = F.xz(b[0], b[1]), k = Math.floor(q[0] / S) * 65536 + Math.floor(q[1] / S); let A = cells.get(k); if (!A) cells.set(k, A = []); A.push([q[0], q[1], b[2]]); } return { S, cells }; }
function rw84BhIn(I, X, Z) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < X.length; k++) { x0 = Math.min(x0, X[k]); x1 = Math.max(x1, X[k]); z0 = Math.min(z0, Z[k]); z1 = Math.max(z1, Z[k]); }
  const hs = []; for (let a = Math.floor(x0 / I.S); a <= Math.floor(x1 / I.S); a++) for (let b = Math.floor(z0 / I.S); b <= Math.floor(z1 / I.S); b++) { const A = I.cells.get(a * 65536 + b); if (A) for (const p of A) if (p[0] >= x0 && p[0] <= x1 && p[1] >= z0 && p[1] <= z1 && rw82InRing(p[0], p[1], X, Z)) hs.push(p[2]); }
  if (!hs.length) return null; hs.sort((p, q) => p - q); return hs[Math.min(hs.length - 1, Math.floor(hs.length * 0.75))]; }
// (the tags a measured height gives a building: its height, its storeys where the map has none - 3.4 m a storey - and a
// flat roof on anything over 14 m that the map gives no roof)
function rw84BhTags(t, mh) { const o = Object.assign({}, t, { height: String(mh) }); if (!(rwNum(t['building:levels']) > 0)) o['building:levels'] = String(Math.max(1, Math.round((mh - 0.5) / 3.4))); if (mh > 14 && !t['roof:shape']) o['roof:shape'] = 'flat'; return o; }
