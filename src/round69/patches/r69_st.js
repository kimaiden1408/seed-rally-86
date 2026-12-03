// ==== ROUND 69: THE COURSES' HAIRPINS, THEIR ROADSIDE, AND WHAT STANDS BESIDE THE ROAD ====
// (round 69) A hairpin's line as a road is laid round it. rwCenter rounds each corner of the map's line on its own; round
// a hairpin the map's points are close together and unevenly spaced, and where a short run between two of them leaves
// little room, one piece of the bend comes out far tighter than the rest of it - tighter than half the road is wide, so
// that its inside edge folds back over itself (Stelvio's hairpins turn through 180 degrees in about 24 m of road, about
// 7.6 m of radius on the whole, with pieces of under 3.5 m in them). The bend is spread along the line until no piece of
// it is tighter than the road allows: the inside edge at least RW69.IN from the middle of the bend. Each stretch of road
// keeps the turn it has (the excess of a piece goes to the pieces each side of it), and the line beyond it stays where it
// was (what the spreading moved the stretch's end by is taken back smoothly along the stretch); the course's start and
// finish stay on their marks. CL: rwCenter's line, changed in place; Ws: the road's width at each of its points.
const RW69 = { on: true, IN: 1.0, dirt: true }; // (for a test, false: on - the hairpins laid as round 68 did; dirt - a cut bend's dirt across the whole road)
function rw69Hairpin(CL, Ws, closed, anchors) {
  const n = CL.n, M = n - 1, ds = CL.ds, X = CL.x, Z = CL.z, H = CL.h, st = CL.hp69 = { regions: 0, segs: 0, move: 0, regs: [], left: 0 };
  if (!RW69.on || M < 8 || !(ds > 0)) return st;
  const at = m => closed ? ((m % M) + M) % M : m, pt = at; // (a piece's index, and a point's: a lap's last point is its first)
  // (the points that stay where they are - a lap's line, where it starts; a course's start and finish - and that no
  // stretch is laid afresh across; a lap anchored at its line is laid as a course with two ends that do not move)
  const anc = (anchors || []).filter(q => q >= 0 && q <= M).sort((p, q) => p - q), wrap = closed && !anc.includes(0) && !anc.includes(M);
  const lim = new Float64Array(M); for (let m = 0; m < M; m++) lim[m] = 1 / (Math.max(Ws[m] || 0, Ws[m + 1] || 0, 2.6) / 2 + RW69.IN);
  const step = (s, k) => { const h = s[2]; if (Math.abs(k) < 1e-9) { s[0] += Math.sin(h) * ds; s[1] += Math.cos(h) * ds; } else { s[0] += (Math.cos(h) - Math.cos(h + k * ds)) / k; s[1] += (Math.sin(h + k * ds) - Math.sin(h)) / k; } s[2] = h + k * ds; };
  // (three times at most: what is taken back along a stretch bends it a little itself, and the next time evens that out)
  for (let pass = 0; pass < 3; pass++) {
    const kap = new Float64Array(M), hit = new Uint8Array(M); for (let m = 0; m < M; m++) kap[m] = wrapAngle(H[m + 1] - H[m]) / ds;
    let any = 0;
    for (let it = 0; it < 800; it++) { let moved = 0;
      for (let m = 0; m < M; m++) { const e = Math.abs(kap[m]) - lim[m] * (pass ? 0.995 : 1); if (e <= 1e-7) continue;
        const ex = Math.sign(kap[m]) * e, okA = closed || m > 0, okB = closed || m < M - 1; if (!okA && !okB) continue;
        kap[m] -= ex; if (okA && okB) { kap[at(m - 1)] += ex / 2; kap[at(m + 1)] += ex / 2; } else kap[at(okA ? m - 1 : m + 1)] += ex;
        hit[m] = 1; if (okA) hit[at(m - 1)] = 1; if (okB) hit[at(m + 1)] = 1; moved++; }
      if (!moved) break; any += moved; }
    if (!any || (pass && any < 3)) break;
    if (wrap && hit.every(v => v)) break; // (a whole lap too tight for its road: nothing to anchor it to)
    // (the stretches of road changed, each with PAD pieces either side to take the end's shift back over)
    const PAD = 8, R = [], start = wrap ? hit.findIndex((v, k) => !v && hit[at(k + 1)]) + 1 : 0;
    for (let c = 0; c < M; c++) { const k = wrap ? at(start + c) : c; if (!hit[k]) continue; let L = 0; while (L < M - c && (wrap ? hit[at(k + L)] : k + L < M && hit[k + L])) L++; R.push([k, L]); c += L - 1; }
    let runs = []; for (const [k, L] of R) runs.push([k - PAD, k + L - 1 + PAD]);
    // (stretches that meet joined into one - but not across an anchor - and split at any anchor inside one)
    const merge = () => { if (!wrap) for (const r of runs) { r[0] = Math.max(0, r[0]); r[1] = Math.min(M - 1, r[1]); }
      runs.sort((p, q) => p[0] - q[0]); const o = []; for (const r of runs) { const last = o[o.length - 1]; if (last && (r[0] <= last[1] || (r[0] === last[1] + 1 && !anc.includes(r[0])))) last[1] = Math.max(last[1], r[1]); else o.push(r.slice()); }
      if (wrap && o.length > 1) { const f = o[0], l = o[o.length - 1]; if (l[1] + 1 >= f[0] + M) { f[0] = l[0] - M; o.pop(); } }
      if (!wrap) { const sp = []; for (const r of o) { let a0 = r[0]; for (const q of anc) if (q > a0 && q <= r[1]) { sp.push([a0, q - 1]); a0 = q; } sp.push([a0, r[1]]); } runs = sp; } else runs = o; };
    // (how far the stretch laid afresh ends from where the line goes on: taken back over at least 18 m for each metre of
    // it, so that taking it back bends the line by no more than a few hundredths of a radian - the stretch lengthened
    // each way until it is, up to an anchor)
    const gap = (a, b) => { const sn = [X[pt(a)], Z[pt(a)], H[pt(a)]]; for (let j = a; j <= b; j++) step(sn, kap[at(j)]); return Math.hypot(sn[0] - X[pt(b + 1)], sn[1] - Z[pt(b + 1)]); };
    const lo = a => { let v = wrap ? -1e9 : 0; for (const q of anc) if (q <= a) v = Math.max(v, q); return v; }, hi = b => { let v = wrap ? 1e9 : M - 1; for (const q of anc) if (q > b) v = Math.min(v, q - 1); return v; };
    merge();
    for (let g = 0; g < 6; g++) { let grew = false;
      for (const r of runs) { const L = r[1] - r[0] + 1, need = Math.ceil(gap(r[0], r[1]) * 18 / ds); if (L < need && L < M - 2) { const add = Math.ceil((need - L) / 2), a1 = Math.max(lo(r[0]), r[0] - add), b1 = Math.min(hi(r[1]), r[1] + add); if (a1 < r[0] || b1 > r[1]) { r[0] = a1; r[1] = b1; grew = true; } } }
      if (!grew) break; merge(); }
    for (const [a, b] of runs) { const L = b - a + 1; if (L >= M) continue;
      const openS = !closed && a === 0, openE = !closed && b === M - 1; if (openS && openE) continue;
      // (the stretch laid afresh from its first point with the curvature as spread, piece by piece, each an arc - the line
      // as it was wherever the curvature was not changed, the map's corners being rounded within a piece - then what that
      // leaves between its end and where the line goes on taken back along it, smoothly from nothing to all of it)
      const sn = [X[pt(a)], Z[pt(a)], H[pt(a)]], nx = new Float64Array(L), nz = new Float64Array(L);
      for (let j = 0; j < L; j++) { step(sn, kap[at(a + j)]); nx[j] = sn[0]; nz[j] = sn[1]; }
      const ex = nx[L - 1] - X[pt(a + L)], ez = nz[L - 1] - Z[pt(a + L)];
      if (openS) { X[0] -= ex; Z[0] -= ez; }
      for (let j = 0; j < L; j++) { const p = pt(a + j + 1), t = (j + 1) / L, w = openS ? 1 : openE ? 0 : (1 - Math.cos(Math.PI * t)) / 2, fx = nx[j] - ex * w, fz = nz[j] - ez * w;
        st.move = Math.max(st.move, Math.hypot(fx - X[p], fz - Z[p])); X[p] = fx; Z[p] = fz; }
      if (closed) { X[M] = X[0]; Z[M] = Z[0]; }
      // (its points' headings from where they now lie; their curvature, the pieces' each side of each point)
      for (let j = (openS ? -1 : 0); j < L - (openE ? 0 : 1); j++) { const p = pt(a + j + 1), p0 = closed ? pt(p - 1) : Math.max(0, p - 1), p1 = closed ? pt(p + 1) : Math.min(M, p + 1); if (p0 === p1) continue;
        H[p] = Math.atan2(X[p1] - X[p0], Z[p1] - Z[p0]); if (CL.k) CL.k[p] = (kap[at(Math.max(0, p - 1))] + kap[at(Math.min(p, M - 1))]) / 2; }
      if (closed) H[M] = H[0];
      st.regions++; st.segs += L; if (st.regs.length < 80) st.regs.push([a, b, +Math.hypot(ex, ez).toFixed(3), pass]); }
  }
  // (what is left over the limit, for the record)
  for (let m = 0; m < M; m++) { const k = Math.abs(wrapAngle(H[m + 1] - H[m]) / ds); if (k > lim[m] * 1.04) st.left++; }
  return st;
}
// (the laid line's point nearest the map's point v - among those laid from the map's line near v, as rwLayout finds the
// course's start and finish)
function rw69Near(CL, R, v) { let best = 0, bd = 1e18; for (let m = 0; m < CL.n; m++) { if (Math.abs(CL.v[m] - v) > 2) continue; const d = (CL.x[m] - R.x[v]) ** 2 + (CL.z[m] - R.z[v]) ** 2; if (d < bd) { bd = d; best = m; } } return best; }
// (round 69) Whether a point stands on the course's road (within its edges and m more): a sign, a tent or an arch's post
// set beside one part of a course must not stand on another part of it - a hairpin's other arm, a circuit's start lane
// beside its finish straight, a turning circle's ring. By the nearest of the course's points and its neighbours, across
// the road from each that is beside it (the course's own points: not a side road's).
function rw69OnRoad(T, x, z, m) {
  const P = T.pts; if (!P || !P.length) return false; const n = T.cN || P.length;
  // (the course's own points where they lie now - its grid has them where they were first laid, and some move after - in
  // a hash of their own, made once for the stage)
  let C = T._rw69h; if (!C || C.n !== n || C.x0 !== P[0].x) { C = T._rw69h = { n, x0: P[0].x, H: new SHash(8) }; for (let i = 0; i < n; i++) C.H.add(P[i].x, P[i].z, i); }
  let best = 1e9;
  // (each point's run on to the next: the nearest place on it, and the road's half width there)
  C.H.query(x, z, 18, i => { if (i + 1 >= n) return; const a = P[i], b = P[i + 1], ex = b.x - a.x, ez = b.z - a.z, L2 = ex * ex + ez * ez; if (L2 > 36) return;
    const t = L2 > 1e-9 ? clamp(((x - a.x) * ex + (z - a.z) * ez) / L2, 0, 1) : 0, d = Math.hypot(x - a.x - ex * t, z - a.z - ez * t) - (a.w + (b.w - a.w) * t) / 2; if (d < best) best = d; });
  return best < m;
}
// a sign's board, w wide, at x, z (ux, uz: across its face): its middle and its two ends
function rw69SignOnCourse(T, x, z, ux, uz, w) { const h = (w || 0.6) / 2; return rw69OnRoad(T, x, z, 0.25) || rw69OnRoad(T, x + ux * h, z + uz * h, 0.25) || rw69OnRoad(T, x - ux * h, z - uz * h, 0.25); }
// a time control's tent, L beyond the road's edge on side sd of point p: its side as asked if it is clear there, else
// further out, else across the road; false where none will do
function rw69TentSpot(T, p, side, L0) {
  const c = Math.cos(p.h), s = Math.sin(p.h);
  for (const sd of [side, -side]) for (const L of [L0, L0 + 4, L0 + 9]) { const qx = p.x + c * sd * (p.w / 2 + L), qz = p.z - s * sd * (p.w / 2 + L); let ok = true;
    for (const [x, z] of [[0, 0], [-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]]) if (rw69OnRoad(T, qx + c * x + s * z, qz - s * x + c * z, 0.5)) { ok = false; break; }
    if (ok) return { sd, L }; }
  return false;
}
// a start or finish arch over the road at p, its posts w apart: where a post would stand on another part of the course
// (a rallycross circuit's start lane beside its finish straight), that side of it reaches on over that part too - its
// middle moved across so that it spans both; null where 16 m more will not do (the arch then stands up to 12 m along the
// course from its line, where it can)
function rw69ArchFit(T, p, w) {
  const c = Math.cos(p.h), s = Math.sin(p.h), ext = [w / 2, w / 2];
  for (const k of [0, 1]) { const sd = k ? -1 : 1; let e = w / 2; while (e < w / 2 + 16 && rw69OnRoad(T, p.x - c * sd * e, p.z + s * sd * e, 0.4)) e += 0.5; if (e >= w / 2 + 16) return null; ext[k] = e; }
  if (ext[0] === w / 2 && ext[1] === w / 2) return { p, w };
  const off = (ext[0] - ext[1]) / 2; return { p: { x: p.x - c * off, y: p.y, z: p.z + s * off, h: p.h }, w: ext[0] + ext[1] };
}
// the joker lap's arch: at the joker's middle, or the nearest place along it where neither post stands on the course
// (Q: the joker's points, Lq of them, hw its half width)
function rw69JokerAt(T, Q, Lq, hw) {
  const ok = m => { const q = Q[m]; if (!q) return false; const wA = 2 * hw + 2.4; for (const sd of [1, -1]) if (rw69OnRoad(T, q.x - Math.cos(q.h) * sd * wA / 2, q.z + Math.sin(q.h) * sd * wA / 2, 0.4)) return false; return true; };
  const mid = Math.round(Lq / 2); for (let k = 0; k <= Math.round(Lq * 0.3); k++) { if (ok(mid + k)) return mid + k; if (k && ok(mid - k)) return mid - k; } return mid;
}
// (round 69) A lake's level, as the pack has it, held below the course where the course runs over it or beside it: on
// a bridge with room under its deck (2.5 m), else - under the road or within 5 m of it - just under the road (35 cm). A
// reservoir's level taken from its banks' heights can come out metres too high - the Dragon's last bridge, over the head
// of a lake below a dam, lay 5 m under its water - and the course's own heights there, the map's measured profile, are
// the better witness. The level is lowered over all of the lake, and the land under it with it (its cells' levels: see
// rwPrep, rwNat). C: the pack; CL, YL: the course's line and its heights (rwHeights). Returns how many were lowered.
function rw69WaterCap(C, CL, YL) {
  const rt = C._rt, W = C.wat; if (!rt || !W || !W.length || !rt.wl.size) return 0;
  const R = C.r, tagOf = m => ((C.ways[R.w[Math.min(R.w.length - 1, CL.v[m])]] || {}).t || {}), cap = new Map();
  const add = (pid, lim) => { if (pid < 100000) return; const n = pid - 100000, A = W[n]; if (!A || A.lv == null || A.wt === 'sea') return; if (!cap.has(n) || lim < cap.get(n)) cap.set(n, lim); };
  for (let m = 0; m < CL.n; m++) { const x = CL.x[m], z = CL.z[m], lx = Math.cos(CL.h[m]), lz = -Math.sin(CL.h[m]); add(rwPidAt(rt, x, z), YL[m] - (rwYes(tagOf(m).bridge) ? 2.5 : 0.35));
    if (!rwYes(tagOf(m).bridge)) for (const L of [-5, 5]) add(rwPidAt(rt, x + lx * L, z + lz * L), YL[m] - 0.35); } // (and beside it: a lake at its edge no higher than it)
  let k = 0;
  for (const [n, c] of cap) { const A = W[n]; if (!(c < A.lv - 0.05)) continue; if (A.lv0 == null) A.lv0 = A.lv; A.lv = c; k++;
    for (const [key, Pd] of rt.pid) { const L = rt.wl.get(key); if (!L) continue; for (let q = 0; q < Pd.length; q++) if (Pd[q] === 100000 + n && L[q] > c) L[q] = c; } }
  return k;
}
// (round 69) A rock laid beside a real course's road, its whole foot clear of it: a slab laid along the road but turned
// a little stands out across it further than its own half-width (its foot: a row of rounds along its length - see
// solidsOf), and up to half a metre of it could lie on the asphalt. Set out from the road until its foot is clear of the
// widest of the road's edges beside it, 15 cm more.
function rw69RockLat(pts, i, lat, o) {
  const p = pts[i], a = o.a || 0, b = o.b || a, c = Math.abs(Math.cos((o.th || 0) - p.h)), n = clamp(Math.ceil(2 * a / Math.max(1e-3, b)) - 1, 1, 5), e = n === 1 ? (a + b) / 2 : (a - b) * c + b;
  let hw = 0; for (let k = Math.max(0, i - 2); k <= Math.min(pts.length - 1, i + 2); k++) hw = Math.max(hw, pts[k].w / 2);
  const need = hw + 0.15 + e; return Math.abs(lat) < need ? (lat < 0 ? -need : need) * 1 : lat;
}
// (round 69) The dirt the cars ahead drag out of a cut bend, on a real course's sealed road: carried on along the line
// they take out of it (in its wheel tracks, a metre or so either side of it), not across the whole road; what the
// tractors, a gravel section or the tanks bring out is spread as before. lat: the place across the road, ln: the line's.
function rw69Dirt(drag, carry, farmMud, tank, lat, ln) { return Math.max(drag * 0.8 * (RW69.dirt ? smooth(2.2, 0.6, Math.abs(lat - ln)) : 1), carry * 0.85, farmMud * 0.55, tank * 0.6); }
