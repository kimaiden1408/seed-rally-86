// ==== ROUND 56: THE MAP'S BARRIERS WHERE THEY STAND, AS THEY ARE BUILT ====
// The map draws a road's barriers as lines of their own: barrier=guard_rail (its smooth face on the right of the line;
// material=wood, two_sided=yes), jersey_barrier, cable_barrier, tyres, wall (wall=noise_barrier), retaining_wall (its
// lower ground on the right of the line). Those that run along the course within a car's reach of it - from RW_MB_IN
// inside the road's edge (the map's own error) out to the stage's edge, within 35 degrees of the road's line - are the
// course's own barriers there: each on its side at the distance the map has it from the road's line, smoothed along the
// road over a few metres and never on the road (its face at least a little past the edge). Where the map has one on a
// side the game puts none of its own there: no guard rail by the drop rule, no motorway rail, no circuit rail. What is
// left of the map's lines (where they leave the road, cross it, stand beyond reach, or are fences and hedges) stands
// where the map has it, as before. A retaining wall is the course's only where the road is on its lower side (the wall
// rising beside it); one the road stands on is left where the map has it.
// Their shapes (rwMbDim, rwMbSweep), as built:
// - a road's guard rail: a steel W-beam 0.31 m deep (profile A), its top 0.70 m above the ground, on C100 posts every
//   2 m behind spacers (France's GS2: Tertu, Marcegaglia, Aximum); wood and steel where the map says wood: half logs
//   18 cm across over the steel, on wooden posts; both faces railed where the map says two_sided;
// - a circuit's: three W-beams stacked to 1.1 m (the FIA's standard guard rail is a triple one; its drawings are not
//   public);
// - a concrete safety barrier: the New Jersey shape, 0.81 m high, 0.61 m across its foot and 0.15 m at its top, its face
//   rising 75 mm, then at 55 degrees to 0.33 m, then near upright (FHWA), in precast lengths of 4 m;
// - wire ropes: four, 19 mm, at 0.48, 0.56, 0.64 and 0.72 m on posts every 2.5 m (Safence / Flexfence);
// - tyres: stacked a metre high (FIA: at least 1 m), two rows deep, a belt across their face;
// - a wall: as high as the map says, else 1.2 m (a circuit's concrete 1.0 m); a noise barrier 3 m; a retaining wall up
//   to the ground behind it.
const RW_MB_KIND = { rail: 6, jersey: 7, wall: 8, cable: 9, tyres: 10, retain: 11, noise: 12 };
const RW_MB_IN = 1.5, RW_MB_ANG = Math.cos(35 * D2R), RW_MB_CLR = 0.12;
// the map's barrier from its tags: { k, st } (null where it is not one)
function rwBarOf(t) {
  const b = t.barrier, w = t.wall || '';
  if (b === 'guard_rail') return { k: 'rail', st: t.material === 'wood' ? 'wood' : rwYes(t.two_sided) ? 'two' : t.material || '' };
  if (b === 'jersey_barrier') return { k: 'jersey', st: '' };
  if (b === 'cable_barrier') return { k: 'cable', st: '' };
  if (b === 'tyres') return { k: 'tyres', st: '' };
  if (b === 'retaining_wall' || w === 'retaining_wall') return { k: 'retain', st: t.material || '' };
  if (b === 'wall' && w === 'noise_barrier') return { k: 'noise', st: t.material || '' };
  if (b === 'wall' || b === 'city_wall') return { k: 'wall', st: w || t.material || '' };
  if (b === 'fence') return { k: 'fence', st: t.fence_type || t.material || '' };
  if (b === 'hedge') return { k: 'hedge', st: '' };
  return null;
}
// a barrier's build: H its top above the ground at its line; f its face in front of the map's line (toward the road), b
// its back behind it; post the spacing of its posts (0: none); e its ends turned down; n beams stacked
function rwMbDim(k, st, h, race) {
  if (k === 'rail') { if (race) return { H: 1.1, f: 0, b: 0.3, post: 2, e: 1, n: 3 };
    if (st === 'wood') return { H: 0.7, f: 0, b: 0.26, post: 2, e: 1, n: 1, wood: 1 };
    if (st === 'two') return { H: 0.7, f: 0.2, b: 0.2, post: 2, e: 1, n: 1, two: 1 };
    return { H: 0.7, f: 0, b: 0.3, post: 2, e: 1, n: 1 }; }
  if (k === 'jersey') return { H: 0.81, f: 0.305, b: 0.305, post: 0 };
  if (k === 'cable') return { H: 0.72, f: 0.04, b: 0.04, post: 2.5, e: 1 };
  if (k === 'tyres') return { H: Math.max(1, h || 1), f: 0, b: 1.2, post: 0 };
  if (k === 'retain') return { H: h || 0, f: 0.25, b: 0.25, post: 0 };
  if (k === 'noise') return { H: h > 0 ? Math.min(6, h) : 3, f: 0.08, b: 0.08, post: 4 };
  const t = race ? 0.3 : 0.45; return { H: h > 0 ? Math.min(3, h) : race ? 1 : 1.2, f: t / 2, b: t / 2, post: 0 };
}
// The course's barriers from the map: p.mb[0 left, 1 right] on each canonical point where one stands ({ k, st, h, u: its
// line's distance from the road's line, D: its build, ef: 0 at a run's end, 1 next to it, else 2, bi: which line});
// C._mbFree the map's lines less what became the course's; C._mbSt what was done
function rwMapBars(K) {
  const C = K.pack, P = K.pts, n = K.cN, B = C.bar || [], cell = 16, G = new Map(), cum = [];
  B.forEach((b, bi) => { if (!(b.k in RW_MB_KIND)) return; const X = b.x, Z = b.z, c = [0];
    for (let q = 0; q + 1 < X.length; q++) { const L = Math.hypot(X[q + 1] - X[q], Z[q + 1] - Z[q]); c.push(c[q] + L); const m = Math.max(1, Math.ceil(L / 6));
      for (let e = 0; e <= m; e++) { const kk = Math.floor((X[q] + (X[q + 1] - X[q]) * e / m) / cell) + ',' + Math.floor((Z[q] + (Z[q + 1] - Z[q]) * e / m) / cell); let l = G.get(kk); if (!l) G.set(kk, l = []); if (l[l.length - 2] !== bi || l[l.length - 1] !== q) l.push(bi, q); } }
    cum[bi] = c; });
  for (let i = 0; i < n; i++) if (P[i].mb) delete P[i].mb;
  const St = { n, side: [0, 0], kinds: {}, push: 0, pushMax: 0, lower: 0, fill: 0, free: 0, freeLen: 0, takenLen: 0 }; C._mbSt = St;
  if (!G.size) { C._mbFree = null; return St; }
  const S = [new Array(n), new Array(n)];
  for (let i = 0; i < n; i++) { const p = P[i]; if (p.wall || p.rwtu || p.tag === 'bridge' || p.rwturn || p.rwhide) continue;
    const hw = p.w / 2, lx = Math.cos(p.h), lz = -Math.sin(p.h), fx = Math.sin(p.h), fz = Math.cos(p.h), reach = hw + STAGE_EDGE + 0.5, r = Math.ceil(reach / cell) + 1;
    const cx = Math.floor(p.x / cell), cz = Math.floor(p.z / cell), seen = new Set();
    for (let a = -r; a <= r; a++) for (let c2 = -r; c2 <= r; c2++) { const l = G.get((cx + a) + ',' + (cz + c2)); if (!l) continue;
      for (let j = 0; j < l.length; j += 2) { const bi = l[j], q = l[j + 1], sk = bi * 65536 + q; if (seen.has(sk)) continue; seen.add(sk);
        const b = B[bi], ax = b.x[q], az = b.z[q], ex = b.x[q + 1] - ax, ez = b.z[q + 1] - az, L = Math.hypot(ex, ez); if (L < 0.05 || Math.abs(ex * fx + ez * fz) / L < RW_MB_ANG) continue;
        const det = lz * ex - lx * ez; if (Math.abs(det) < 1e-9) continue;
        const dx = ax - p.x, dz = az - p.z, u = (dz * ex - dx * ez) / det, t = (lx * dz - lz * dx) / det; if (t < -0.02 || t > 1.02) continue;
        const au = Math.abs(u); if (au < hw - RW_MB_IN || au > reach) continue; const s = u > 0 ? 0 : 1;
        // (a retaining wall only where the road is on its lower side: the map's lower ground is right of its line)
        if (b.k === 'retain') { const rx = -(s ? -lx : lx), rz = -(s ? -lz : lz); if (rx * -ez + rz * ex <= 0) continue; }
        const cur = S[s][i]; if (!cur || au < cur.u) S[s][i] = { bi, q, t: clamp(t, 0, 1), u: au }; } } }
  const taken = new Map(), race = i => P[i].rwhw === 'raceway';
  for (let s = 0; s < 2; s++) { const A = S[s];
    // (gaps of one or two points, between two lengths of one kind, are the map's breaks between its ways: filled)
    for (let i = 1; i < n - 1; i++) if (!A[i] && A[i - 1]) { let j = i; while (j < n && !A[j] && j - i < 3) j++;
      if (j - i <= 2 && j < n && A[j] && B[A[i - 1].bi].k === B[A[j].bi].k) { for (let k = i; k < j; k++) { A[k] = { bi: A[i - 1].bi, q: -1, t: 0, u: A[i - 1].u + (A[j].u - A[i - 1].u) * (k - i + 1) / (j - i + 1) }; St.fill++; } }
      i = j; }
    // (runs: a point alone is dropped; the distance smoothed along each, a median of five then a mean of three)
    for (let i = 0; i < n; i++) { if (!A[i]) continue; let j = i; while (j < n && A[j] && B[A[j].bi].k === B[A[i].bi].k) j++;
      if (j - i < 2) { A[i] = null; i = j - 1; continue; }
      const U = []; for (let k = i; k < j; k++) U.push(A[k].u); const M = U.map((v, k) => { const w = U.slice(Math.max(0, k - 2), Math.min(U.length, k + 3)).sort((x, y) => x - y); return w[w.length >> 1]; });
      for (let k = i; k < j; k++) { const a = M[Math.max(0, k - i - 1)], b2 = M[k - i], c = M[Math.min(j - i - 1, k - i + 1)], b = B[A[k].bi], p = P[k], D = rwMbDim(b.k, b.wt, b.h, race(k)), u0 = (a + b2 + c) / 3;
        // (never on the road: its face at least RW_MB_CLR past the edge)
        const umin = p.w / 2 + RW_MB_CLR + D.f, u = Math.max(u0, umin); if (u > u0 + 1e-6) { St.push++; St.pushMax = Math.max(St.pushMax, u - u0); }
        (p.mb || (p.mb = [null, null]))[s] = { k: b.k, st: b.wt || '', h: b.h || 0, u, D, ef: Math.min(2, k - i, j - 1 - k), bi: A[k].bi };
        if (b.k === 'retain') St.lower++;
        St.kinds[b.k] = (St.kinds[b.k] || 0) + 1; St.side[s]++;
        if (A[k].q >= 0) { const c2 = cum[A[k].bi], L = c2[A[k].q + 1] - c2[A[k].q]; let tl = taken.get(A[k].bi); if (!tl) taken.set(A[k].bi, tl = []); tl.push(c2[A[k].q] + A[k].t * L); }
        if (p.rwrb) p.rwrb[s] = 0; }
      i = j - 1; } }
  // (what is left of each line: its stretches clear of what became the course's - each taken point's metre and a bit
  // either side, and the gaps of up to 7 m between them - kept where 0.8 m or longer)
  const free = [];
  B.forEach((b, bi) => { const tl = taken.get(bi); if (!tl) { free.push(b); return; } tl.sort((x, y) => x - y); const iv = []; let a = tl[0] - 1.3, e = tl[0] + 1.3;
    for (let k = 1; k < tl.length; k++) { if (tl[k] - 1.3 <= e + 7) e = tl[k] + 1.3; else { iv.push([a, e]); a = tl[k] - 1.3; e = tl[k] + 1.3; } } iv.push([a, e]);
    const c = cum[bi], tot = c[c.length - 1], at = s2 => { let q = 0; while (q < c.length - 2 && c[q + 1] < s2) q++; const t = clamp((s2 - c[q]) / Math.max(1e-6, c[q + 1] - c[q]), 0, 1); return [b.x[q] + (b.x[q + 1] - b.x[q]) * t, b.z[q] + (b.z[q + 1] - b.z[q]) * t]; };
    let from = 0; const piece = (s0, s1) => { if (s1 - s0 < 0.8) return; const X = [], Z = [], [x0, z0] = at(s0); X.push(x0); Z.push(z0);
      for (let q = 1; q < c.length - 1; q++) if (c[q] > s0 && c[q] < s1) { X.push(b.x[q]); Z.push(b.z[q]); } const [x1, z1] = at(s1); X.push(x1); Z.push(z1); free.push(Object.assign({}, b, { x: X, z: Z, part: 1 })); St.freeLen += s1 - s0; };
    for (const [a2, e2] of iv) { piece(from, Math.max(from, a2)); St.takenLen += Math.min(tot, e2) - Math.max(0, a2); from = Math.max(from, e2); } piece(from, tot); });
  St.free = free.length; C._mbFree = free; return St;
}
// the map's lines that stand on their own (all of them where none became the course's)
function rwBarFree(C) { return C._mbFree || C.bar || []; }
// The shapes, swept along a path of samples { x, z, y (the ground at the map's line), ax, az (across it, toward its back:
// a unit vector), e (1, or less where a rail's end turns down into the ground), Hr (a retaining wall's height there) }:
// each kind's cross-section, x back from its face (its face at the line less D.f), y up from the ground. Steel, concrete
// and tyres go into Bk, masonry into Bm; posts into out.posts ({ x, y, z, top, h, k: 'post' | 'log' | 'hea' })
const RW_MB_W = [[0.05, 0.31], [0, 0.27], [0, 0.2], [0.06, 0.155], [0, 0.11], [0, 0.04], [0.05, 0]]; // a W-beam's face, top down
function rwMbSweep(Bk, Bm, m, D, path, out) {
  const N = path.length; if (N < 2) return; const k = m.k, H = D.H, CL = out.cols;
  const yA = (y, S) => D.e ? y - H * (1 - S.e) : y;
  const W = (S, p) => [S.x + S.ax * (p[0] - D.f), S.y + yA(p[1], S), S.z + S.az * (p[0] - D.f)];
  const strip = (Bx, prof, col, two, cv) => { for (let q = 0; q + 1 < N; q++) { const A = path[q], C2 = path[q + 1], cc = cv ? cv(q) : col;
      for (let v = 0; v + 1 < prof.length; v++) { const p0 = prof[v], p1 = prof[v + 1], nx = p1[1] - p0[1], ny = -(p1[0] - p0[0]), nl = Math.hypot(nx, ny) || 1, nn = [A.ax * nx / nl, ny / nl, A.az * nx / nl];
        const a0 = W(A, p0), a1 = W(A, p1), b0 = W(C2, p0), b1 = W(C2, p1); Bx.quad(a0, b0, b1, a1, cc, nn); if (two) Bx.quad(a0, b0, b1, a1, cc, [-nn[0], -nn[1], -nn[2]]); } } };
  const caps = (Bx, prof, col) => { for (const [S, T2] of [[path[0], path[1]], [path[N - 1], path[N - 2]]]) { const fx = S.x - T2.x, fz = S.z - T2.z, fl = Math.hypot(fx, fz) || 1, nn = [fx / fl, 0, fz / fl]; // (out of the run's end)
      for (let v = 1; v + 1 < prof.length; v++) Bx.tri(W(S, prof[0]), W(S, prof[v]), W(S, prof[v + 1]), col, nn); } };
  const posts = (sp, off, top, kind) => { let s = 0, next = sp * 0.5; for (let q = 0; q + 1 < N; q++) { const A = path[q], C2 = path[q + 1], L = Math.hypot(C2.x - A.x, C2.z - A.z);
      while (next <= s + L) { const t = (next - s) / Math.max(1e-6, L), x = A.x + (C2.x - A.x) * t, z = A.z + (C2.z - A.z) * t, y = A.y + (C2.y - A.y) * t, e = A.e + (C2.e - A.e) * t;
        if (!D.e || e > 0.5) out.posts.push({ x: x + A.ax * (off - D.f), y: y, z: z + A.az * (off - D.f), top: y + yA(top, { e }), h: Math.atan2(C2.x - A.x, C2.z - A.z), k: kind }); next += sp; }
      s += L; } };
  if (k === 'rail') {
    if (D.wood) { // (a half log across its face, over the steel behind it; wooden posts)
      const R = 0.09, yc = H - R, prof = []; for (let a = 90; a >= -90; a -= 30) prof.push([R - R * Math.cos(a * D2R), yc + R * Math.sin(a * D2R)]);
      strip(Bk, prof, CL.wood, false); strip(Bk, [[R + 0.02, yc + R], [R + 0.02, yc - R]].reverse(), CL.rail, true); posts(D.post, R + 0.1, H - 0.02, 'log'); return; }
    const beams = D.n || 1; for (let b = 0; b < beams; b++) { const y0 = H - 0.31 * (b + 1), prof = RW_MB_W.map(([x, y]) => [x, y0 + y]); strip(Bk, prof, CL.rail, true);
      if (D.two) strip(Bk, prof.map(([x, y]) => [D.f + D.b - x, y]).reverse(), CL.rail, true); }
    posts(D.post, D.two ? D.f : 0.25, H - 0.02, 'post'); return; }
  if (k === 'cable') { for (const yr of [0.48, 0.56, 0.64, 0.72]) { const r = 0.0095; strip(Bk, [[0.04 - r, yr + r], [0.04 - r, yr - r], [0.04 + r, yr - r], [0.04 + r, yr + r], [0.04 - r, yr + r]].reverse(), CL.rope, false); }
    posts(D.post, 0.04, H + 0.06, 'post'); return; }
  if (k === 'jersey') { const pr = [[0.61, -0.3], [0.61, 0.075], [0.431, 0.33], [0.38, 0.81], [0.23, 0.81], [0.179, 0.33], [0, 0.075], [0, -0.3]];
    const cv = q => { const s2 = Math.floor(q * 2 / 4); return s2 % 2 ? CL.conc : CL.conc2; }; strip(Bk, pr, CL.conc, false, cv); caps(Bk, pr, CL.conc); return; }
  if (k === 'tyres') { const d = 1.2, pr = [[d, -0.2], [d, H], [0, H], [0, -0.2]]; strip(Bk, [[d, -0.2], [d, H], [0.05, H]], CL.tyre, false); strip(Bk, [[0.05, H], [0, H - 0.05], [0, -0.2]], CL.belt, false); caps(Bk, pr, CL.tyre); return; }
  if (k === 'noise') { const pr = [[0.16, -0.3], [0.16, H], [0, H], [0, -0.3]]; strip(Bk, pr, CL.noise, false); caps(Bk, pr, CL.noise); posts(D.post, 0.08, H + 0.05, 'hea'); return; }
  if (k === 'retain') { const Bx = /concrete/.test(m.st) ? Bk : Bm, col = /concrete/.test(m.st) ? CL.conc : CL.mas; // (its face toward the road, from its foot up to the ground behind it; its top back 0.5 m)
    const at = (S, x, y) => [S.x + S.ax * (x - D.f), S.y + y, S.z + S.az * (x - D.f)];
    for (let q = 0; q + 1 < N; q++) { const A = path[q], C2 = path[q + 1];
      Bx.quad(at(A, 0, -0.3), at(C2, 0, -0.3), at(C2, 0, C2.Hr), at(A, 0, A.Hr), col, [-A.ax, 0, -A.az]);
      Bx.quad(at(A, 0, A.Hr), at(C2, 0, C2.Hr), at(C2, 0.5, C2.Hr), at(A, 0.5, A.Hr), col, [0, 1, 0]); } return; }
  // (a wall: concrete on a circuit or where the map says so, else masonry; brick where the map says brick)
  const conc = /concrete/.test(m.st) || out.race, Bx = conc || /brick/.test(m.st) ? Bk : Bm, col = conc ? CL.conc : /brick/.test(m.st) ? CL.brick : CL.mas, t = D.f + D.b, pr = [[t, -0.3], [t, H], [0, H], [0, -0.3]];
  strip(Bx, pr, col, false, conc ? q => (Math.floor(q / 2) % 2 ? CL.conc : CL.conc2) : null); caps(Bx, pr, col); // (concrete in 4 m panels, a shade apart)
}
// the colours: galvanised steel, its wire ropes, concrete (two shades of precast), masonry, brick, wood, tyres and their
// belt, a noise barrier's panels
function rwMbCols(E) { const c = x => new THREE.Color(x), rc = E.railC || [0.76, 0.78, 0.8];
  return { rail: new THREE.Color(rc[0], rc[1], rc[2]), rope: c('#9ca2a8'), conc: c('#bdbab2'), conc2: c('#b3b0a8'), mas: new THREE.Color(E.masonry || '#a39a8a'), brick: c('#93574a'), wood: c('#7b5c3e'), tyre: c('#2a2b2d'), belt: c('#151516'), noise: c('#6f7f74') }; }
// the path along the course's side s over road points i..j-1 (its map line at its distance; the ground as the course's
// own rail stands on it; a rail's ends turned down)
function rwMbPath(T, s, i, j, gY) { const P = T.pts, sd = s ? -1 : 1, out = [];
  for (let k = i; k < j; k++) { const p = P[k], m = p.mb[s], lx = Math.cos(p.h) * sd, lz = -Math.sin(p.h) * sd, x = p.x + lx * m.u, z = p.z + lz * m.u, y = railBase(p, sd, gY(x, z));
    const e = !m.D.e ? 1 : m.ef === 0 ? 0.15 : m.ef === 1 ? 0.6 : 1, Hr = m.k === 'retain' ? clamp(gY(x + lx * 1.5, z + lz * 1.5) - y, 1, 6) : 0; out.push({ x, z, y, ax: lx, az: lz, e, Hr }); }
  return out; }
// the map's line on its own, sampled every 2 m on the ground; its face on the right of the line (as the map draws a
// guard rail), its back on the left
function rwMbLinePath(X, Z, gY, step) { const out = []; for (let q = 0; q + 1 < X.length; q++) { const dx = X[q + 1] - X[q], dz = Z[q + 1] - Z[q], L = Math.hypot(dx, dz); if (L < 0.05) continue; const m = Math.max(1, Math.ceil(L / step)), ax = dz / L, az = -dx / L;
    for (let e = 0; e < m; e++) { const x = X[q] + dx * e / m, z = Z[q] + dz * e / m; out.push({ x, z, y: gY(x, z), ax, az, e: 1, Hr: 1.2 }); } }
  const q = X.length - 1, last = out[out.length - 1]; if (last) out.push({ x: X[q], z: Z[q], y: gY(X[q], Z[q]), ax: last.ax, az: last.az, e: 1, Hr: 1.2 });
  if (out.length > 2) { out[0].e = out[out.length - 1].e = 0.15; out[1].e = out[out.length - 2].e = 0.6; } return out; }
// The course's own: every run along each side, swept (see rwMbSweep); what is drawn, by kind (metres of each side)
function rwMbDraw(T, gY, E, Bk, Bm, out) { const P = T.pts, n = Math.min(P.length, T.cN || P.length), st = {}; out.cols = out.cols || rwMbCols(E);
  for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const m = P[i].mb && P[i].mb[s]; if (!m) continue; let j = i; while (j < n && P[j].mb && P[j].mb[s] && P[j].mb[s].k === m.k && P[j].mb[s].st === m.st) j++;
    if (j - i >= 2) { out.race = P[i].rwhw === 'raceway'; rwMbSweep(Bk, Bm, m, m.D, rwMbPath(T, s, i, j, gY), out); st[m.k] = (st[m.k] || 0) + (j - i) * STEP; } i = j - 1; }
  return st; }
