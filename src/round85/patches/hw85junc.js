// ==== ROUND 85: INTERCHANGES AND JUNCTIONS ====
// Where a slip road or another expressway leaves or joins the course, the two are joined as an interchange is built,
// not laid over each other. Before, every way of the network was its own deck from the middle of the road it left,
// with a parapet down each side, climbing or falling from its first metre: at a junction its deck and walls cut across
// the course's lanes.
// - A diverge: a deceleration lane added beside the course before the map's diverge, as long as the road's design speed
//   and the country's rules make it, tapered in; past the diverge the slip road's lane runs on beside the course until
//   its edge has drawn clear of the course's by the width of the nose (RW85.nose), the painted gore between them; at the
//   nose a crash cushion. A merge: the same the other way, an acceleration lane after it. Where the map's lanes already
//   drop or add a lane there, no lane is added: the course's own width is it.
// - The slip road is held level with the course to its nose, then eased into its own heights; its deck and parapets
//   begin at the nose. The course's parapet, rail or the map's barrier on that side stands at the added lane's outer
//   edge instead, and the course is open to the lane; the lane is road to drive on (T.hwL, read as a lane beside the
//   track is: jkAt).
// - The course stays on the main line: each slip road is closed at its nose, a row of barriers across it and a no-entry
//   board, as a closed road's side roads are.
// - Two of the network's expressways that meet (a junction's connector leaving another expressway) are joined the same
//   way, without the added lanes: the minor road's deck begins at its nose, the pavement between it and the major road
//   filled and painted, the major road's parapet open there.
const RW85 = { nose: 1.2, look: 700, wl: 3.5 };
// (a slip road's lane lengths by the country's rules and the main road's design speed: deceleration, acceleration and
// taper, metres. Germany, Austria, Switzerland: the RAA's 250 m strips and 60 m tapers; Japan: 道路構造令's speed-change
// lanes, short on the urban expressways)
function rw85Lens(cc, V) {
  if (cc === 'DE' || cc === 'AT' || cc === 'CH') return { Ld: 250, La: 250, Lt: 60 };
  if (cc === 'FR' || cc === 'IT' || cc === 'ES') return { Ld: 200, La: 250, Lt: 60 };
  if (cc === 'AE') return { Ld: 150, La: 200, Lt: 60 };
  if (V >= 100) return { Ld: 100, La: 180, Lt: 60 };
  if (V >= 80) return { Ld: 90, La: 160, Lt: 50 };
  return { Ld: 50, La: 90, Lt: 30 };
}
function rw85Hw(L) { return !!L && !L.foot && /^(motorway|trunk)(_link)?$/.test(L.hw || ''); }
function rw85Cum(L) { if (L._c85) return L._c85; const c = [0]; for (let k = 1; k < L.x.length; k++) c.push(c[k - 1] + Math.hypot(L.x[k] - L.x[k - 1], L.z[k] - L.z[k - 1])); return L._c85 = c; }
function rw85At(L, cum, s) { let k = 0; while (k < cum.length - 2 && cum[k + 1] < s) k++; const t = clamp((s - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]), 0, 1); return [L.x[k] + (L.x[k + 1] - L.x[k]) * t, L.z[k] + (L.z[k + 1] - L.z[k]) * t, Math.atan2(L.x[k + 1] - L.x[k], L.z[k + 1] - L.z[k])]; }
// (a way's laid height at s as the solver laid it - before any hold of this round's)
function rw85Yraw(L, cum, s) { const Y = L.y; if (!Y) return null; let k = 0; while (k < cum.length - 2 && cum[k + 1] < s) k++; const t = clamp((s - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]), 0, 1); return Y[k] + (Y[k + 1] - Y[k]) * t; }
// (the course's plane at its point i and lat across: its height and crossfall continued, without its bumps)
function rw85Yc(T, i, lat) { const s = i * STEP; return roadYAt(T, s) - bankAt(T, s) * lat; }
// (the first lap's points on a circuit, all of them else)
function rw85N(T) { const LP = colLP(T); return LP > 0 ? LP : T.pts.length; }
// (the course's point nearest (x, z) within m points either side of i, round the lap on a circuit)
function rw85Near(T, x, z, i, m) { const P = T.pts, n = rw85N(T), loop = colLP(T) > 0; let bi = -1, bd = 1e18;
  for (let k = i - m; k <= i + m; k++) { const j = loop ? ((k % n) + n) % n : k; if (j < 0 || j >= n) continue; const d = (P[j].x - x) * (P[j].x - x) + (P[j].z - z) * (P[j].z - z); if (d < bd) { bd = d; bi = j; } }
  return bi; }
// (how far apart two of the course's points are, in points, the short way round a circuit)
function rw85Di(T, a, b) { const n = rw85N(T); let d = b - a; if (colLP(T) > 0) { if (d > n / 2) d -= n; if (d < -n / 2) d += n; } return d; }
function rw85Lat(p, x, z) { return (x - p.x) * Math.cos(p.h) - (z - p.z) * Math.sin(p.h); }
// the course's interchanges, from the stage's points and the network (once a stage, at its making: see rwStageOf)
function rw85Plan(T) {
  const C = T.real; if (!C || !C.hw84 || T.j85) return T.j85;
  const P = T.pts, n = rw85N(T), loop = colLP(T) > 0, cc = rwCountryOf(C), st = T.j85 = { cj: [], nj: [], lanes: 0, closed: 0, skipped: {} };
  const skip = why => { st.skipped[why] = (st.skipped[why] || 0) + 1; };
  const spd = i => { const p = P[i], wi = C.r && C.r.w ? C.r.w[p.rwv] : -1, W = wi != null && wi >= 0 ? (C.ways || [])[wi] : null, t = W && W.t; const v = t ? rwSpeedOf(t.maxspeed) : null; return v || (p.rwhw === 'motorway' ? (cc === 'JP' ? 80 : 120) : 80); };
  const E = [new Float32Array(n), new Float32Array(n)], GO = [new Float32Array(n).fill(-1), new Float32Array(n).fill(-1)], WL = [new Float32Array(n), new Float32Array(n)];
  const HW = (C.net || []).filter(L => !L.own && rw85Hw(L) && L.x.length > 1 && !L.tu);
  // (the ways' ends, so a slip road the map splits into several ways - at a bridge's end, where its lanes change - is
  // followed on from one to the next)
  const key = (x, z) => Math.round(x * 10) + ',' + Math.round(z * 10), ENDS = new Map();
  for (const L of HW) for (const e of [0, 1]) { const k = e ? L.x.length - 1 : 0, kk = key(L.x[k], L.z[k]); let A = ENDS.get(kk); if (!A) ENDS.set(kk, A = []); A.push({ L, e }); }
  // (a walk along a slip road from its end e at the course: [way, from, to] pieces, in the way's own metres; with the
  // traffic for a diverge, against it for a merge)
  const chain = (L0, e0, kind) => { const out = []; let L = L0, e = e0, tot = 0, guard = 0;
    while (L && tot < RW85.look && guard++ < 12) { const cum = rw85Cum(L), len = cum[cum.length - 1]; out.push({ L, cum, len, e, t0: tot }); tot += len;
      const k = e ? 0 : L.x.length - 1, kk = key(L.x[k], L.z[k]), hx = e ? L.x[0] - L.x[1] : L.x[k] - L.x[k - 1], hz = e ? L.z[0] - L.z[1] : L.z[k] - L.z[k - 1], hh = Math.atan2(hx, hz); let best = null;
      for (const c of ENDS.get(kk) || []) { const M = c.L; if (M === L || out.some(o => o.L === M) || !M.one) continue; const away = (c.e === 0) === (M.one > 0); if (kind === 'div' ? !away : away) continue;
        const j = c.e ? M.x.length - 2 : 1, j0 = c.e ? M.x.length - 1 : 0, dh = Math.abs(wrapAngle(Math.atan2(M.x[j] - M.x[j0], M.z[j] - M.z[j0]) - hh)); if (dh > 1.2) continue; if (!best || dh < best.dh) best = { M, e: c.e, dh }; }
      if (!best) break; L = best.M; e = best.e; }
    return out; };
  const along = (ch, s) => { for (const c of ch) if (s <= c.t0 + c.len || c === ch[ch.length - 1]) { const u = clamp(s - c.t0, 0, c.len), sl = c.e ? c.len - u : u; return [c, sl]; } return [ch[0], 0]; };
  for (const L of HW) { const cum = rw85Cum(L), len = cum[cum.length - 1]; if (len < 6) continue;
    for (const end of [0, 1]) {
      const k = end ? L.x.length - 1 : 0, f = rw84Pt(T, L.x[k], L.z[k]); if (!f || f.d > 1.2) continue;
      const i0 = f.i, p0 = P[i0], yL = L.y ? L.y[k] : null;
      if (yL != null ? Math.abs(yL - p0.y) > 2.5 : !!(p0.wall || p0.tag === 'bridge')) { skip('level'); continue; }
      if (p0.rwtu) { skip('tunnel'); continue; }
      // (which way its traffic runs: away from the course - a diverge - or onto it - a merge)
      if (!L.one) { skip('two-way'); continue; } const leaves = (end === 0) === (L.one > 0), kind = leaves ? 'div' : 'mrg';
      // (its walk from the course: every metre, the course's point beside it, how far across from that point's line)
      const ch = chain(L, end, kind), tot = ch.reduce((a, c) => a + c.len, 0), S = [], dir = end ? -1 : 1, wR = Math.max(3.2, L.w || 5), wl = clamp((L.w || 5) / Math.max(1, L.ln || 1), 3, 3.75);
      let hint = i0, sSep = -1, sNose = -1, iSep = -1, iNose = -1, sd = 0, bad = false;
      for (let s = 0; s <= Math.min(tot, RW85.look); s += 1) { const [c, sl] = along(ch, s), [x, z] = rw85At(c.L, c.cum, sl), ic = rw85Near(T, x, z, hint, 40); if (ic < 0) { bad = true; break; } hint = ic;
        const q = P[ic], lat = rw85Lat(q, x, z), d = Math.abs(lat), wRc = Math.max(3.2, c.L.w || wR), e = d - q.w / 2 - wRc / 2;
        if (s >= 12 && !sd) sd = lat >= 0 ? 1 : -1; S.push({ s, i: ic, lat, d, x, z, c, sl, wR: wRc });
        if (sSep < 0 && e >= 0) { sSep = s; iSep = ic; } if (e >= RW85.nose) { sNose = s; iNose = ic; break; } }
      // (a slip road the map draws over the course's edge all the way from where it begins beside it - an entrance from
      // the street alongside, climbing with it: Shiodome's - its nose where it begins)
      if (!bad && sNose < 0 && S.length && tot <= RW85.look) { const z0 = S[S.length - 1], e0 = z0.d - P[z0.i].w / 2 - z0.wR / 2; if (e0 >= -0.6 && z0.s >= 30) { sNose = z0.s; iNose = z0.i; if (sSep < 0) { sSep = z0.s; iSep = z0.i; } if (!sd) sd = z0.lat >= 0 ? 1 : -1; st.ends = (st.ends || 0) + 1; } }
      if (bad || sNose < 0 || !sd) { skip(sNose < 0 ? 'no nose' : 'walk'); continue; }
      if (S.some(o => o.s >= 12 && Math.sign(o.lat) !== sd && o.d > P[o.i].w / 2)) { skip('crosses'); continue; }
      // (its way along the course: forward from a diverge, back from a merge)
      const dI = rw85Di(T, i0, iNose); if (kind === 'div' ? dI <= 0 : dI >= 0) { skip('backward'); continue; }
      // (a walk into a tunnel: the lane ended short of it, at least 80 m from the junction, its nose there - Shiodome's
      // entrance begins where the course comes up out of its underpass)
      { const t = S.findIndex(o => P[o.i].rwtu); if (t >= 0) { if (S[t].s < 80 || t < 4) { skip('tunnel'); continue; } S.length = t - 2; const z1 = S[S.length - 1]; sNose = z1.s; iNose = z1.i; if (sSep < 0 || sSep > sNose) { sSep = sNose; iSep = iNose; } st.cut = (st.cut || 0) + 1; } }
      // (the lanes before and after: a lane the map already drops or adds there is the course's own)
      const lb = P[clamp(i0 - 15 * (kind === 'div' ? 1 : -1), 0, n - 1)].rwln | 0, la = P[clamp(i0 + 15 * (kind === 'div' ? 1 : -1), 0, n - 1)].rwln | 0, own = lb > la && la > 0;
      const V = spd(i0), Ln = rw85Lens(cc, V), sI = sd > 0 ? 0 : 1, J = { L, end, kind, i0, iSep, iNose, sSep, sNose, sd, sI, wR, wl, own, V, S, Ln };
      // (the lane's outer edge beyond the course's, point by point, from the slip road's diverge to its nose, and the
      // painted gore's: how far the slip road's inner edge is out from the course's)
      J.out = new Map(); J.gore = new Map(); for (const o of S) { const w2 = P[o.i].w / 2, eo = o.d + wR / 2 - w2, gi = o.d - wR / 2 - w2; if (!J.out.has(o.i) || eo > J.out.get(o.i)) J.out.set(o.i, eo); if (sSep >= 0 && o.s >= sSep) J.gore.set(o.i, Math.max(J.gore.get(o.i) || 0, gi)); }
      // (the slip road: drawn from its nose on, held level with the course to there and eased into its own heights after:
      // each of its ways as far as the walk to the nose took it)
      J.ch = ch; J.along = s2 => along(ch, s2);
      for (const c of ch) { if (c.t0 >= sNose) break; const u1 = Math.min(c.len, sNose - c.t0), last = c.t0 + c.len >= sNose, L2 = c.L, d2 = c.e ? -1 : 1;
        (L2.clip85 || (L2.clip85 = [])).push(c.e ? [c.len - u1, c.len + 1] : [-1, u1]);
        const hold = S.filter(o => o.c === c).map(o => [o.sl, rw85Yc(T, o.i, o.lat)]).sort((x, y) => x[0] - y[0]); if (hold.length < 2) continue;
        const yN = (d2 > 0 ? hold[hold.length - 1] : hold[0])[1], sN = c.e ? c.len - u1 : u1, far = clamp(sN + d2 * 50, 0, c.len), yF = rw85Yraw(L2, c.cum, far), Ez = !last ? 0.5 : yF == null ? 30 : clamp(Math.abs(yF - yN) / 0.05, 25, 160);
        (L2.hold85 || (L2.hold85 = [])).push({ dir: d2, sN, yN, Ez, pts: hold }); }
      st.cj.push(J); }
  }
  // (the lanes: each junction's speed-change lane and taper - none where the map's lanes already drop or add one - and its
  // slip road's lane to its nose; an entrance's acceleration lane and the next exit's deceleration lane on the same side
  // less than 200 m apart made one lane, the weaving section's)
  const at = (sI, i, v, wl, g) => { const j = loop ? ((i % n) + n) % n : i; if (j < 0 || j >= n) return; if (v > E[sI][j]) { E[sI][j] = v; WL[sI][j] = wl; } if (g != null && g > GO[sI][j]) GO[sI][j] = g; };
  for (const J of st.cj) { const { sI, wl, own, kind, i0, Ln } = J;
    for (const [i, v] of J.out) at(sI, i, Math.max(own ? 0 : wl, v), wl, J.gore.has(i) ? J.gore.get(i) : null);
    J.full = i0; if (!own) { const Lp = Math.round((kind === 'div' ? Ln.Ld : Ln.La) / STEP), Lt = Math.round(Ln.Lt / STEP), sg = kind === 'div' ? -1 : 1; J.full = i0 + sg * Lp;
      for (let k2 = 1; k2 <= Lp + Lt; k2++) at(sI, i0 + sg * k2, k2 <= Lp ? wl : wl * (1 - smooth(0, 1, (k2 - Lp) / Lt)), wl, null); } }
  for (const a of st.cj) { if (a.kind !== 'mrg' || a.own) continue; let best = null;
    for (const b of st.cj) { if (b.kind !== 'div' || b.own || b.sI !== a.sI) continue; const g = rw85Di(T, a.full, b.full); if (g > 0 && g < 100 + Math.round((a.Ln.Lt + b.Ln.Lt) / STEP) && (!best || g < best.g)) best = { b, g }; }
    if (best) { a.weave = best.b; best.b.weave = a; for (let k2 = 0; k2 <= best.g; k2++) at(a.sI, a.full + k2, Math.min(a.wl, best.b.wl), a.wl, null); } }
  // (the course where a lane runs beside it: its parapet, rail or barrier on that side moved out to the lane's edge, its
  // edge line opened - see rwPaint - every lap's points alike)
  const N = P.length, LP = colLP(T);
  for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const e = E[s][i]; if (e < 0.05) continue;
    for (let j = i; j < N; j += (LP > 0 ? LP : N)) { const p = P[j]; const x = p.x85 || (p.x85 = [0, 0]); x[s] = Math.max(x[s], e);
      const key = s ? 'rr' : 'rl', b = p.b85 || (p.b85 = [0, 0]); if (p.wall) { p.parOff = (p.parOff | 0) | (s ? 2 : 1); b[s] = 1; } if (p[key]) { p[key] = 0; b[s] = 1; }
      if (p.mb && p.mb[s] && p.mb[s].u < p.w / 2 + e + 1.0) { if (p.mb[s].k !== 'retain') b[s] = 1; p.mb[s] = null; } } }
  // (the lanes, read as lanes beside the track: a point at each of the course's points they run beside)
  T.hwL = [];
  for (let s = 0; s < 2; s++) { const sd = s ? -1 : 1; let run = null;
    const flush = () => { if (run && run.pts.length > 2) { T.hwL.push(run); st.lanes++; } run = null; };
    for (let i = 0; i < n; i++) { const e = E[s][i]; if (e < 0.3) { flush(); continue; } const p = P[i], w2 = p.w / 2, lc = sd * (w2 + e / 2);
      if (!run) run = { hw85: 1, sd, a: i, b: i, pts: [], gore: [] }; run.b = i;
      run.pts.push({ x: p.x + Math.cos(p.h) * lc, z: p.z - Math.sin(p.h) * lc, h: p.h, w: e, wl: sd > 0 ? e / 2 : e / 2 + 0.3, wr: sd > 0 ? e / 2 + 0.3 : e / 2, y: rw85Yc(T, i, lc), cs: -bankAt(T, i * STEP), sg: i * STEP, mi: i, lat: lc, surf: 'tarmac', e, go: GO[s][i] }); }
    flush(); }
  return st;
}
// (round 85: a slip road's height held level with the course to its nose, then eased into its own: see rw85Plan)
function rw85Hold(L, s, y) { for (const H of L.hold85) { const u = (s - H.sN) * H.dir; if (u <= 0) { const Q = H.pts; let k = 0; while (k < Q.length - 2 && Q[k + 1][0] < s) k++; const a = Q[k], b = Q[Math.min(Q.length - 1, k + 1)], t = b[0] === a[0] ? 0 : clamp((s - a[0]) / (b[0] - a[0]), 0, 1); return a[1] + (b[1] - a[1]) * t; }
    if (u < H.Ez) return H.yN + (y - H.yN) * smooth(0, 1, u / H.Ez); } return y; }
function rw85Clipped(L, s) { if (!L.clip85) return false; for (const r of L.clip85) if (s >= r[0] && s <= r[1]) return true; return false; }
// the interchanges drawn (from rwProps): each lane's pavement and paint, its deck's edge and parapet where the course is on
// a structure, its rail or skirt where it is not; each diverge's crash cushion at its nose; each slip road's closure
function rw85Draw(ctx, H) {
  const { T, G, gY } = ctx, J8 = T.j85; if (!J8 || !T.hwL) return null; const P = T.pts, n = rw85N(T), B = H.B, Rg = rwRules(rwCountryOf(T.real)), st = { lanes: T.hwL.length, m: 0, noses: 0, closed: 0, rails: 0 };
  const col = h => new THREE.Color(h), asph = col('#4b4d51'), wh = col('#e8e8e2'), conc = col('#a3a09a'), concD = col('#8d8a84'), under = col('#6d6b66'), steel = col('#b8bcc0'), yel = col('#f2c12e'), blk = col('#1d1d1d'), red = col('#c8202a'), wht = col('#f2f2ee');
  const SP = [], SC = [], SI = [], LPs = [], LC = [], LI = [];
  const W3 = (i, l, dy) => { const p = P[i]; return [p.x + Math.cos(p.h) * l, rw85Yc(T, i, l) + (dy || 0), p.z - Math.sin(p.h) * l]; };
  const quadS = (A, out, cl) => { const [Pp, Cc, Ii] = out, o = Pp.length / 3; for (const v of A) Pp.push(v[0], v[1], v[2]); for (let k = 0; k < 4; k++) Cc.push(cl.r, cl.g, cl.b); Ii.push(o, o + 2, o + 1, o, o + 3, o + 2); };
  const surf = [SP, SC, SI], paint = [LPs, LC, LI];
  // (a painted band from (i0, l0) to (i1, l1), w wide)
  const band = (i0, l0, i1, l1, w, cl) => { const a = W3(i0, l0, 0.012), b = W3(i1, l1, 0.012), dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * w / 2, nz = dx / L * w / 2; quadS([[a[0] - nx, a[1], a[2] - nz], [a[0] + nx, a[1], a[2] + nz], [b[0] + nx, b[1], b[2] + nz], [b[0] - nx, b[1], b[2] - nz]], paint, cl); };
  for (const J of T.hwL) { const sd = J.sd, s = sd > 0 ? 0 : 1, Q = J.pts;
    // the pavement: from just inside the course's edge out to the lane's
    for (let k = 0; k + 1 < Q.length; k++) { const i = Q[k].mi, j = Q[k + 1].mi; if (rw85Di(T, i, j) !== 1) continue; const wi = P[i].w / 2, wj = P[j].w / 2, ei = Q[k].e, ej = Q[k + 1].e, v = 0.93 + 0.1 * hash2(i, s, 85), c = asph.clone().multiplyScalar(v);
      quadS([W3(i, sd * (wi - 0.04), 0.004), W3(i, sd * (wi + ei), 0.004), W3(j, sd * (wj + ej), 0.004), W3(j, sd * (wj - 0.04), 0.004)], surf, c);
      // (its paint: the outer edge line; the line between it and the course, broken 6 m in 12 where it is a lane, solid
      // either side of a gore and the gore's stripes)
      const go0 = Q[k].go, go1 = Q[k + 1].go, iA = i * STEP;
      band(i, sd * (wi + ei - 0.35), j, sd * (wj + ej - 0.35), 0.15, wh);
      if (go0 >= 0 && go1 >= 0) { band(i, sd * (wi + 0.1), j, sd * (wj + 0.1), 0.2, wh); band(i, sd * (wi + go0 - 0.1), j, sd * (wj + go1 - 0.1), 0.2, wh);
        if ((iA % 4) < STEP && go0 > 0.8) { const span = go0, ahead = Math.max(1, Math.round(span / STEP)); band(i, sd * (wi + 0.15), clamp(i + ahead, 0, n - 1), sd * (wj + Math.min(go0, go1) - 0.15), 0.4, wh); } }
      else if (ei > 1.5 && (iA % 12) < 6) band(i, sd * (wi + 0.05), j, sd * (wj + 0.05), 0.3, wh); }
    // its edge: on a structure the deck carried out under it and a concrete parapet along it; on the ground a rail where
    // the course had one on that side, and the pavement's side down to the land
    for (let k = 0; k + 1 < Q.length; k++) { const i = Q[k].mi, j = Q[k + 1].mi; if (rw85Di(T, i, j) !== 1) continue; const p = P[i], q = P[j], ei = Q[k].e, ej = Q[k + 1].e, oi = sd * (p.w / 2 + ei), oj = sd * (q.w / 2 + ej);
      const deck = p.wall && q.wall, barr = p.b85 && p.b85[s] && q.b85 && q.b85[s], nO = [Math.cos(p.h) * sd, 0, -Math.sin(p.h) * sd];
      if (deck) { const d0 = 1.1, a0 = W3(i, oi, 0), b0 = W3(j, oj, 0), a1 = W3(i, oi + sd * 0.45, 0), b1 = W3(j, oj + sd * 0.45, 0);
        B.quad([a1[0], a1[1] - d0, a1[2]], [b1[0], b1[1] - d0, b1[2]], [b1[0], b1[1] + 0.85, b1[2]], [a1[0], a1[1] + 0.85, a1[2]], conc, nO); // (the deck's edge and the parapet's outer face)
        B.quad([a0[0], a0[1], a0[2]], [b0[0], b0[1], b0[2]], [b0[0], b0[1] + 0.85, b0[2]], [a0[0], a0[1] + 0.85, a0[2]], conc, [-nO[0], 0, -nO[2]]); // (its inner face)
        B.quad([a0[0], a0[1] + 0.85, a0[2]], [b0[0], b0[1] + 0.85, b0[2]], [b1[0], b1[1] + 0.85, b1[2]], [a1[0], a1[1] + 0.85, a1[2]], concD, [0, 1, 0]); // (its top)
        const ci = W3(i, sd * (p.w / 2 + 0.45), 0), cj = W3(j, sd * (q.w / 2 + 0.45), 0); B.quad([ci[0], ci[1] - d0, ci[2]], [cj[0], cj[1] - d0, cj[2]], [b1[0], b1[1] - d0, b1[2]], [a1[0], a1[1] - d0, a1[2]], under, [0, -1, 0]); } // (the deck's underside out to it)
      else { const a0 = W3(i, oi, 0), b0 = W3(j, oj, 0), ga = gY(a0[0], a0[2]), gb = gY(b0[0], b0[2]); if (a0[1] - ga > 0.08 || b0[1] - gb > 0.08) B.quad([a0[0], Math.min(a0[1], ga) - 0.3, a0[2]], [b0[0], Math.min(b0[1], gb) - 0.3, b0[2]], [b0[0], b0[1], b0[2]], [a0[0], a0[1], a0[2]], concD, nO); // (its side, down to the land)
        if (barr) { const r0 = W3(i, oi + sd * 0.6, 0), r1 = W3(j, oj + sd * 0.6, 0); B.quad([r0[0], r0[1] + 0.5, r0[2]], [r1[0], r1[1] + 0.5, r1[2]], [r1[0], r1[1] + 0.82, r1[2]], [r0[0], r0[1] + 0.82, r0[2]], steel, [-nO[0], 0, -nO[2]]); if (i % 2 === 0) B.box(r0[0], r0[1] - 0.6, r0[2], 0.12, 0.12, 1.42, p.h, steel, steel, r0[1] - 0.6); st.rails++; } } } }
  // each junction's nose and closure
  const solid = (x, z, r) => { const g = rw84Pt(T, x, z); if (!g) return; (T.colAt[g.i] || (T.colAt[g.i] = [])).push({ i: g.i, x, z, r, kind: 'post' }); };
  for (const J of J8.cj) { const sd = J.sd, iN = J.iNose, p = P[iN], w2 = p.w / 2, g = Math.max(0.6, (J.gore.get(iN) || RW85.nose)), h = p.h + (J.kind === 'div' ? 0 : Math.PI);
    // (a diverge's nose: a crash cushion facing the traffic, yellow and black)
    if (J.kind === 'div') { const c = W3(iN, sd * (w2 + g / 2), 0), fx = Math.sin(p.h), fz = Math.cos(p.h), wc = Math.min(1.0, g - 0.1);
      for (let k = 0; k < 4; k++) { const cx = c[0] - fx * (0.45 + k * 0.85), cz = c[2] - fz * (0.45 + k * 0.85); B.box(cx, c[1], cz, wc, 0.8, 1.0, p.h, k % 2 ? blk : yel, k % 2 ? blk : yel, c[1]); solid(cx, cz, wc / 2); }
      st.noses++; }
    // (the slip road closed just past its nose: barriers across it, red and white, a no-entry board over them)
    const [c2, sl2] = J.along(J.sNose + 2.5), [x, z, h0] = rw85At(c2.L, c2.cum, sl2), hR = h0 + (c2.e ? Math.PI : 0), y = rw84Ys(c2.L, c2.cum, sl2), yy = y != null ? y : gY(x, z), lx = Math.cos(hR), lz = -Math.sin(hR), wR2 = Math.max(3.2, c2.L.w || J.wR), m = Math.max(2, Math.round(wR2 / 1.25));
    for (let b = 0; b < m; b++) { const l = (b - (m - 1) / 2) * (wR2 - 0.3) / Math.max(1, m - 1), bx = x + lx * l, bz = z + lz * l; B.box(bx, yy, bz, 1.15, 0.5, 0.82, hR, b % 2 ? wht : red, b % 2 ? wht : red, yy - 0.1); solid(bx, bz, 0.6); }
    { const fx = Math.sin(hR), fz = Math.cos(hR), px = x + fx * 0.8, pz = z + fz * 0.8; B.box(px, yy, pz, 0.08, 0.08, 1.9, hR, steel, steel, yy - 0.1); B.box(px - fx * 0.05, yy + 1.9, pz - fz * 0.05, 0.6, 0.03, 0.6, hR, red, red, yy + 1.6); B.box(px - fx * 0.07, yy + 2.1, pz - fz * 0.07, 0.42, 0.01, 0.12, hR, wht, wht, yy + 2.04); }
    st.closed++; }
  const mk = (A, mat) => { if (!A[2].length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(A[0], 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(A[1], 3)); g.setIndex(A[2]); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.userData.rw = 'hw85'; G.add(m); st.m++; };
  mk(surf, new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  mk(paint, new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
  return st;
}
// (how far out an added lane takes the course's edge on side sd at point p: see rw85Plan)
function rw85X(p, sd) { return p && p.x85 ? p.x85[sd > 0 ? 0 : 1] : 0; }
// (round 85: Japan's urban expressways - the Shuto's, the Hanshin's, Nagoya's, Fukuoka's, Kitakyushu's, Hiroshima's,
// Kyoto's - are built narrower than its national expressways: 3.25 m lanes, shoulders of 0.75 m and 1 m (道路構造令,
// 第2種); a main line of theirs by its name, else by a limit of 60 km/h or less)
const RW85_URB = /首都高速|阪神高速|名古屋高速|名古屋都市高速|福岡高速|北九州高速|広島高速|京都高速|Shuto|Hanshin/;
function rw85Urban(t, ms) { return RW85_URB.test(String((t && (t.name || t.official_name || t.operator)) || '')) || (rwSpeedOf(ms != null ? ms : t && t.maxspeed) || 99) <= 60; }
// (the pack's own expressways made as wide as they are built - their widths were kept when it was made: see rwStageOf)
function rw85Widths(K) { const C = K, nt = C.nt || {}; if (rwCountryOf(C) !== 'JP') return 0; let n = 0;
  for (const L of C.net || []) { if (L.hw !== 'motorway' || L.foot || L._w85) continue; const o = nt[L.id] || nt[String(L.id)]; if (!o || !rw85Urban({ name: o.nm }, o.ms)) continue; L._w85 = L.w; L.w = clamp((L.ln || 2) * 3.25 + 1.7, 5.0, 24); n++; }
  return n; }
// ==== ROUND 85: THE NETWORK'S DECKS CLEAR OF THE COURSE ====
// The map's lines put many of a junction's decks closer to the course than their widths allow, and its layers do not
// say how high: a slip road climbing out beside the course drawn on top of it, the other carriageway crossing over it at
// a few degrees only three metres up. Each deck is checked against the course along its length:
// - one that crosses it - over it, under it, or lying on it at a shallow angle - is lifted (or dropped) clear, its top
//   RW85C.top over the course's (a girder of a metre and the 4.7 m Japan's and Germany's standards keep under it), the
//   change eased in and out at no more than RW85C.g and carried on into the decks it meets; none where it meets the
//   ground, the course, or a road on the ground;
// - one that runs beside it is trimmed back to the course's edge: the two stand side by side;
// - what cannot be cleared (too near where it leaves the course to climb clear in time) is not drawn there: the course's
//   surface is that part of it.
const RW85C = { top: 6.0, bot: 6.0, lvl: 1.0, g: 0.05, ang: 0.42, ds: 2, gap: 0.45 };
function rw85Clear(T) {
  const C = T.real; if (!C || !C.hw84 || T.c85) return T.c85;
  const P = T.pts, gY = (x, z) => groundY(T, x, z), st = T.c85 = { ways: 0, up: 0, down: 0, trim: 0, hide: 0, low: 0, fail: 0, maxUp: 0, maxDn: 0 }, ds = RW85C.ds;
  const key = (x, z) => Math.round(x * 10) + ',' + Math.round(z * 10);
  // (the decks near the course: those with any point within 50 m of it)
  const near = o => { for (let s = 0; s <= o.len; s += 15) { const [x, z] = rwAlong(o, Math.min(s, o.len)); const f = rw84Pt(T, x, z); if (f && f.d < 160) return true; } return false; };
  const list = ((C._ov && C._ov.list) || []).filter(o => o.kind === 'net' && o.L.y && o.len >= 6 && near(o)); if (!list.length) return st;
  const D = list.map(o => { const K = Math.max(2, Math.ceil(o.len / ds)), dd = o.len / K, S = [];
    for (let k = 0; k <= K; k++) { const s = k * dd, [x, z, h] = rwAlong(o, s); S.push({ s, x, z, h, b: rw84Ys(o.L, o.cum, s), g: rw85Land(T, x, z) }); }
    return { o, L: o.L, K, dd, S, U: new Float32Array(K + 1), Dn: new Float32Array(K + 1), uN: new Float32Array(K + 1), dN: new Float32Array(K + 1), bad: new Uint8Array(K + 1), tl: new Float32Array(K + 1), tr: new Float32Array(K + 1), hide: new Uint8Array(K + 1), nb: [[], []], fix: [false, false], eU: [0, 0], eD: [0, 0] }; });
  // (their ends: the decks each meets there, and whether it is held - on the ground, at the course, at a road on the ground)
  const byEnd = new Map(), held = new Set();
  for (const d of D) for (const e of [0, 1]) { const k = e ? d.L.x.length - 1 : 0, kk = key(d.L.x[k], d.L.z[k]); let A = byEnd.get(kk); if (!A) byEnd.set(kk, A = []); A.push([d, e]); }
  const inD = new Set(D.map(d => d.L));
  for (const L of C.net || []) { if (inD.has(L) || L.foot) continue; for (let k = 0; k < L.x.length; k++) held.add(key(L.x[k], L.z[k])); }
  for (const d of D) for (const e of [0, 1]) { const k = e ? d.L.x.length - 1 : 0, x = d.L.x[k], z = d.L.z[k], kk = key(x, z), q = d.S[e ? d.K : 0], f = rw84Pt(T, x, z);
    d.fix[e] = held.has(kk) || q.b - q.g < 0.6 || !!(f && f.d < f.p.w / 2 + 1.5); d.nb[e] = (byEnd.get(kk) || []).filter(([u]) => u !== d); }
  // (one pass: every deck's samples against the course at their heights now; the needs of those that conflict)
  const look = d => { const L = d.L, Lw = Math.max(3, L.w || 4), dw = Lw / 2 + 0.3, out = [];
    for (let k = 0; k <= d.K; k++) { const q = d.S[k]; if (L.clip85 && rw85Clipped(L, q.s)) continue; const f = rw84Pt(T, q.x, q.z); if (!f || f.d > 45) continue;
      const p = f.p, lat = rw85Lat(p, q.x, q.z), sd = lat >= 0 ? 1 : -1; let a = Math.abs(wrapAngle(q.h - p.h)); a = Math.min(a, Math.PI - a);
      const cw = p.w / 2 + rw85X(p, sd) + RW85C.gap, ov = cw - (Math.abs(lat) - dw / Math.max(0.3, Math.cos(a))); if (ov <= 0) continue;
      const yc = rw85Yc(T, f.i, clamp(lat, -p.w / 2, p.w / 2)), y = q.b + d.U[k] + d.Dn[k], dy = y - yc; if (dy >= RW85C.top || dy <= -RW85C.bot) continue;
      out.push({ k, i: f.i, p, lat, sd, a, ov, yc, dy, inside: Math.abs(lat) < p.w / 2 - 0.3 }); } // (inside: its line over the course's own lanes, not an added one's - where a slip road leaves it)
    // (in runs: a sample's neighbours within 3 m)
    const runs = []; for (const c of out) { const r = runs[runs.length - 1]; if (r && c.k - r[r.length - 1].k <= 2) r.push(c); else runs.push([c]); } return runs; };
  // (a profile of a change along a deck: at least each need (or at most, dropping), its ends as its neighbours have them,
  // none at a held end, no steeper than RW85C.g; the needs it cannot meet in time from a held end marked)
  const prof = (d, N, E, sgn) => { const K = d.K, g = RW85C.g * d.dd, A = new Float32Array(K + 1);
    for (let it = 0; it < 3; it++) { for (let k = 0; k <= K; k++) A[k] = d.bad[k] ? 0 : Math.max(0, sgn * N[k]); A[0] = Math.max(A[0], sgn * E[0]); A[K] = Math.max(A[K], sgn * E[1]);
      for (let k = 1; k <= K; k++) A[k] = Math.max(A[k], A[k - 1] - g); for (let k = K - 1; k >= 0; k--) A[k] = Math.max(A[k], A[k + 1] - g);
      let bad = 0; if (d.fix[0] && A[0] > 0.02) for (let k = 0; k <= K; k++) if (!d.bad[k] && sgn * N[k] > g * k - 0.02 && sgn * N[k] > 0) { d.bad[k] = 1; bad++; }
      if (d.fix[1] && A[K] > 0.02) for (let k = 0; k <= K; k++) if (!d.bad[k] && sgn * N[k] > g * (K - k) - 0.02 && sgn * N[k] > 0) { d.bad[k] = 1; bad++; }
      if (!bad) break; }
    if (d.fix[0]) A[0] = 0; if (d.fix[1]) A[K] = 0;
    // (smoothed: eased into and out of its slopes, never below a need it meets)
    for (let r = 0; r < 3; r++) { const B2 = A.slice(); for (let k = 1; k < K; k++) B2[k] = Math.max(d.bad[k] ? 0 : sgn * N[k], (A[k - 1] + 2 * A[k] + A[k + 1]) / 4); for (let k = 1; k < K; k++) A[k] = B2[k]; }
    for (let k = 0; k <= K; k++) A[k] *= sgn; return A; };
  for (let pass = 0; pass < 4; pass++) { let any = 0;
    for (const d of D) { const runs = look(d); if (!runs.length) continue;
      if (globalThis.DBG85 && pass === 0) (st.dbg || (st.dbg = [])).push({ id: d.L.id, fix: d.fix, len: Math.round(d.o.len), runs: runs.map(r => ({ s0: Math.round(d.S[r[0].k].s), s1: Math.round(d.S[r[r.length - 1].k].s), n: r.length, cross: r.some(c => c.inside || c.a > RW85C.ang) || r.some(c => c.sd !== r[0].sd), inside: r.filter(c => c.inside).length, amax: +(Math.max(...r.map(c => c.a)) * 57.3).toFixed(0), sdch: r.some(c => c.sd !== r[0].sd), dy0: +Math.min(...r.map(c => c.dy)).toFixed(1), dy1: +Math.max(...r.map(c => c.dy)).toFixed(1), ov: +Math.max(...r.map(c => c.ov)).toFixed(1), i0: r[0].i })) });
      for (const r of runs) { const cross = r.some(c => c.inside || c.a > RW85C.ang) || r.some(c => c.sd !== r[0].sd); if (!cross) continue;
        const my = r.reduce((a, c) => a + c.dy, 0) / r.length; let up = my > -RW85C.lvl;
        // (dropped under the course only where there is room under it)
        if (!up && r.some(c => d.S[c.k].b + d.U[c.k] + (c.yc - RW85C.bot - (d.S[c.k].b + d.U[c.k])) < d.S[c.k].g + 0.1)) up = true;
        for (const c of r) { const q = d.S[c.k]; if (up) { const v = c.yc + RW85C.top - q.b - d.Dn[c.k]; if (v > d.uN[c.k]) { d.uN[c.k] = v; any++; if (globalThis.DBG85 && v > 6) (d.why || (d.why = [])).push({ pass, k: c.k, by: 'course', ci: c.i, v: +v.toFixed(1), yc: +c.yc.toFixed(1), yb: +q.b.toFixed(1) }); } } else { const v = c.yc - RW85C.bot - q.b - d.U[c.k]; if (v < d.dN[c.k]) { d.dN[c.k] = v; any++; } } } } }
    // (decks over decks: one over another too closely, where they overlap, lifted clear of it - not where they meet at a
    // junction)
    any += rw85DeckNeeds(D, pass);
    // (the ends: as high as the highest change among the decks meeting there, as low as the lowest)
    for (const d of D) for (const e of [0, 1]) { if (d.fix[e]) continue; let u = 0, w = 0; for (const [m, e2] of d.nb[e]) { if (m.fix[e2]) { u = 0; w = 0; break; } u = Math.max(u, m.U[e2 ? m.K : 0]); w = Math.min(w, m.Dn[e2 ? m.K : 0]); } if (u > d.eU[e] + 0.02) { d.eU[e] = u; any++; } if (w < d.eD[e] - 0.02) { d.eD[e] = w; any++; } }
    for (const d of D) { d.U = prof(d, d.uN, d.eU, 1); d.Dn = prof(d, d.dN, d.eD, -1); }
    if (!any) break; }
  // (what is left: beside the course, trimmed back to its edge; on it and not cleared, not drawn)
  for (const d of D) { const runs = look(d), L = d.L, Lw = Math.max(3, L.w || 4);
    if (globalThis.DBGID85 === L.id) st.look = runs.map(r => r.map(c => ({ k: c.k, s: Math.round(d.S[c.k].s), i: c.i, lat: +c.lat.toFixed(1), ov: +c.ov.toFixed(1), dy: +c.dy.toFixed(1), a: +(c.a * 57.3).toFixed(0), inside: c.inside })));
    for (const r of runs) { const flip = r.some(c => c.sd !== r[0].sd), steep = r.some(c => c.a > RW85C.ang), nIn = r.filter(c => c.inside).length, cross = (nIn > 0 || steep || flip) && !(nIn < r.length / 2 && !flip && !steep && r.every(c => c.dy > -RW85C.lvl));
      // (what could not be cleared: mostly to one side of the course's line and not under it, trimmed back beside it as
      // a deck running alongside is; over it and a car's height clear, left - a street's bridge over a cutting, its ends
      // on the street; lower over it, or under it, not drawn there)
      for (const c of r) { const q = d.S[c.k], lx = Math.cos(q.h), lz = -Math.sin(q.h), left = (c.p.x - q.x) * lx + (c.p.z - q.z) * lz > 0, t = c.ov * Math.cos(c.a);
        if (cross && c.dy > 3.0) { st.low++; continue; }
        if (cross || Lw - t < 1.6) { d.hide[c.k] = 1; st.hide++; } else { if (left) d.tl[c.k] = Math.max(d.tl[c.k], t); else d.tr[c.k] = Math.max(d.tr[c.k], t); st.trim++; } } } }
  // (decks side by side at one level that the map's lines put over each other: the lesser one trimmed back to the other's edge)
  rw85DeckSides(D, st);
  // (where two decks part or join - a split in a junction, a slip road leaving a main line - the branch held level with
  // the main deck and trimmed back to its edge until they are clear of each other, then eased into its own heights: the
  // branch leaves from the main deck's side, as a lane does)
  rw85Splits(T, D, byEnd, st);
  // (written to the decks: their heights' change, their trims, and the stretches not drawn)
  for (const d of D) { const L = d.L, o = d.o; let mU = 0, mD = 0, ch = false; const a = new Float32Array(d.K + 1);
    for (let k = 0; k <= d.K; k++) { a[k] = d.U[k] + d.Dn[k]; mU = Math.max(mU, d.U[k]); mD = Math.min(mD, d.Dn[k]); if (Math.abs(a[k]) > 0.01) ch = true; }
    if (globalThis.DBG85 && d.why) (st.why || (st.why = {}))[L.id] = d.why.slice(0, 6).concat(d.why.length > 6 ? [{ more: d.why.length }] : []);
    if (ch) { L.adj85 = { dd: d.dd, a }; st.ways++; if (mU > 0.01) st.up++; if (mD < -0.01) st.down++; st.maxUp = Math.max(st.maxUp, +mU.toFixed(1)); st.maxDn = Math.min(st.maxDn, +mD.toFixed(1)); }
    if (d.tl.some(v => v > 0) || d.tr.some(v => v > 0)) o.tr85 = { dd: d.dd, l: d.tl, r: d.tr };
    let h0 = -1; for (let k = 0; k <= d.K + 1; k++) { const hd = k <= d.K && d.hide[k]; if (hd && h0 < 0) h0 = k; if (!hd && h0 >= 0) { (L.clip85 || (L.clip85 = [])).push([Math.max(-1, (h0 - 0.5) * d.dd), Math.min(o.len + 1, (k - 0.5) * d.dd), 1]); h0 = -1; } }
    st.fail += d.bad.reduce((x, v) => x + v, 0); }
  return st;
}
// (a deck's height change at s metres along it, and its trim on side sd - 1 its left, -1 its right: see rw85Clear)
function rw85Adj(L, s) { const A = L.adj85; if (!A) return 0; const f = clamp(s / A.dd, 0, A.a.length - 1.0001), k = Math.floor(f); return A.a[k] + (A.a[k + 1] - A.a[k]) * (f - k); }
function rw85Tr(o, s, sd) { const R = o.tr85; if (!R) return 0; const A = sd > 0 ? R.l : R.r, f = clamp(s / R.dd, 0, A.length - 1.0001), k = Math.floor(f); return Math.max(A[k], A[k + 1]); }

// (a road's rank in a junction: which of two decks parting is the main one)
function rw85Rank(L) { return ({ motorway: 6, trunk: 5, primary: 4, motorway_link: 3, trunk_link: 2, secondary: 2 })[L.hw] || 1; }
function rw85Splits(T, D, byEnd, st) {
  const g = 0.05; st.splits = 0; const key = (x, z) => Math.round(x * 10) + ',' + Math.round(z * 10);
  const yOf = (d, k) => d.S[k].b + d.U[k] + d.Dn[k];
  // (every deck's points by place: a branch leaves a main line at one of its points, an end of it or one along it)
  const VK = new Map(); for (const d of D) { const L = d.L; d.cumL = rw85Cum(L); for (let v = 0; v < L.x.length; v++) { const kk = key(L.x[v], L.z[v]); let A = VK.get(kk); if (!A) VK.set(kk, A = []); A.push([d, v]); } }
  const hd = (L, v, w) => Math.atan2(L.x[w] - L.x[v], L.z[w] - L.z[v]);
  for (const m of D) for (const em of [0, 1]) { const Lm = m.L, v0 = em ? Lm.x.length - 1 : 0, kk = key(Lm.x[v0], Lm.z[v0]), hm = hd(Lm, v0, em ? v0 - 1 : 1);
    let pick = null;
    for (const [M, vi] of VK.get(kk) || []) { if (M === m) continue; const LM = M.L, mid = vi > 0 && vi < LM.x.length - 1;
      for (const dir of [1, -1]) { const w = vi + dir; if (w < 0 || w >= LM.x.length) continue; const ang = Math.abs(wrapAngle(hd(LM, vi, w) - hm)); if (ang > 0.6) continue;
        // (which is the main one: the deck the branch leaves from along its length, else the higher road, the wider, the longer)
        const rM = rw85Rank(LM), rm = rw85Rank(Lm), main = mid ? true : rM !== rm ? rM > rm : (LM.w || 4) !== (Lm.w || 4) ? (LM.w || 4) > (Lm.w || 4) : M.o.len >= m.o.len;
        if (!main) continue; if (!pick || ang < pick.ang) pick = { M, vi, dir, ang }; } }
    const dbg = globalThis.DBG85 && (st.sdbg || (st.sdbg = [])), why = r => { if (dbg) dbg.push({ id: Lm.id, em, M: pick && pick.M.L.id, r }); };
    // (or one whose end lies on a main deck's line, at none of its points - the map joins them through another way)
    if (!pick) { const { near } = rw85DeckPrep(D), q0 = m.S[em ? m.K : 0]; let bd = 3;
      near(q0, 4, (M, j) => { if (M === m) return; const r = M.S[j], d0 = Math.hypot(r.x - q0.x, r.z - q0.z); if (d0 >= bd) return;
        for (const dir of [1, -1]) { const ang = Math.abs(wrapAngle(r.h + (dir > 0 ? 0 : Math.PI) - hm)); if (ang > 0.6) continue; const rM = rw85Rank(M.L), rm = rw85Rank(Lm); if (rM < rm) continue; bd = d0; pick = { M, t0: j, dir, ang }; } }); }
    if (!pick || (m.split && m.split[em])) { if (pick) why('done'); continue; }
    const { M, dir } = pick, LwM = Math.max(3, M.L.w || 4), Lwm = Math.max(3, Lm.w || 4), reach = LwM / 2 + Lwm / 2 + 0.6;
    const kOf = j => em ? m.K - j : j, t0 = pick.t0 != null ? pick.t0 : Math.round(M.cumL[pick.vi] / M.dd), kM = t => clamp(t0 + dir * t, 0, M.K);
    let tM = 0, nose = -1; const Z = [];
    for (let j = 0; j <= m.K && j * m.dd < 400; j++) { const k = kOf(j), q = m.S[k]; let best = -1, bd = 1e18;
      for (let t = Math.max(0, tM - 3); t <= tM + 12; t++) { const kk2 = t0 + dir * t; if (kk2 < 0 || kk2 > M.K) break; const r = M.S[kk2], d2 = (r.x - q.x) ** 2 + (r.z - q.z) ** 2; if (d2 < bd) { bd = d2; best = t; } }
      if (best < 0) break; tM = best; const r = M.S[kM(best)], lat = (q.x - r.x) * Math.cos(r.h) - (q.z - r.z) * Math.sin(r.h), endM = t0 + dir * (best + 1) < 0 || t0 + dir * (best + 1) > M.K;
      if (Math.abs(lat) >= reach || endM) { nose = j; break; } Z.push({ k, kM: kM(best), lat, r }); } // (the main deck ending first: the branch's nose there)
    if (nose < 0 || Z.length < 2) { why('nose ' + nose + ' Z ' + Z.length); continue; }
    // (the two at one level where they meet, and the branch held no more than 8 m off its own heights: else not one junction)
    if (Math.abs(yOf(M, kM(0)) - yOf(m, kOf(0))) > 1.5 || Z.some(z => Math.abs(yOf(M, z.kM) - yOf(m, z.k)) > 8)) { why('level ' + yOf(M, kM(0)).toFixed(1) + ' ' + yOf(m, kOf(0)).toFixed(1) + ' max ' + Math.max(...Z.map(z => Math.abs(yOf(M, z.kM) - yOf(m, z.k)))).toFixed(1)); continue; }
    why('ok ' + Z.length + ' nose ' + nose);
    (m.split || (m.split = [0, 0]))[em] = 1; st.splits++;
    // (held level with the main deck to the nose, eased into its own heights after it)
    const yN = yOf(M, Z[Z.length - 1].kM), kN = kOf(nose), dN = yN - yOf(m, kN), E = clamp(Math.abs(dN) / g, 20, 160);
    for (const z of Z) { const v = yOf(M, z.kM) - m.S[z.k].b; m.U[z.k] = Math.max(0, v); m.Dn[z.k] = Math.min(0, v); }
    for (let j = nose; j <= m.K; j++) { const u = (j - nose) * m.dd; if (u >= E) break; const k = kOf(j), w = 1 - smooth(0, 1, u / E); if (dN > 0) m.U[k] += dN * w; else m.Dn[k] += dN * w; }
    // (its side toward the main deck trimmed back to the main deck's edge; where nothing is left of it, not drawn)
    for (const z of Z) { const q = m.S[z.k], lx = Math.cos(q.h), lz = -Math.sin(q.h), left = (z.r.x - q.x) * lx + (z.r.z - q.z) * lz > 0, t = LwM / 2 + 0.3 + Lwm / 2 + 0.3 - Math.abs(z.lat);
      if (t <= 0) continue; if (Lwm - t < 1.6) { m.hide[z.k] = 1; continue; } if (left) m.tl[z.k] = Math.max(m.tl[z.k], t); else m.tr[z.k] = Math.max(m.tr[z.k], t); } }
}

// (round 85: decks against decks - see rw85Clear. Pairs that meet - share a point, or one's end on the other's line -
// are a junction's, left to rw85Splits)
function rw85DeckPrep(D) { if (D._g) return D._g; const key = (x, z) => Math.round(x * 10) + ',' + Math.round(z * 10), G = new Map(), C8 = 8, ck = (x, z) => Math.floor(x / C8) * 65536 + Math.floor(z / C8);
  D.forEach((d, di) => { d.di = di; d.keys = new Set(); for (let v = 0; v < d.L.x.length; v++) d.keys.add(key(d.L.x[v], d.L.z[v])); d.Lw = Math.max(3, d.L.w || 4); for (let k = 0; k <= d.K; k++) { const q = d.S[k], c = ck(q.x, q.z); let A = G.get(c); if (!A) G.set(c, A = []); A.push([d, k]); } });
  const meet = new Map(), met = (a, b) => { const kk = a.di < b.di ? a.di + ':' + b.di : b.di + ':' + a.di; if (meet.has(kk)) return meet.get(kk); let r = false; for (const k of a.keys) if (b.keys.has(k)) { r = true; break; }
    if (!r) for (const [u, w] of [[a, b], [b, a]]) for (const e of [0, 1]) { const q = u.S[e ? u.K : 0]; for (let k = 0; k <= w.K && !r; k++) { const t = w.S[k]; if (Math.hypot(t.x - q.x, t.z - q.z) < 3) r = true; } }
    meet.set(kk, r); return r; };
  const near = (q, R, fn) => { const a0 = Math.floor((q.x - R) / C8), a1 = Math.floor((q.x + R) / C8), b0 = Math.floor((q.z - R) / C8), b1 = Math.floor((q.z + R) / C8); for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const A = G.get(a * 65536 + b); if (A) for (const e of A) fn(e[0], e[1]); } };
  return D._g = { near, met }; }
function rw85DeckNeeds(D, pass) { const { near, met } = rw85DeckPrep(D); let any = 0;
  for (const d of D) { const ly = d.L.ly | 0;
    for (let k = 0; k <= d.K; k++) { const q = d.S[k]; if (d.L.clip85 && rw85Clipped(d.L, q.s)) continue; const y = q.b + d.U[k] + d.Dn[k];
      near(q, d.Lw / 2 + 8, (e, j) => { if (e === d) return; const r = e.S[j]; if (e.L.clip85 && rw85Clipped(e.L, r.s)) return; if (Math.hypot(r.x - q.x, r.z - q.z) > (d.Lw + e.Lw) / 2 - 0.5) return;
        const ye = r.b + e.U[j] + e.Dn[j]; if (y - ye >= RW85C.top || y - ye < 1.5 || (d.L.ly | 0) <= (e.L.ly | 0) || met(d, e)) return; /* (stacked: the one over the other by height and by the map's layer lifted clear, no more than 8 m in all) */ const v = Math.min(8, ye + RW85C.top - q.b - d.Dn[k]); if (v > d.uN[k] + 0.02) { d.uN[k] = v; any++; if (globalThis.DBG85 && v > 6) (d.why || (d.why = [])).push({ pass, k, by: e.L.id, ly: e.L.ly, v: +v.toFixed(1), ye: +ye.toFixed(1), yb: +q.b.toFixed(1) }); } }); } }
  return any; }
function rw85DeckSides(D, st) { const { near, met } = rw85DeckPrep(D); st.sides = 0;
  for (const d of D) { const ly = d.L.ly | 0, rk = rw85Rank(d.L);
    for (let k = 0; k <= d.K; k++) { const q = d.S[k], y = q.b + d.U[k] + d.Dn[k], lx = Math.cos(q.h), lz = -Math.sin(q.h);
      near(q, d.Lw / 2 + 8, (e, j) => { if (e === d) return; const re = rw85Rank(e.L); if (re < rk || (re === rk && (e.Lw < d.Lw || (e.Lw === d.Lw && e.di > d.di)))) return; // (the lesser of the two trimmed)
        const r = e.S[j], ye = r.b + e.U[j] + e.Dn[j], dy = y - ye, hi = dy > 0 ? d : e, lo = dy > 0 ? e : d; if (Math.abs(dy) >= RW85C.top || (Math.abs(dy) >= 1.5 && (hi.L.ly | 0) > (lo.L.ly | 0)) || met(d, e)) return; /* (side by side: level, or at one layer, or the map's layers the other way round from their heights) */ let a = Math.abs(wrapAngle(q.h - r.h)); a = Math.min(a, Math.PI - a); if (a > 0.45) return;
        const lat = (q.x - r.x) * Math.cos(r.h) - (q.z - r.z) * Math.sin(r.h), t = e.Lw / 2 + 0.3 + d.Lw / 2 + 0.3 - Math.abs(lat); if (t <= 0) return;
        if (d.Lw - t < 1.6) { d.hide[k] = 1; return; } const left = (r.x - q.x) * lx + (r.z - q.z) * lz > 0; if (left) d.tl[k] = Math.max(d.tl[k], t); else d.tr[k] = Math.max(d.tr[k], t); st.sides++; }); } } }

// (round 85: the land's own height at (x, z) - not a road's surface over it; none where the land is cut away for a road)
function rw85Land(T, x, z) { const g = groundAt(T, x, z); return g !== null ? g : -1e9; }
