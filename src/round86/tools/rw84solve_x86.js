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
const rwYes = v => v === 'yes' || v === '1' || v === 'true' || v === 'viaduct' || v === 'boardwalk' || v === 'cantilever' || v === 'covered' || v === 'trestle' || v === 'aqueduct' || v === 'building_passage' || v === 'avalanche_protector';
const RW_VC = { motorway: [300, 0.075, 2500], trunk: [240, 0.09, 1200], primary: [190, 0.12, 600], secondary: [150, 0.14, 350], tertiary: [125, 0.16, 220], unclassified: [105, 0.18, 140], residential: [95, 0.2, 110], living_street: [85, 0.2, 90], road: [105, 0.18, 140], service: [85, 0.22, 80], track: [85, 0.24, 60], raceway: [150, 0.18, 200], busway: [150, 0.12, 300], escape: [70, 0.25, 50], pedestrian: [85, 0.2, 90] };
function rwWhit(w, d, lam) {
  const n = d.length, A0 = new Float64Array(n), A1 = new Float64Array(n), A2 = new Float64Array(n), b = new Float64Array(n);
  for (let i = 0; i < n; i++) { A0[i] = w[i] + 1e-9; b[i] = w[i] * d[i]; }
  for (let k = 0; k + 2 < n; k++) { const l = lam[k + 1]; A0[k] += l; A0[k + 1] += 4 * l; A0[k + 2] += l; A1[k] -= 2 * l; A1[k + 1] -= 2 * l; A2[k] += l; }
  const L0 = new Float64Array(n), L1 = new Float64Array(n), L2 = new Float64Array(n), z = new Float64Array(n), y = new Float64Array(n);
  for (let i = 0; i < n; i++) { const l2 = i >= 2 ? A2[i - 2] / L0[i - 2] : 0, l1 = i >= 1 ? (A1[i - 1] - l2 * (i >= 2 ? L1[i - 1] : 0)) / L0[i - 1] : 0;
    L0[i] = Math.sqrt(Math.max(1e-12, A0[i] - l1 * l1 - l2 * l2)); L1[i] = l1; L2[i] = l2; }
  for (let i = 0; i < n; i++) z[i] = (b[i] - (i >= 1 ? L1[i] * z[i - 1] : 0) - (i >= 2 ? L2[i] * z[i - 2] : 0)) / L0[i];
  for (let i = n - 1; i >= 0; i--) y[i] = (z[i] - (i + 1 < n ? L1[i + 1] * y[i + 1] : 0) - (i + 2 < n ? L2[i + 2] * y[i + 2] : 0)) / L0[i];
  return y;
}
const RW84_CLR = { road: 6.7, rail: 8.5, deck: 6.7, none: 4.5 }, RW84_COV = { ground: 8.3, tube: 9.0 };
