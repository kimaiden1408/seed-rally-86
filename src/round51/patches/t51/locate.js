// ---- track queries ----
// (round 51) A place is found on the road by the stretch between two of its points it lies beside, the road's frame
// turned smoothly along that stretch from the first point's heading to the second's (rwSegAt): a place beside the road
// is found at the same spot along it from either of the two stretches that meet at a point, and moves along it smoothly
// as it moves. Before, each stretch was taken as straight with its own frame: a place 7 m off the line of a tight bend
// jumped a metre along the road as the car passed each point, and the road's height, crossfall and bumps under the
// wheels jumped with it (9 cm at Inje on its 10 % grades, 17 cm in Turini's hairpins). On a circuit's lap (rwLoopM:
// its canonical points, the last one its first) a place past the last point is on the first stretch: the lap is one
// road round, with one surface.
const RW_LOOPD = 20; // (m: on a lap, the road's unevenness carried over its last metres onto its first, so it closes on itself)
// (the points an object's neighbours are counted round: a rallycross lap's, a real circuit's lap's - see locate)
function colLP(T) { return T.loop ? T.pts.length - 1 : (T.rwLoopM || 0); }
// where (x, z) lies on the stretch from A to B (each with its heading h): t along it, solved so that the place lies on
// the line out from the stretch's own point there along the normal turned from A's to B's; the point there (px, pz),
// clamped to the stretch's ends, and the square of the distance to it (d). Beyond either end, t < 0 or t > 1
const _segO = { t: 0, px: 0, pz: 0, d: 0 }, _segO2 = { t: 0, px: 0, pz: 0, d: 0 };
function rwSegAt(A, B, x, z, o) {
  const ex = B.x - A.x, ez = B.z - A.z, dx = x - A.x, dz = z - A.z, ha = A.h, hb = ha + wrapAngle(B.h - ha);
  const nax = Math.cos(ha), naz = -Math.sin(ha), dnx = Math.cos(hb) - nax, dnz = -Math.sin(hb) - naz;
  const L2 = ex * ex + ez * ez || 1e-12, tl = (dx * ex + dz * ez) / L2; // (the straight stretch's own foot)
  // (D - tE) x (nA + t dN) = 0: qa t^2 + qb t + qc = 0 (x: the cross product in the plane)
  const qa = -(ex * dnz - ez * dnx), qb = (dx * dnz - dz * dnx) - (ex * naz - ez * nax), qc = dx * naz - dz * nax;
  let t;
  if (Math.abs(qa) < 1e-9 * Math.abs(qb)) t = Math.abs(qb) > 1e-12 ? -qc / qb : tl;
  else { const D = qb * qb - 4 * qa * qc; if (D < 0) t = tl; else { const sq = Math.sqrt(D), q = -0.5 * (qb + (qb >= 0 ? sq : -sq)), t1 = q / qa, t2 = Math.abs(q) > 1e-12 ? qc / q : t1; t = Math.abs(t1 - tl) <= Math.abs(t2 - tl) ? t1 : t2; } }
  if (!(t === t)) t = tl;
  o.t = t; const tc = t < 0 ? 0 : t > 1 ? 1 : t; o.px = A.x + ex * tc; o.pz = A.z + ez * tc; o.d = (x - o.px) * (x - o.px) + (z - o.pz) * (z - o.pz); return o;
}
function locate(T, x, z, hint) {
  const P = T.pts, N = P.length, LP = T.loop ? N - 1 : 0; // (LP: a lap's points, on a loop raced round and round: its last point is its first)
  let best = clamp(hint | 0, 0, N - 1), bd = Infinity;
  if (LP) { const h = best % LP; for (let j = -30; j <= 30; j++) { const i = ((h + j) % LP + LP) % LP, dx = P[i].x - x, dz = P[i].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = i; } } }
  else { const lo = Math.max(0, best - 30), hi = Math.min(N - 1, best + 30);
    for (let i = lo; i <= hi; i++) { const dx = P[i].x - x, dz = P[i].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = i; } } }
  // (on a rallycross circuit's joker lane, out round a corner: placed by the track's point level with it there, whatever
  // other part of the lap may lie nearer)
  let onJk = false;
  if (LP && laneHas(T) && bd > (P[best].w / 2 + 1) * (P[best].w / 2 + 1)) { const j = jkAt(T, x, z, 4); if (j) { onJk = true; best = j.mi % LP; } }
  // off the road: a nearby part of the stage (the other arm of a hairpin, the next switchback) may be nearer
  if (T.grid && !onJk && bd > (P[best].w / 2 + 1) * (P[best].w / 2 + 1)) {
    const h0 = hint | 0, gap = i => { const a = Math.abs(i - h0); return LP ? Math.min(a % LP, LP - a % LP) : a; };
    T.grid.query(x, z, Math.min(40, Math.sqrt(bd)), o => { const oi = T.ali && !T.rwDrawing && o.i != null ? rwRunNear(T, o.i, h0) : o.i; if (o.r || gap(oi) > 120 || P[oi].wall) return; /* walled stretches are entered only along the road */ const dx = o.x - x, dz = o.z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = LP ? oi % LP : oi; } });
  }
  // (the stretch it lies beside, of the two that meet at the nearest point; one it lies past the end of only where
  // it lies beside neither - then nearest its end, as before)
  let res = null;
  for (const s0 of [best - 1, best]) {
    const s = LP ? (s0 + LP) % LP : s0;
    if (s < 0 || s + 1 >= N) continue; const o = rwSegAt(P[s], P[s + 1], x, z, _segO), key = (o.t < -1e-7 || o.t > 1 + 1e-7 ? 1e12 : 0) + o.d;
    if (!res || key < res.key) res = { s, t: o.t < 0 ? 0 : o.t > 1 ? 1 : o.t, px: o.px, pz: o.pz, d: o.d, key };
  }
  const ri = res.t < 0.5 ? res.s : res.s + 1; // (round 46: on a real course's later laps and its way back, the road is the canonical points': see rwRun)
  if (T.ali && res.s >= T.cN) { const c = T.ali[res.s]; if (T.alf[res.s] < 0) { res.s = Math.max(0, c - 1); res.t = 1 - res.t; } else res.s = Math.min(c, T.cN - 2); }
  const LM = T.rwLoopM; if (LM && res.s >= LM) res.s -= LM; // (a circuit's lap: past its last point, its first stretch)
  if (T.rwShare) rwShareLoc(T, res, x, z); // (round 50: on a road the course laid before, that road: see rw_share)
  const A = P[res.s], B = P[res.s + 1];
  const h = A.h + wrapAngle(B.h - A.h) * res.t; const lx = Math.cos(h), lz = -Math.sin(h);
  const lat = (x - res.px) * lx + (z - res.pz) * lz;
  const dist = (res.s + res.t) * STEP; const yH = roadYAt(T, dist); const dy = (roadYAt(T, dist + 0.25) - roadYAt(T, dist - 0.25)) * 2 * STEP;
  let i = T.cN ? Math.min(T.cN - 1, res.t < 0.5 ? res.s : res.s + 1) : res.t < 0.5 ? res.s : res.s + 1; if (LM && i >= LM) i -= LM;
  return { i, ri, s: res.s, t: res.t, h, lat, lx, lz, y: yH, w: A.w + (B.w - A.w) * res.t, grade: dy / STEP, dist, wall: !!(A.wall && B.wall), nb: !!(A.nb && B.nb), rail: lat >= 0 ? !!(A.rl && B.rl) : !!(A.rr && B.rr), surf: res.t < 0.5 ? A.surf : B.surf, fi: res.t < 0.5 ? A.fi : B.fi, L: LM ? LM * STEP : 0 };
}
