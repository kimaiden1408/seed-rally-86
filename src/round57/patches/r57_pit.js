// ==== ROUND 57: EVERY REAL PIT AND PIT ROAD, AS IT IS ====
// A circuit's pit lane is a road of its own beside the track: it leaves the track at the pit entry, runs behind the pit
// wall along the garages and comes back onto the track at the pit exit, level with the track along the pit straight
// (the two are built as one platform), and it is driven as any road is. The map draws it as raceway lines
// (raceway=pitlane, service=pit_lane, or named so: Pit Lane, Boxengasse, Voie des stands, 피트 레인 ...): those lines,
// joined end to end, are the pit lane's line here (rwPitChains). Across it, its surface runs from the pit wall (the
// course's barrier on that side, else the map's own wall, else short of the track's verge) to the garages (the pit
// building's outline facing it, set back where the map's outline leaves less than the 12 m the FIA's circuit rules ask
// between the pit wall and the garages: the outline is then the floor above, reaching out over the working area, as at
// the Nürburgring, whose lounges stand directly above the pit lane); where nothing bounds it, 8 m. Along the pit straight
// it is laid level with the track beside it; where it is out on its own (a long pit entry), eased into the land.
// Drivable as the rallycross lanes are (jkAt, laneAt, jkSurf): the wheels find its surface, the land is laid level to
// it, and on a bridge it stands on a deck of its own. The pit wall is solid from the pit lane's side too, and so are the
// garages (at their doors, not under the floor above).
// The pit building (rwPitBld): a row of garages on the ground floor facing the pit lane, each about 7 m wide (Spa's 36
// garages), half of them open; the floors above glazed toward the pit lane; flat roof with a parapet (a terrace's
// railing where the circuit has one on its roof); its other faces plain with windows. Its floors: the map's levels
// where it has them, else what is published (the pack's pl: floors above the garages), else one. A race control tower
// (pit 2): glazed all round at the top. A street circuit whose pits the map does not have (Monaco's are put up for each
// race, between the start straight and the pit lane, two storeys, half the usual width): the garage block by rule,
// filling the strip between the pit lane and the course's barrier behind it.
const RW_PIT_NM = /\bpit|boxen|\bstands\b|피트|ピット|pitstraat|corsia box/i;
// is a map way a pit lane (its tags)?
function rwIsPit(t) {
  if (!t) return false; if (/pit/i.test(String(t.raceway || '') + ' ' + String(t.service || ''))) return true;
  return (t.highway || '') === 'raceway' && RW_PIT_NM.test(String(t.name || '') + ' ' + String(t['name:en'] || ''));
}
// (round 57) a barrier the map draws as an area - a wall's footprint, as Inje's pit wall is - as its middle line: the ring
// split at its two points farthest apart, the two halves walked together
function rwBarLine(X, Z, t) {
  const m = X.length; if (m < 5 || Math.hypot(X[0] - X[m - 1], Z[0] - Z[m - 1]) > 0.05 || !(t.area === 'yes')) return [X, Z];
  const n = m - 1; let ia = 0, ib = 0, bd = -1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = (X[i] - X[j]) ** 2 + (Z[i] - Z[j]) ** 2; if (d > bd) { bd = d; ia = i; ib = j; } }
  const run = (a, b) => { const P = []; for (let k = a; ; k = (k + 1) % n) { P.push([X[k], Z[k]]); if (k === b) break; } return P; }, A = run(ia, ib), B = run(ib, ia).reverse();
  const cum = P => { const c = [0]; for (let k = 1; k < P.length; k++) c.push(c[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); return c; }, ca = cum(A), cb = cum(B);
  const at = (P, c, f) => { const s = f * c[c.length - 1]; let k = 0; while (k < c.length - 2 && c[k + 1] < s) k++; const u = clamp((s - c[k]) / Math.max(1e-9, c[k + 1] - c[k]), 0, 1); return [P[k][0] + (P[k + 1][0] - P[k][0]) * u, P[k][1] + (P[k + 1][1] - P[k][1]) * u]; };
  const N = Math.max(2, Math.ceil(Math.max(ca[ca.length - 1], cb[cb.length - 1]) / 3)), OX = [], OZ = [];
  for (let k = 0; k <= N; k++) { const a = at(A, ca, k / N), b = at(B, cb, k / N); OX.push((a[0] + b[0]) / 2); OZ.push((a[1] + b[1]) / 2); }
  return [OX, OZ];
}
// a building's part in the pits from its tags: 2 a race control or start and finish tower, 1 the pit garages, else 0
const RW_PIT_TWR = /race ?control|control ?tower|rennleitung|start- ?und ?ziel|zielhaus|direction de course|tour de contr|컨트롤 ?타워|관제탑|コントロールタワー/i;
function rwPitBldOf(t) {
  if (!t || t.building === 'grandstand') return 0; const s = [t.name, t.description, t['name:en'], t['name:ko'], t['name:ja']].filter(Boolean).join(' ');
  if (RW_PIT_TWR.test(s)) return 2; return /\bpit|boxen|피트|ピット/i.test(s) ? 1 : 0;
}
// (RW_PIT_W the width between the pit wall and the garages, FIA Appendix O; RW_PIT_HW0 half the width where nothing bounds
// it; RW_PIT_MINW the narrowest a lane is laid; a garage's storey and an upper floor (m); a garage's width; how far out a
// garage line or a pit wall is looked for)
const RW_PIT_W = 12, RW_PIT_HW0 = 4, RW_PIT_MINW = 4, RW_PIT_GS = 5, RW_PIT_FL = 3.8, RW_PIT_BAY = 7, RW_PIT_REACH = 24;
// The map's pit lane lines joined end to end (the next line starting where one ends, within 52 degrees of its heading),
// longest first: [{ x, z, br (each stretch on a bridge), ids, s (surface) }]
function rwPitChains(C) {
  const L = (C.net || []).filter(l => l.pit && !l.tu && l.x.length > 1); if (!L.length) return [];
  const key = (x, z) => Math.round(x * 2) + ',' + Math.round(z * 2), len = l => { let d = 0; for (let k = 1; k < l.x.length; k++) d += Math.hypot(l.x[k] - l.x[k - 1], l.z[k] - l.z[k - 1]); return d; };
  const byS = new Map(), byE = new Map(), push = (M, k, l) => { let a = M.get(k); if (!a) M.set(k, a = []); a.push(l); };
  for (const l of L) { push(byS, key(l.x[0], l.z[0]), l); push(byE, key(l.x[l.x.length - 1], l.z[l.z.length - 1]), l); }
  const head = (l, end) => { const n = l.x.length, a = end ? n - 2 : 0, b = end ? n - 1 : 1; return Math.atan2(l.x[b] - l.x[a], l.z[b] - l.z[a]); };
  const used = new Set(), out = [];
  for (const l0 of L.slice().sort((a, b) => len(b) - len(a))) { if (used.has(l0)) continue; used.add(l0); const ch = [l0];
    for (;;) { const t = ch[ch.length - 1], h = head(t, true); let best = null, bd = 0.9;
      for (const c of byS.get(key(t.x[t.x.length - 1], t.z[t.z.length - 1])) || []) { if (used.has(c)) continue; const d = Math.abs(wrapAngle(head(c, false) - h)); if (d < bd) { bd = d; best = c; } }
      if (!best) break; used.add(best); ch.push(best); }
    for (;;) { const t = ch[0], h = head(t, false); let best = null, bd = 0.9;
      for (const c of byE.get(key(t.x[0], t.z[0])) || []) { if (used.has(c)) continue; const d = Math.abs(wrapAngle(head(c, true) - h)); if (d < bd) { bd = d; best = c; } }
      if (!best) break; used.add(best); ch.unshift(best); }
    const X = [], Z = [], BR = [];
    ch.forEach((l, li) => { for (let k = li ? 1 : 0; k < l.x.length; k++) { X.push(l.x[k]); Z.push(l.z[k]); } for (let k = 1; k < l.x.length; k++) BR.push(l.br ? 1 : 0); });
    out.push({ x: X, z: Z, br: BR, ids: ch.map(l => l.id), s: ch[0].s || 'tarmac' }); }
  return out;
}
// (the course's points within r of (x, z): canonical ones only)
function rwPitNear(K, x, z, r, f) { const cN = K.cN; K.grid.query(x, z, r, o => { if (o.r || o.i == null || o.i < 0 || o.i >= cN) return; f(o.i); }); }
// The pit lanes, laid (from layStage, once the course's heights are set). K: { pack, pts, grid, cN, bank, nat, sc (a
// street circuit) }. Returns null where the course has none, else { lanes: the lanes as T.pitL keeps them (points as the
// rallycross lanes': x, z, h, w, y, sg, mi, lat, surf, ...; bl and bR the surface's reach left and right of the map's
// line), boxes (the pit wall from the pit lane's side, the garages at their doors, the columns under the floor above),
// bl: the pit buildings as drawn (each with its _pf: the faces toward the pit lane, how far the garages stand back, the
// floor's level), tmp: a street circuit's garages by rule }
function rwPits(K, out) {
  const C = K.pack, P = K.pts, cN = K.cN; for (const b of C.bld || []) delete b._pf; for (const l of C.net || []) delete l._laid; for (const p of P) if (p.parOff) p.parOff = 0;
  // (the course's own: a pit lane that meets the track at one of its ends, or meets a lane that does - not another circuit's nearby, a karting track's)
  const touch = (x, z, r) => { let hit = false; rwPitNear(K, x, z, r + 20, i => { if (!hit && Math.hypot(P[i].x - x, P[i].z - z) < P[i].w / 2 + r) hit = true; }); return hit; };
  const all = rwPitChains(C), chains = all.filter(c => { const n = c.x.length; return touch(c.x[0], c.z[0], 12) || touch(c.x[n - 1], c.z[n - 1], 12); });
  for (const c of all) if (!chains.includes(c)) { const n = c.x.length, ends = [[c.x[0], c.z[0]], [c.x[n - 1], c.z[n - 1]]]; if (chains.some(d => ends.some(([x, z]) => d.x.some((dx, k) => Math.hypot(dx - x, d.z[k] - z) < 6)))) chains.push(c); }
  if (!chains.length) return null; const laidIds = new Set(); for (const c of chains) for (const id of c.ids) laidIds.add(id); for (const l of C.net || []) if (l.pit && laidIds.has(l.id)) l._laid = 1;
  const bank = K.bank, side = (p, x, z) => (x - p.x) * Math.cos(p.h) - (z - p.z) * Math.sin(p.h);
  // (the map's free lines that bound a pit lane - walls, concrete barriers, rails, fences - and the pit buildings' outlines, in cells)
  let BS = null; const segAdd = (G, ax, az, bx, bz, o) => { const L = Math.hypot(bx - ax, bz - az), m = Math.max(1, Math.ceil(L / 12)); for (let k = 0; k <= m; k++) G.add(ax + (bx - ax) * k / m, az + (bz - az) * k / m, o); };
  const fillBS = () => { BS = new SHash(16); for (const b of rwBarFree(C)) { if (!/^(wall|jersey|rail|cable|tyres|retain|noise|fence)$/.test(b.k)) continue; for (let q = 0; q + 1 < b.x.length; q++) segAdd(BS, b.x[q], b.z[q], b.x[q + 1], b.z[q + 1], { ax: b.x[q], az: b.z[q], bx: b.x[q + 1], bz: b.z[q + 1], th: b.k === 'fence' ? 0.05 : b.k === 'tyres' ? 0.6 : 0.2, k: b.k, h: b.h, wt: b.wt }); } }; fillBS();
  let lanesOf = new SHash(16); const BG = new SHash(16), pitB = [], longF = b => { let Lf = 0; const m = b.x.length; for (let k = 0; k < m; k++) { const k2 = (k + 1) % m; Lf = Math.max(Lf, Math.hypot(b.x[k2] - b.x[k], b.z[k2] - b.z[k])); } return Lf; };
  for (const b of C.bld || []) { const m = b.x.length, g = b.pit === 1 || (b.pit === undefined && longF(b) >= 30); if (g) pitB.push(b); else if (b.pit === 2) pitB.push(b);
    for (let k = 0; k < m; k++) { const k2 = (k + 1) % m; segAdd(BG, b.x[k], b.z[k], b.x[k2], b.z[k2], { b, k, g, ax: b.x[k], az: b.z[k], bx: b.x[k2], bz: b.z[k2] }); } }
  // (where a ray from (x, z) along (dx, dz) first meets one of a cell list's segments, up to r: [t, o])
  const ray = (G, x, z, dx, dz, r) => { let best = null; const seen = new Set();
    for (let s = 0; s <= r; s += 8) G.query(x + dx * s, z + dz * s, 10, o => { if (seen.has(o)) return; seen.add(o); const ex = o.bx - o.ax, ez = o.bz - o.az, den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) return;
      const t = ((o.ax - x) * ez - (o.az - z) * ex) / den, u = ((o.ax - x) * dz - (o.az - z) * dx) / den; if (t > 0.3 && t < r && u >= 0 && u <= 1 && (!best || t < best[0])) best = [t, o]; });
    return best; };
  // (the nearest a line comes on one side - lx, lz that side's unit vector, fx, fz forward - within 1.1 m either way along:
  // a line's end or corner between two points of the lane is found, not only what a ray square across meets)
  const swath = (G, x, z, fx, fz, lx, lz, r) => { let best = null; const seen = new Set();
    for (let s = 0; s <= r; s += 8) G.query(x + lx * s, z + lz * s, 10, o => { if (seen.has(o)) return; seen.add(o);
      const a0 = (o.ax - x) * fx + (o.az - z) * fz, a1 = (o.bx - x) * fx + (o.bz - z) * fz, l0 = (o.ax - x) * lx + (o.az - z) * lz, l1 = (o.bx - x) * lx + (o.bz - z) * lz;
      let t0 = 0, t1 = 1; if (Math.abs(a1 - a0) > 1e-9) { const u0 = (-1.1 - a0) / (a1 - a0), u1 = (1.1 - a0) / (a1 - a0); t0 = Math.max(0, Math.min(u0, u1)); t1 = Math.min(1, Math.max(u0, u1)); } else if (Math.abs(a0) > 1.1) return; if (t0 > t1) return;
      const v0 = l0 + (l1 - l0) * t0, v1 = l0 + (l1 - l0) * t1; if (v0 < 0.3 && v1 < 0.3) return; if ((v0 < 0) !== (v1 < 0)) return; const v = Math.min(v0, v1); if (v > r) return; if (!best || v < best[0]) best = [v, o]; });
    return best; };
  let lanes = [], hits = new Map(), wallAt = new Map(), squeeze = []; const boxes = []; K._pitSq = squeeze; // (hits: building -> [[face, set-back, floor y]]; wallAt: course point*2+side -> its barrier bounds a pit lane)
  const layAll = () => { for (const ch of chains) {
    // (along the map's line every STEP)
    const Q = [], X = ch.x, Z = ch.z; let acc = 0, s0 = 0;
    for (let k = 0; k + 1 < X.length; k++) { const ex = X[k + 1] - X[k], ez = Z[k + 1] - Z[k], Lk = Math.hypot(ex, ez); if (Lk < 1e-6) continue; const h = Math.atan2(ex, ez);
      for (let d = acc; d < Lk; d += STEP) Q.push({ x: X[k] + ex * d / Lk, z: Z[k] + ez * d / Lk, h, br: ch.br[k], s: s0 + d }); acc = (acc - Lk) % STEP; if (acc < 0) acc += STEP; s0 += Lk; }
    Q.push({ x: X[X.length - 1], z: Z[Z.length - 1], h: Q.length ? Q[Q.length - 1].h : 0, br: ch.br[ch.br.length - 1], s: s0 }); if (Q.length < 4) continue;
    // (its corners rounded - the map's line is a few straight lengths, a pit lane is laid in curves: three passes of a
    // [1 2 1] mean, its ends where they are - and its heading along it)
    for (let it = 0; it < 3; it++) { const X0 = Q.map(q => q.x), Z0 = Q.map(q => q.z); for (let k = 1; k + 1 < Q.length; k++) { Q[k].x = (X0[k - 1] + 2 * X0[k] + X0[k + 1]) / 4; Q[k].z = (Z0[k - 1] + 2 * Z0[k] + Z0[k + 1]) / 4; } }
    for (let k = 1; k + 1 < Q.length; k++) Q[k].h = Math.atan2(Q[k + 1].x - Q[k - 1].x, Q[k + 1].z - Q[k - 1].z);
    const n = Q.length, bnd = [new Float64Array(n), new Float64Array(n)], why = [new Uint8Array(n), new Uint8Array(n)], bh = [new Array(n), new Array(n)], wk = [new Int32Array(n).fill(-1), new Int32Array(n).fill(-1)], fw = [new Array(n), new Array(n)];
    for (let k = 0; k < n; k++) { const q = Q[k], lx = Math.cos(q.h), lz = -Math.sin(q.h), fx = Math.sin(q.h), fz = Math.cos(q.h);
      // (the course beside it on each side: its nearest point that lies square to the lane's line, within 3 m along it)
      const cs = [null, null]; let mi = -1, md = 1e18;
      rwPitNear(K, q.x, q.z, 42, i => { const p = P[i], dx = p.x - q.x, dz = p.z - q.z, dd = dx * dx + dz * dz; if (dd < md) { md = dd; mi = i; }
        const al = dx * fx + dz * fz, ac = dx * lx + dz * lz; if (Math.abs(al) > 3) return; const sd = ac > 0 ? 0 : 1; if (!cs[sd] || Math.abs(ac) < cs[sd].d) cs[sd] = { i, d: Math.abs(ac) }; });
      if (mi < 0) rwPitNear(K, q.x, q.z, 160, i => { const p = P[i], dd = (p.x - q.x) ** 2 + (p.z - q.z) ** 2; if (dd < md) { md = dd; mi = i; } });
      { const cb = cs[0] && cs[1] ? (cs[0].d < cs[1].d ? cs[0] : cs[1]) : cs[0] || cs[1]; if (cb) { mi = cb.i; md = 1e18; for (let d = -12; d <= 12; d++) { const i = ((cb.i + d) % cN + cN) % cN, dd = (P[i].x - q.x) ** 2 + (P[i].z - q.z) ** 2; if (dd < md) { md = dd; mi = i; } } } } // (the stretch it runs along - the nearer side's, square beside it - before any other part of the lap that lies nearer round a bend; on it, its point nearest)
      q.mi = Math.max(0, mi); q.ce = mi >= 0 ? Math.sqrt(md) - P[mi].w / 2 : 1e9; if (q.ce < 1) { q.mg = 1; if (!q.mgB) { const p = P[mi]; q.mgB = [(p.x - q.x) * lx + (p.z - q.z) * lz > 0 ? 0 : 1, q.ce - rwVB() - 0.3]; } }
      let walled = 0; const farC = [1e9, 1e9], fbo = [null, null];
      for (let sd = 0; sd < 2; sd++) { const dxl = sd ? -lx : lx, dzl = sd ? -lz : lz; let b = 1e9, w = 0;
        const c = cs[sd]; if (c) { const p = P[c.i], ce = c.d - p.w / 2;
          // (the course's own wall on its edge - a bridge's parapet, a village's wall: the lane runs beside it, never onto the
          // track; but a bridge's parapet is left out where the map's pit lane runs on hard by it - within 2.5 m of the track's
          // edge, as by the Nordschleife's T13: the two bridges one deck there, the lane on beside the track)
          const bit = side(p, q.x, q.z) >= 0 ? 1 : 2; if (p.wall && p.tag === 'bridge' && ce < 2.5) p.parOff = (p.parOff | 0) | bit;
          if (p.wall && !(p.parOff & bit)) { b = ce - 0.5; w = 2; walled = 1; }
          else { const ms = side(p, q.x, q.z) >= 0 ? 0 : 1, m = p.mb && p.mb[ms], back = m ? c.d - (m.u + m.D.b) : -1e9, face = m ? (m.u - m.D.f) - c.d : 1e9;
            // (the track's barrier between it and the track - its pit wall - its side there; the lane moved off the map's line
            // where the map draws that line just over the wall, but not where it merges with the track: there the wall is
            // beyond it, its far side, the lane between it and the track)
            if (m && (back > 0 || (ce >= 1 && back > -2))) { b = back - 0.05; w = 2; wk[sd][k] = c.i * 2 + ms; }
            else if (ce < 1) { q.mg = 1; q.mgB = [sd, ce - rwVB() - 0.3]; if (m) farC[1 - sd] = Math.min(farC[1 - sd], face - 0.05); }
            else { b = ce - rwVB() - 0.3; w = 1; if (m) farC[1 - sd] = Math.min(farC[1 - sd], face - 0.05); } } }
        const fb = swath(BS, q.x, q.z, fx, fz, dxl, dzl, 14); if (fb && fb[0] - fb[1].th < b) { b = fb[0] - fb[1].th; w = 3; fbo[sd] = fb[1]; if (c) fw[sd][k] = fb[1]; } // (a wall on the track's side: the pit wall)
        if (b > RW_PIT_HW0 + 4) { b = 1e9; w = 0; } // (a wall or the track further off than that: the lane's side open, its surface ending at its own edge)
        const gb = ray(BG, q.x, q.z, dxl, dzl, RW_PIT_REACH); if (gb && gb[0] < b + 0.01) { const ox = gb[1].bz - gb[1].az, oz = -(gb[1].bx - gb[1].ax), Lo = Math.hypot(ox, oz) || 1; if (Math.abs((ox * dxl + oz * dzl) / Lo) > 0.6 && gb[1].g) { b = gb[0]; w = 4; bh[sd][k] = { b: gb[1].b, k: gb[1].k, t: gb[0] }; } else if (gb[0] < b && gb[0] < RW_PIT_HW0 + 4) { b = gb[0] - 0.3; w = 6; } } // (any other building: up to it only if it is near - the lane is not carried across open ground to it)
        bnd[sd][k] = b; why[sd][k] = w; }
      for (let sd = 0; sd < 2; sd++) if (farC[sd] < bnd[sd][k]) { bnd[sd][k] = farC[sd]; why[sd][k] = 2; }
      // (squeezed narrower than a car's lane and a little more between the track's own wall and one of the map's lines on
      // its own - the course drawn wider than the map's line allows, as on the bridge by the Nordschleife's T13: that line
      // goes where it squeezes the lane, and the lane takes the room)
      if (bnd[0][k] + bnd[1][k] < RW_PIT_MINW + 0.5) for (let sd = 0; sd < 2; sd++) if (why[sd][k] === 3 && why[1 - sd][k] === 2 && fbo[sd]) { squeeze.push([fbo[sd], q.x, q.z]); bnd[sd][k] = 1e9; why[sd][k] = 0; }
      if (walled) { q.mg = 0; q.mgB = null; }
      // (beside a lane laid already - a second lane of the same pits, a branch into it: up to that one's edge)
      for (let sd = 0; sd < 2; sd++) { const dxl = sd ? -Math.cos(q.h) : Math.cos(q.h), dzl = sd ? Math.sin(q.h) : -Math.sin(q.h);
        lanesOf.query(q.x, q.z, 14, o => { const ac = (o.x - q.x) * dxl + (o.z - q.z) * dzl, al = (o.x - q.x) * Math.sin(q.h) + (o.z - q.z) * Math.cos(q.h); if (ac <= 0.5 || Math.abs(al) > 3) return; const e = ac - o.w / 2; if (e > 0.6 && e < bnd[sd][k]) { bnd[sd][k] = e; why[sd][k] = 5; } }); }
    }
    // (it merges with the track only at its ends: a run of points on the track's edge in its middle - a lane laid hard by
    // the track, as T13's is - is the lane, bounded there by the track's edge, its level the edge's, smoothed as the rest)
    { let h0 = 0; while (h0 < n && Q[h0].mg) h0++; let h1 = n - 1; while (h1 >= 0 && Q[h1].mg) h1--;
      for (let k = h0; k <= h1; k++) if (Q[k].mg) { const da = Math.abs(wrapAngle(Q[k].h - P[Q[k].mi].h)); if (da > 0.5 && da < Math.PI - 0.5) continue; Q[k].mg = 0; /* (one that crosses the track stays on it there) */ const [sd, bb] = Q[k].mgB || [0, 0.5]; if (!(bnd[sd][k] < bb)) { bnd[sd][k] = bb; why[sd][k] = 1; } } }
    for (let k = 0; k < n; k++) for (let sd = 0; sd < 2; sd++) if (why[sd][k] === 2 && wk[sd][k] >= 0) wallAt.set(wk[sd][k], 1);
    // (nothing bounding a side: half the default width; the 12 m between the pit wall and the garages)
    // (a bound may lie behind the map's line - the line drawn over the track's edge or a wall: the lane moves off it; the
    // lane never narrower than RW_PIT_MINW, its open side widened for that, or both sides if neither is open)
    for (let k = 0; k < n; k++) { for (let sd = 0; sd < 2; sd++) { if (!(bnd[sd][k] <= RW_PIT_REACH) || !why[sd][k]) { bnd[sd][k] = RW_PIT_HW0; why[sd][k] = 0; } bnd[sd][k] = clamp(bnd[sd][k], -RW_PIT_REACH, RW_PIT_REACH); }
      const lack = RW_PIT_MINW - bnd[0][k] - bnd[1][k]; if (lack > 0) { if (!why[0][k] && why[1][k]) bnd[0][k] += lack; else if (!why[1][k] && why[0][k]) bnd[1][k] += lack; else { bnd[0][k] += lack / 2; bnd[1][k] += lack / 2; } } }
    for (let k = 0; k < n; k++) for (let sd = 0; sd < 2; sd++) if (why[sd][k] === 4) { const o = 1 - sd, need = RW_PIT_W - bnd[o][k], g = bh[sd][k]; if (why[o][k] >= 1 && why[o][k] <= 3 && bnd[sd][k] < need) { let L = hits.get(g.b); if (!L) hits.set(g.b, L = []); L.push([g.k, need - bnd[sd][k]]); } }
    // (the garages stand back as far as the middle one of their face's points needs - not the furthest: a building drawn
    // in many short faces would be broken up - no more than 8 m; the lane reaches their doors all along it)
    for (let k = 0; k < n; k++) for (let sd = 0; sd < 2; sd++) if (why[sd][k] === 4) { const g = bh[sd][k]; bnd[sd][k] = g.t + rwPitSb(hits.get(g.b), g.b); }
    // (smoothed along it: median of five, then a mean, and no faster than 1 in 2: a garage line starts square, as built)
    // (a solid side - a barrier or wall of the course's, a building - held 4 m either way along the lane as well: one that
    // begins between two of its points, its end, is not run into)
    for (let sd = 0; sd < 2; sd++) { const B0 = Float64Array.from(bnd[sd]), W0 = Uint8Array.from(why[sd]);
      for (let k = 0; k < n; k++) if (W0[k] === 2 || W0[k] === 4 || W0[k] === 6) for (let j = Math.max(0, k - 2); j <= Math.min(n - 1, k + 2); j++) if (j !== k && !Q[j].mg && B0[k] < bnd[sd][j]) { bnd[sd][j] = B0[k]; why[sd][j] = W0[k] === 4 ? 6 : W0[k]; } }
    const raw = [Float64Array.from(bnd[0]), Float64Array.from(bnd[1])];
    for (let sd = 0; sd < 2; sd++) { const B = bnd[sd], M = new Float64Array(n); for (let k = 0; k < n; k++) { const a = []; for (let j = Math.max(0, k - 2); j <= Math.min(n - 1, k + 2); j++) a.push(B[j]); a.sort((u, v) => u - v); M[k] = a[a.length >> 1]; }
      for (let it = 0; it < 2; it++) for (let k = 1; k + 1 < n; k++) B[k] = (M[k - 1] + M[k] * 2 + M[k + 1]) / 4; B[0] = M[0]; B[n - 1] = M[n - 1];
      for (let it = 0; it < 2; it++) { for (let k = 1; k < n; k++) B[k] = Math.min(B[k], B[k - 1] + STEP / 2); for (let k = n - 2; k >= 0; k--) B[k] = Math.min(B[k], B[k + 1] + STEP / 2); }
      for (let k = 0; k < n; k++) if (why[sd][k] >= 2) B[k] = Math.min(B[k], raw[sd][k]); } // (never past a solid bound: a barrier, a building, another lane)
    // (its middle and width; its level: the track's beside it, eased into the land where it is out on its own; smoothed,
    // and no steeper than 20 %: it climbs as the track beside it climbs, as Spa's support pit lane does by Raidillon)
    // (its middle: halfway between its sides, eased - no more than 0.25 m across in 2 m along, and rounded - so that it
    // runs in curves where a side steps out or in)
    const O = new Float64Array(n), Wd = new Float64Array(n); for (let k = 0; k < n; k++) O[k] = (bnd[0][k] - bnd[1][k]) / 2;
    for (let it = 0; it < 3; it++) { const O0 = Float64Array.from(O); for (let k = 1; k + 1 < n; k++) O[k] = (O0[k - 1] + 2 * O0[k] + O0[k + 1]) / 4; }
    // (never nearer a solid side than 1.6 m - room for a car's half and a little - easing toward it only once that side
    // lets it)
    const Olo = new Float64Array(n).fill(-1e9), Ohi = new Float64Array(n).fill(1e9);
    for (let k = 0; k < n; k++) { if (why[0][k] >= 2) Ohi[k] = bnd[0][k] - 1.6; if (why[1][k] >= 2) Olo[k] = 1.6 - bnd[1][k]; if (Olo[k] > Ohi[k]) Olo[k] = Ohi[k] = (Olo[k] + Ohi[k]) / 2; }
    for (let it = 0; it < 4; it++) { for (let k = 0; k < n; k++) O[k] = clamp(O[k], Olo[k], Ohi[k]);
      for (let k = 1; k < n; k++) O[k] = clamp(O[k], O[k - 1] - 0.25, O[k - 1] + 0.25); for (let k = n - 2; k >= 0; k--) O[k] = clamp(O[k], O[k + 1] - 0.25, O[k + 1] + 0.25); }
    for (let k = 0; k < n; k++) O[k] = clamp(O[k], Olo[k], Ohi[k]);
    // (each side as far as its own bound from that middle: a lane reaches its garages' doors and its pit wall both, its
    // middle where it is)
    const WL = new Float64Array(n), WR = new Float64Array(n); for (let k = 0; k < n; k++) { WL[k] = Math.max(1.25, bnd[0][k] - O[k]); WR[k] = Math.max(1.25, bnd[1][k] + O[k]); Wd[k] = WL[k] + WR[k]; }
    const pts = [], yv = new Float64Array(n);
    for (let k = 0; k < n; k++) { const q = Q[k], o = O[k], x = q.x + Math.cos(q.h) * o, z = q.z - Math.sin(q.h) * o, p = P[q.mi], lat = side(p, x, z);
      const yc = rwPitCourseY(P, cN, bank, q.mi, x, z), f = q.mg ? 0 : smooth(12, 45, q.ce); yv[k] = yc * (1 - f) + K.nat(x, z) * f;
      pts.push({ x, z, h: q.h, w: Wd[k], wl: WL[k], wr: WR[k], y: 0, sg: q.mi * STEP, mi: q.mi, lat, surf: ch.s === 'gravel' ? 'gravel' : 'tarmac', sh: 0.5, shS: 0.02, dd: 0, dw: 0.6, kc: 0.4, kf: 0.4, bh: 0, nb: q.br ? 1 : 0, i: -1, spur: true, pit: 1, bL: bnd[0][k], bR: bnd[1][k], wL: why[0][k], wR: why[1][k], mg: q.mg ? 1 : 0, ce: q.ce }); }
    // (smoothed: three passes of a window the same either side, narrowing to its ends - a bell rather than a box, with no
    // kinks of its own - where it merges with the track, the track's level as it is)
    { let Y = Float64Array.from(yv); for (let it = 0; it < 3; it++) { const Y2 = Float64Array.from(Y); for (let k = 0; k < n; k++) { if (pts[k].mg) continue; let sm = 0, c = 0; const m = Math.min(4, k, n - 1 - k); for (let j = k - m; j <= k + m; j++) { sm += Y[j]; c++; } Y2[k] = sm / c; } Y = Y2; }
      for (let k = 0; k < n; k++) pts[k].y = Y[k]; }
    for (let it = 0; it < 3; it++) { for (let k = 1; k < n; k++) { const g = 0.2 * Math.hypot(pts[k].x - pts[k - 1].x, pts[k].z - pts[k - 1].z); pts[k].y = clamp(pts[k].y, pts[k - 1].y - g, pts[k - 1].y + g); }
      for (let k = n - 2; k >= 0; k--) { const g = 0.2 * Math.hypot(pts[k].x - pts[k + 1].x, pts[k].z - pts[k + 1].z); pts[k].y = clamp(pts[k].y, pts[k + 1].y - g, pts[k + 1].y + g); } }
    // (where it runs into or out of a lane laid already - a branch of the pit lane, a link into it - that lane's level
    // there, eased into its own over the next 12 m: no step where they meet)
    { const own = pts.map(q => q.y), fix = new Array(n).fill(null);
      for (let k = 0; k < n; k++) { const q = pts[k]; if (q.mg) continue; for (const J0 of lanes) { const r = laneAt(J0, q.x, q.z, 0); if (r && r.ex < 0) { const A = J0.pts[r.a], C = J0.pts[r.a + 1]; fix[k] = A.y + (C.y - A.y) * r.t; break; } } }
      if (fix.some(v => v != null)) for (let k = 0; k < n; k++) { if (fix[k] != null) { pts[k].y = fix[k]; continue; } if (pts[k].mg) continue; let bd = 1e9, by = 0; for (let j = Math.max(0, k - 6); j <= Math.min(n - 1, k + 6); j++) if (fix[j] != null && Math.abs(j - k) < bd) { bd = Math.abs(j - k); by = fix[j]; }
        if (bd <= 6) { const f = smooth(0, 6, bd); pts[k].y = by * (1 - f) + own[k] * f; } }
    // (and no sharper over a crest or through a dip than 3.5 cm over two lengths of 2 m: about a 115 m radius - where the
    // track's level or another lane's holds it at its ends, eased between)
      const lim = 0.035; for (let it = 0; it < 60; it++) { let mv = 0; for (let k = 1; k + 1 < n; k++) { if (pts[k].mg || fix[k] != null) continue; const m = (pts[k - 1].y + pts[k + 1].y) / 2, d = pts[k].y - m; if (Math.abs(d) > lim / 2 + 1e-4) { pts[k].y = m + Math.sign(d) * lim / 2; mv++; } } if (!mv) break; } }
    for (let k = 1; k + 1 < n; k++) pts[k].h = Math.atan2(pts[k + 1].x - pts[k - 1].x, pts[k + 1].z - pts[k - 1].z);
    // (the map's own walls that bound it toward the track: the pit wall where the course's barrier is not it - Inje's)
    const fws = new Set(); for (let k = 0; k < n; k++) for (let sd = 0; sd < 2; sd++) if (why[sd][k] === 3 && fw[sd][k] && /^(wall|jersey)$/.test(fw[sd][k].k)) fws.add(fw[sd][k]);
    const J = { pts, pit: 1, ids: ch.ids, surf: pts[0].surf, w: Math.max(...pts.map(q => q.w)), fw: [...fws] };
    for (const q of pts) lanesOf.add(q.x, q.z, q);
    lanes.push(J);
  } };
  layAll(); if (!lanes.length) return null;
  // (the barriers and walls the lanes go through opened, and the lanes laid again without them: each side then bounded by
  // what stands there - before, a wall later opened for a lane could still have pushed its side or its middle about)
  rwPitGaps(K, lanes); fillBS(); lanes = []; hits = new Map(); wallAt = new Map(); squeeze = []; K._pitSq = squeeze; lanesOf = new SHash(16);
  layAll(); if (!lanes.length) return null;
  // (a junction's side road that runs onto a pit lane - a street the pit exit is laid over, as Monaco's after Sainte-Devote -
  // is the pit lane there: its stub and its bales taken away)
  if (out && out.spurs) for (let j = out.spurs.length - 1; j >= 0; j--) { const sp = out.spurs[j]; if (!sp.rw || !sp.pts.some(q => lanes.some(J => laneAt(J, q.x, q.z, 0.3)))) continue; const q = sp.pts[sp.blk];
    out.spurs.splice(j, 1); if (out.colliders) for (let c = out.colliders.length - 1; c >= 0; c--) { const o = out.colliders[c]; if (o.kind === 'bale' && o.spur && o.i === sp.a && q && Math.hypot(o.x - q.x, o.z - q.z) < q.w / 2 + 2) out.colliders.splice(c, 1); } }
  // (a side road's stub that lies alongside a pit lane, over part of it - the Grand Prix circuit's last corner beside its
  // pit lane, where a layout leaves that corner: the 24 Hours' - at the lane's level where they overlap, eased back to its
  // own beyond: no step between the two)
  if (out && out.spurs) for (const sp of out.spurs) for (const q of sp.pts) { let best = null; for (const J of lanes) { const r = laneAt(J, q.x, q.z, (q.w || 4) / 2); if (r && (!best || r.ex < best.ex)) best = r; }
    if (!best) continue; const A = best.ln.pts[best.a], Cq = best.ln.pts[best.a + 1], y = A.y + (Cq.y - A.y) * best.t, f = 1 - smooth(0, (q.w || 4) / 2 + 2, best.ex); q.y = q.y * (1 - f) + y * f; }
  // (the course's barriers and the map's other walls and fences open where a pit lane goes through their line)
  rwPitGaps(K, lanes);
  // the pit wall, solid from the pit lane's side: its back half, along each stretch of the course whose barrier bounds a lane
  for (const [key] of wallAt) { const i = key >> 1, s = key & 1, p = P[i], q = P[i + 1]; if (!q || i + 1 >= cN) continue; const m = p.mb && p.mb[s], m2 = q.mb && q.mb[s]; if (!m || !m2) continue;
    const sd = s ? -1 : 1, at = (pp, l) => [pp.x + Math.cos(pp.h) * sd * l, pp.z - Math.sin(pp.h) * sd * l], a0 = at(p, m.u), a1 = at(p, m.u + m.D.b), b1 = at(q, m2.u + m2.D.b), b0 = at(q, m2.u);
    boxes.push({ i, q: Float64Array.from([a0[0], a0[1], b0[0], b0[1], b1[0], b1[1], a1[0], a1[1]]), top: Math.max(p.y, q.y) + Math.max(m.D.H, 1) + 0.05, bot: -1e4, kind: 'wall', pitw: 1 }); }
  // the pit buildings: their faces toward a pit lane, how far the garages stand back from the map's outline, the floor
  const laneNear = (x, z, r) => { let best = null, bd = r * r; lanesOf.query(x, z, r, o => { const d = (o.x - x) ** 2 + (o.z - z) ** 2; if (d < bd) { bd = d; best = o; } }); return best; };
  const bl = [];
  for (const b of pitB) { const m = b.x.length, rs = rwRingSd(b.x, b.z), faces = new Map();
    for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, ax = b.x[k], az = b.z[k], ex = b.x[k2] - ax, ez = b.z[k2] - az, Le = Math.hypot(ex, ez); if (Le < 6) continue; const nx = rs * ez / Le, nz = -rs * ex / Le;
      let near = 0, tot = 0; for (let t = 0.1; t < 1; t += 0.2) { tot++; const o = laneNear(ax + ex * t + nx * 4, az + ez * t + nz * 4, 14); if (o && Math.abs(nx * Math.sin(o.h) + nz * Math.cos(o.h)) < 0.45) near++; } if (near / tot >= 0.6) faces.set(k, 0); }
    if (!faces.size) continue; const sb = rwPitSb(hits.get(b), b);
    // (unflagged buildings by a pit lane are its garages only where a long face of theirs runs along it)
    if (b.pit === undefined) { let Lf = 0; for (const k of faces.keys()) { const k2 = (k + 1) % m; Lf = Math.max(Lf, Math.hypot(b.x[k2] - b.x[k], b.z[k2] - b.z[k])); } if (Lf < 30) continue; }
    const ys = []; for (const k of faces.keys()) { const k2 = (k + 1) % m, o = laneNear((b.x[k] + b.x[k2]) / 2, (b.z[k] + b.z[k2]) / 2, 30); if (o) ys.push(o.y); } ys.sort((u, v) => u - v);
    b._pf = { faces: [...faces.keys()], sb, yF: ys.length ? ys[ys.length >> 1] : null, yv: b.x.map((x, k) => { const o = laneNear(x, b.z[k], 45); return o ? o.y : null; }) }; bl.push(b); }
  // a street circuit whose pits the map does not have: the garages by rule, between the pit lane and the course's barrier
  // behind it (Monaco: put up for each race, two storeys, half the usual width)
  const tmp = [];
  if (K.sc && !bl.length) for (const J of lanes) { const Q = J.pts, n = Q.length;
    for (let sd = 0; sd < 2; sd++) { let a = -1; const dep = new Float64Array(n), back = new Float64Array(n);
      for (let k = 0; k < n; k++) { const q = Q[k]; dep[k] = 0; if ((sd ? q.wR : q.wL) !== 0 || q.mg) continue; const lx = sd ? -Math.cos(q.h) : Math.cos(q.h), lz = sd ? Math.sin(q.h) : -Math.sin(q.h), e = q.w / 2; let best = null;
        rwPitNear(K, q.x, q.z, 30, i => { const p = P[i], ac = (p.x - q.x) * lx + (p.z - q.z) * lz, al = (p.x - q.x) * Math.sin(q.h) + (p.z - q.z) * Math.cos(q.h); if (ac <= 0 || Math.abs(al) > 3) return; if (!best || ac < best.d) best = { i, d: ac }; });
        if (!best) continue; const p = P[best.i], m = p.mb && p.mb[side(p, q.x, q.z) >= 0 ? 0 : 1], bk = m ? best.d - (m.u + m.D.b) - 0.3 : best.d - p.w / 2 - rwVB() - 0.5; if (bk - e >= 5) { dep[k] = bk - e; back[k] = bk; } }
      for (let k = 0; k <= n; k++) { const on = k < n && dep[k] > 0; if (on && a < 0) a = k; if (!on && a >= 0) { if (k - a >= 20) { const fr = [], bk = [], step = 5;
            for (let j = a + 1; j < k - 1; j += step) { const q = Q[j], lx = sd ? -Math.cos(q.h) : Math.cos(q.h), lz = sd ? Math.sin(q.h) : -Math.sin(q.h), e = q.w / 2 + 0.1; fr.push([q.x + lx * e, q.z + lz * e]); bk.push([q.x + lx * back[j], q.z + lz * back[j]]); }
            if (fr.length >= 3) { const ring = fr.concat(bk.reverse()), X = ring.map(v => rwR(v[0])), Z = ring.map(v => rwR(v[1])); let ax = 0, az = 0; for (let j = 0; j < X.length; j++) { ax += X[j]; az += Z[j]; }
              const faces = []; for (let j = 0; j + 1 < fr.length; j++) faces.push(j); const ys = Q.slice(a, k).map(q => q.y).sort((u, v) => u - v);
              const tb = { x: X, z: Z, cx: ax / X.length, cz: az / X.length, a: 0, k: 9, lv: 2, pit: 1, tmp: 1, pl: 1, gs: 3.6, fl: 3.2, bay: 4.2, _pf: { faces, sb: 0, yF: ys[ys.length >> 1] } }; tb._pf.yv = X.map((x, j) => { const o = laneNear(x, Z[j], 45); return o ? o.y : null; }); tmp.push(tb); } }
          a = -1; } } } }
  // (the garages solid at their doors; under the floor above, its columns)
  const pads = [];
  for (const b of bl.concat(tmp)) { const m = b.x.length, f = b._pf, G = rwPitOutline(b), yv = rwPitYv(b, P[0].y), top = Math.max(...yv) + rwPitH(b);
    // (the land under it laid level with its floor: points every 3 m over its outline at the garages, as a side road's are)
    { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < m; k++) { x0 = Math.min(x0, G.x[k]); x1 = Math.max(x1, G.x[k]); z0 = Math.min(z0, G.z[k]); z1 = Math.max(z1, G.z[k]); }
      for (let x = x0 + 1.5; x < x1; x += 3) for (let z = z0 + 1.5; z < z1; z += 3) { let inn = false; for (let k = 0, j = m - 1; k < m; j = k++) if ((G.z[k] > z) !== (G.z[j] > z) && x < (G.x[j] - G.x[k]) * (z - G.z[k]) / (G.z[j] - G.z[k]) + G.x[k]) inn = !inn; if (!inn) continue;
        const o = laneNear(x, z, 60); pads.push({ x, z, h: 0, w: 4.6, y: o ? o.y : yv[0], sh: 0.3, shS: 0.02, dd: 0, dw: 0.6, kc: 0.5, kf: 0.5, bh: 0, nb: 0, i: -1, spur: true, pad: 1 }); } }
    const nearI = (x, z) => { let bi = -1, bd = 1e18; rwPitNear(K, x, z, 80, i => { const d = (P[i].x - x) ** 2 + (P[i].z - z) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; };
    for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, ax = G.x[k], az = G.z[k], bx = G.x[k2], bz = G.z[k2], L = Math.hypot(bx - ax, bz - az); if (L < 0.2) continue; const nx = -(bz - az) / L * 0.25, nz = (bx - ax) / L * 0.25, cut = Math.max(1, Math.ceil(L / 8));
      for (let c = 0; c < cut; c++) { const x0 = ax + (bx - ax) * c / cut, z0 = az + (bz - az) * c / cut, x1 = ax + (bx - ax) * (c + 1) / cut, z1 = az + (bz - az) * (c + 1) / cut, i = nearI((x0 + x1) / 2, (z0 + z1) / 2); if (i < 0) continue;
        boxes.push({ i, q: Float64Array.from([x0 + nx, z0 + nz, x1 + nx, z1 + nz, x1 - nx, z1 - nz, x0 - nx, z0 - nz]), top, bot: -1e4, kind: 'house', pitb: 1 }); } }
    for (const c of G.cols) { if (rwPitColIn(lanes, c)) continue; const i = nearI(c[0], c[1]); if (i >= 0) boxes.push({ i, q: Float64Array.from([c[0] - 0.22, c[1] - 0.22, c[0] + 0.22, c[1] - 0.22, c[0] + 0.22, c[1] + 0.22, c[0] - 0.22, c[1] + 0.22]), top, bot: -1e4, kind: 'wall', pitb: 1 }); } }
  return { lanes, boxes, bl, tmp, pads };
}
// (a pit building's floor at each corner of its outline: the lane's beside it, else its own level)
function rwPitYv(b, y0) { const f = b._pf, d = f.yF != null ? f.yF : y0; return (f.yv || b.x.map(() => null)).map(v => v == null ? d : v); }
// (a ring's winding: 1 or -1; the outward normal of its edge k is that times (ez, -ex) / L)
// (round 57) the game's own guard rails (buildGround puts them where the road runs along a drop, at the run-off's edge on
// a circuit: railLat) none where one would stand in a pit lane beside the course or right at its edge: the pit lane is
// bounded by its own (the map's pit wall, its walls and buildings - see rwPits), and a rail of the game's across it would
// close it. Kept where it stands clear beyond the lane (between the lane and the drop) or clear between the lane and the
// track. sd: 0 the left side (rl), 1 the right (rr); each run point by its own heading, so a lap's points as well
function rwPitRails(T, key, sd) {
  const P = T.pts, N = P.length; let F = T._pitRail;
  if (!F || F.length !== N * 2) { F = T._pitRail = new Uint8Array(N * 2); const G = new SHash(16); for (let i = 0; i < N; i++) G.add(P[i].x, P[i].z, i);
    for (const J of T.pitL || []) for (const q of J.pts) G.query(q.x, q.z, 34, i => { const p = P[i], hx = Math.sin(p.h), hz = Math.cos(p.h), dx = q.x - p.x, dz = q.z - p.z;
      if (Math.abs(dx * hx + dz * hz) > STEP * 0.75) return; const lat = dx * hz - dz * hx, a = Math.abs(lat), L = railLat(T, p);
      const hw = Math.max(q.wl || 0, q.wr || 0, q.w / 2); if (L > a - hw - 0.8 && L < a + hw + 1) F[i * 2 + (lat >= 0 ? 0 : 1)] = 1; }); }
  for (let i = 0; i < N; i++) if (F[i * 2 + sd]) P[i][key] = 0;
}
// (round 57) a pit lane goes through the line of a barrier where it leaves or joins the track across it, or crosses the
// course (the Nürburgring's link from the Nordschleife to the pits crosses the Grand Prix circuit's last corner): there
// is a gap in it there, as on the ground - the map's lines of walls, rails and fences run on across such gaps more often
// than not. Where a lane's middle crosses a barrier's line, the barrier is left out for the lane's width there (and
// 0.6 m more either side) measured along the barrier, at the angle they cross at: the course's barriers (p.mb) at their
// points, the ends either side of the gap a rail's ends (turned down into the ground); the map's lines on their own
// (C._mbFree, the physics' and the drawing's) cut there. A barrier along a lane - its pit wall - never crosses its middle
function rwPitGaps(K, lanes) {
  const C = K.pack, P = K.pts, cN = K.cN, G = new SHash(16);
  for (const J of lanes) { const Q = J.pts; for (let k = 0; k + 1 < Q.length; k++) G.add((Q[k].x + Q[k + 1].x) / 2, (Q[k].z + Q[k + 1].z) / 2, [Q[k], Q[k + 1]]); }
  // (each crossing of the segment a-b by a lane's middle: [how far along a-b, half the gap along it])
  const xs = (ax, az, bx, bz) => { const out = [], ex = bx - ax, ez = bz - az, L = Math.hypot(ex, ez); if (L < 1e-6) return out;
    G.query((ax + bx) / 2, (az + bz) / 2, L / 2 + 4, ([A, B]) => { const fx = B.x - A.x, fz = B.z - A.z, den = ex * fz - ez * fx; if (Math.abs(den) < 1e-9) return;
      const t = ((A.x - ax) * fz - (A.z - az) * fx) / den, u = ((A.x - ax) * ez - (A.z - az) * ex) / den; if (t < 0 || t > 1 || u < 0 || u > 1) return;
      const sn = Math.abs(den) / (L * Math.hypot(fx, fz)), hw = Math.max(A.wl || A.w / 2, A.wr || A.w / 2, B.wl || B.w / 2, B.wr || B.w / 2); out.push([t * L, Math.min(40, (hw + 0.6) / Math.max(0.2, sn))]); });
    return out; };
  // (and where one of the map's lines on its own reaches into a lane more than 0.5 m in from its edge, across part of it - a
  // wall's end turned across it)
  const deep = (x, z) => { for (const J of lanes) { const r = laneAt(J, x, z, -0.5); if (r && !((r.a === 0 && r.t <= 0) || (r.a === J.pts.length - 2 && r.t >= 1))) return true; } return false; };
  const cut = [new Set(), new Set()];
  for (let s = 0; s < 2; s++) { const sd = s ? -1 : 1, at = i => { const p = P[i], m = p.mb[s], l = m.u + (m.D.b - m.D.f) / 2; return [p.x + Math.cos(p.h) * sd * l, p.z - Math.sin(p.h) * sd * l]; };
    for (let i = 0; i + 1 < cN; i++) { if (!(P[i].mb && P[i].mb[s] && P[i + 1].mb && P[i + 1].mb[s])) continue; const [ax, az] = at(i), [bx, bz] = at(i + 1), L = Math.hypot(bx - ax, bz - az) || STEP;
      for (const [d, g] of xs(ax, az, bx, bz)) { const c = i + d / L, r = g / L; for (let k = Math.max(0, Math.floor(c - r)); k <= Math.min(cN - 1, Math.ceil(c + r)); k++) cut[s].add(k); } } }
  const rec = []; for (let s = 0; s < 2; s++) for (const i of cut[s]) { const m = P[i].mb && P[i].mb[s]; if (!m) continue; const sd = s ? -1 : 1, l = m.u + (m.D.b - m.D.f) / 2; rec.push([i, s, +(P[i].x + Math.cos(P[i].h) * sd * l).toFixed(1), +(P[i].z - Math.sin(P[i].h) * sd * l).toFixed(1), m.k]); }
  for (let s = 0; s < 2; s++) { for (const i of cut[s]) if (P[i].mb) P[i].mb[s] = null;
    for (const i of cut[s]) for (const d of [-2, -1, 1, 2]) { const k = i + d; if (k < 0 || k >= cN) continue; const m = P[k].mb && P[k].mb[s]; if (!m) continue; const e = Math.abs(d) - 1; if (e < m.ef) P[k].mb[s] = Object.assign({}, m, { ef: e }); } }
  const B = C._mbFree || C.bar; let nf = 0;
  if (B && B.length) { const out = [];
    const SQ = K._pitSq || [];
    for (const b of B) { const X = b.x, Z = b.z, cum = [0], iv = []; for (let q = 0; q + 1 < X.length; q++) { const L = Math.hypot(X[q + 1] - X[q], Z[q + 1] - Z[q]); for (const [d, g] of xs(X[q], Z[q], X[q + 1], Z[q + 1])) iv.push([cum[q] + d - g, cum[q] + d + g]);
        for (const [o, sx, sz] of SQ) if (o.ax === X[q] && o.az === Z[q] && o.bx === X[q + 1] && o.bz === Z[q + 1]) { const t = clamp(((sx - X[q]) * (X[q + 1] - X[q]) + (sz - Z[q]) * (Z[q + 1] - Z[q])) / Math.max(1e-9, L * L), 0, 1); iv.push([cum[q] + t * L - 4, cum[q] + t * L + 4]); }
        const m = Math.max(1, Math.ceil(L / 0.5)); for (let e = 0; e <= m; e++) if (deep(X[q] + (X[q + 1] - X[q]) * e / m, Z[q] + (Z[q + 1] - Z[q]) * e / m)) iv.push([cum[q] + L * e / m - 0.4, cum[q] + L * e / m + 0.4]); cum.push(cum[q] + L); }
      if (!iv.length) { out.push(b); continue; } nf++; iv.sort((u, v) => u[0] - v[0]);
      const Lt = cum[cum.length - 1], keep = []; let from = 0; for (const [u0, u1] of iv) { if (u0 > from + 0.3) keep.push([from, u0]); from = Math.max(from, u1); } if (Lt > from + 0.3) keep.push([from, Lt]);
      const pt = d => { let q = 0; while (q < cum.length - 2 && cum[q + 1] < d) q++; const f = clamp((d - cum[q]) / Math.max(1e-6, cum[q + 1] - cum[q]), 0, 1); return [X[q] + (X[q + 1] - X[q]) * f, Z[q] + (Z[q + 1] - Z[q]) * f]; };
      for (const [s0, s1] of keep) { const x2 = [], z2 = []; const a = pt(s0); x2.push(a[0]); z2.push(a[1]); for (let q = 1; q < X.length - 1; q++) if (cum[q] > s0 && cum[q] < s1) { x2.push(X[q]); z2.push(Z[q]); } const e = pt(s1); x2.push(e[0]); z2.push(e[1]);
        out.push(Object.assign({}, b, { x: x2, z: z2, part: 1 })); } }
    if (nf) C._mbFree = out; }
  if (C._mbSt) { const S2 = C._mbSt; S2.pitGap = (S2.pitGap || 0) + cut[0].size + cut[1].size; S2.pitCut = (S2.pitCut || 0) + nf; S2.pitGapAt = [[...(S2.pitGapAt ? S2.pitGapAt[0] : []), ...cut[0]], [...(S2.pitGapAt ? S2.pitGapAt[1] : []), ...cut[1]]]; S2.pitGapRec = (S2.pitGapRec || []).concat(rec); }
}
// (a column of a pit building's floor above where it would stand in a pit lane or at its edge: none - that floor is
// carried out over the lane on its own)
function rwPitColIn(lanes, c) { for (const J of lanes) if (laneAt(J, c[0], c[1], 0.6)) return true; return false; }
// (round 57) the course's road surface at (x, z) as the road lies beside it: on its stretch through point i (the segments
// either side), where (x, z) is square to it - its height there and its banking, as far out as its edge and level beyond
function rwPitCourseY(P, cN, bank, i, x, z) { let r = null;
  for (const a of [i - 1, i]) { const a0 = ((a % cN) + cN) % cN, a1 = (a0 + 1) % cN, A = P[a0], B = P[a1], ex = B.x - A.x, ez = B.z - A.z, L2 = ex * ex + ez * ez || 1, t = clamp(((x - A.x) * ex + (z - A.z) * ez) / L2, 0, 1), px = A.x + ex * t, pz = A.z + ez * t, d = (x - px) ** 2 + (z - pz) ** 2;
    if (!r || d < r.d) r = { d, t, A, B, a0, a1, px, pz, h: Math.atan2(ex, ez) }; }
  const { t, A, B, a0, a1 } = r, lat = (x - r.px) * Math.cos(r.h) - (z - r.pz) * Math.sin(r.h), w = A.w + (B.w - A.w) * t, bk = bank ? (bank[a0] || 0) + ((bank[a1] || 0) - (bank[a0] || 0)) * t : 0;
  return A.y + (B.y - A.y) * t - bk * clamp(lat, -w / 2, w / 2); }
// (how far a pit building's garages stand back from the map's outline: of what each lane point beside it needs for the
// 12 m between the pit wall and the garages, the middle one, up to 8 m)
function rwPitSb(L, b) { const v = (L || []).map(e => e[1]).filter(x => x > 0).sort((a, c) => a - c); return v.length ? Math.min(8, v[v.length >> 1], b ? 0.35 * rwPitDepth(b) : 8) : 0; }
// (and never more than a third of the building's depth: a narrow one - a stand drawn as a thin outline - keeps its shape.
// Its depth: across it from the middle of each long face, inward, to its far side; the least)
function rwPitDepth(b) { if (b._dp != null) return b._dp; const X = b.x, Z = b.z, m = X.length, rs = rwRingSd(X, Z); let dp = 1e9;
  for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, ex = X[k2] - X[k], ez = Z[k2] - Z[k], Le = Math.hypot(ex, ez); if (Le < 6) continue; const nx = -rs * ez / Le, nz = rs * ex / Le, mx = X[k] + ex / 2, mz = Z[k] + ez / 2;
    for (let j = 0; j < m; j++) { if (j === k) continue; const j2 = (j + 1) % m, fx = X[j2] - X[j], fz = Z[j2] - Z[j], den = nx * fz - nz * fx; if (Math.abs(den) < 1e-9) continue;
      const t = ((X[j] - mx) * fz - (Z[j] - mz) * fx) / den, u = ((X[j] - mx) * nz - (Z[j] - mz) * nx) / den; if (t > 0.3 && u >= 0 && u <= 1 && t < dp) dp = t; } }
  return b._dp = dp < 1e9 ? dp : 20; }
// (round 57) is (x, z) inside one of a real circuit's pit lanes (not only at its edge)?
function rwInPit(T, x, z) { if (!T.pitL) return false; for (const J of T.pitL) { const r = laneAt(J, x, z, 0); if (r && r.ex < -0.05) return true; } return false; }
function rwRingSd(X, Z) { let a = 0; const m = X.length; for (let k = 0; k < m; k++) { const k2 = (k + 1) % m; a += X[k] * Z[k2] - X[k2] * Z[k]; } return a >= 0 ? 1 : -1; }
// (a pit building's height: its garages' storey and the floors above them - the pack's pl, else the map's levels less the
// garages', else one - and a parapet; a tower: its levels)
function rwPitH(b) { if (b.pit === 2) return Math.max(3, b.lv || 4) * RW_PIT_FL + 1.0; return (b.gs || RW_PIT_GS) + rwPitUp(b) * (b.fl || RW_PIT_FL) + 1.1; }
function rwPitUp(b) { return b.pl != null ? b.pl : b.lv >= 2 ? Math.min(4, b.lv - 1) : 1; }
// (its outline at the ground: the faces toward the pit lane moved back to the garage doors; and the columns along the
// map's outline that hold the floor above there, every two garages: [x, z, face, how far along it])
function rwPitOutline(b) {
  const m = b.x.length, f = b._pf, sb = f.sb || 0, X = b.x.slice(), Z = b.z.slice(), cols = [];
  if (sb > 0.05) { const rs = rwRingSd(b.x, b.z), mv = new Array(m).fill(null).map(() => [0, 0]);
    for (const k of f.faces) { const k2 = (k + 1) % m, ex = b.x[k2] - b.x[k], ez = b.z[k2] - b.z[k], L = Math.hypot(ex, ez) || 1, nx = rs * ez / L, nz = -rs * ex / L;
      for (const j of [k, k2]) { mv[j][0] -= nx * sb; mv[j][1] -= nz * sb; }
      const bay = b.bay || RW_PIT_BAY, nb = Math.max(1, Math.round(L / bay)); for (let c = 0; c <= nb; c += 2) { const t = clamp(c / nb, 0.4 / L, 1 - 0.4 / L); cols.push([b.x[k] + ex * t - nx * 0.3, b.z[k] + ez * t - nz * 0.3, k, t]); } }
    for (let k = 0; k < m; k++) { X[k] += mv[k][0]; Z[k] += mv[k][1]; } }
  return { x: X, z: Z, cols };
}
// ---- the drawing: the lanes, their lines, the pit wall's debris fence, the pit buildings ----
function rwPitDraw(ctx, H) {
  const { T, G, gY } = ctx, L0 = T.pitL; if (!L0 || !L0.length) return 0;
  const B = new Baker(), P = T.pts, col = h => new THREE.Color(h), RK = ['gravel', 'tarmac', 'snow', 'stone', 'ice', 'concrete'], RD = gameState();
  const mats = RD && RD.roadMats, white = col('#e9e9e4'), yel = col('#e2b53a'), conc = col('#a9a7a1'), dark = col('#5c5a55');
  let n = 0;
  L0.forEach((J, li) => { const Q = J.pts, nQ = Q.length, Lq = nQ - 1;
    const at = (u, l) => { const k = clamp(Math.floor(u), 0, nQ - 2), t = clamp(u - k, 0, 1), A = Q[k], Bq = Q[k + 1], h = A.h + wrapAngle(Bq.h - A.h) * t; return [A.x + (Bq.x - A.x) * t + Math.cos(h) * l, A.z + (Bq.z - A.z) * t - Math.sin(h) * l, h]; };
    const hwS = (u, sd) => { const k = clamp(Math.floor(u), 0, nQ - 2), t = clamp(u - k, 0, 1), a = sd > 0 ? Q[k].wl : Q[k].wr, b = sd > 0 ? Q[k + 1].wl : Q[k + 1].wr; return a + (b - a) * t; }; // (each side's own half: its middle is not halfway)
    const miAt = u => Q[clamp(Math.round(u), 0, nQ - 1)].mi;
    // (drawn where it is off the track and not inside a lane drawn before it)
    const off = (u, l) => { const [x, z] = at(u, l), I = locate(T, x, z, miAt(u)); if (Math.abs(I.lat) - I.w / 2 <= -0.1) return false; for (let j = 0; j < li; j++) { const r = laneAt(L0[j], x, z, 0); if (r && r.ex < -0.15) return false; } return true; };
    const yAt = (u, l) => { const [x, z] = at(u, clamp(l, -hwS(u, -1) + 0.01, hwS(u, 1) - 0.01)), sv = jkSurf(T, x, z, null, 0.05); return sv ? sv.y - (sv.on ? 0.01 : 0) : Q[clamp(Math.round(u), 0, nQ - 1)].y; };
    const XR = [-1, -0.6, -0.2, 0.2, 0.6, 1], NC2 = XR.length, NJ = Math.ceil(Lq * 2);
    const pos = [], uv = [], ll = [], idx = [], ok = [];
    for (let c = 0; c < NC2; c++) for (let j = 0; j <= NJ; j++) { const u = Lq * j / NJ, l = XR[c] * hwS(u, XR[c]), [x, z] = at(u, l); pos.push(x, yAt(u, l), z); uv.push((1 - XR[c]) / 2, u * STEP / 14); ll.push(l, 99); ok.push(off(u, l) ? 1 : 0); }
    for (let c = 0; c < NC2 - 1; c++) for (let j = 0; j < NJ; j++) { const a = c * (NJ + 1) + j, b = a + NJ + 1; if (ok[a] + ok[a + 1] + ok[b] + ok[b + 1] < 3) continue; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    if (idx.length) { const geo = new THREE.BufferGeometry(), nv = pos.length / 3; geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      for (const k of ['aLA', 'aLB', 'aTA', 'aTB']) geo.setAttribute(k, new THREE.BufferAttribute(new Uint8Array(nv * 4), 4, true)); geo.setAttribute('aLL', new THREE.Float32BufferAttribute(ll, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const m = mats ? mats[Math.max(0, RK.indexOf(J.surf === 'gravel' ? 'gravel' : 'tarmac'))] : new THREE.MeshLambertMaterial({ color: 0x55585b }), jm = new THREE.Mesh(geo, m); jm.receiveShadow = true; jm.userData.rw = 'pitlane'; G.add(jm); n++; }
    // (its edges: a shoulder falling to the ground where it stands clear of it; on a bridge, its deck and the parapet away from the track)
    for (let j = 0; j < NJ; j++) for (const sd of [1, -1]) { const u0 = Lq * j / NJ, u1 = Lq * (j + 1) / NJ, c = sd > 0 ? NC2 - 1 : 0; if (!ok[c * (NJ + 1) + j] || !ok[c * (NJ + 1) + j + 1]) continue;
      const l0 = sd * hwS(u0, sd), l1 = sd * hwS(u1, sd), y0 = yAt(u0, l0), y1 = yAt(u1, l1), [ax, az] = at(u0, l0), [bx, bz] = at(u1, l1), [ox0, oz0] = at(u0, l0 + sd * 0.6), [ox1, oz1] = at(u1, l1 + sd * 0.6), k0 = Q[clamp(Math.round(u0), 0, nQ - 1)];
      if (k0.nb) { const g0 = Math.min(y0, y1) - 1.0; B.quad([ax, y0 + 0.9, az], [bx, y1 + 0.9, bz], [bx, g0, bz], [ax, g0, az], conc, null); B.quad([ax, y0 + 0.9, az], [ox0, y0 + 0.9, oz0], [ox1, y1 + 0.9, oz1], [bx, y1 + 0.9, bz], conc, [0, 1, 0]); B.quad([ox0, y0 + 0.9, oz0], [ox1, y1 + 0.9, oz1], [ox1, g0, oz1], [ox0, g0, oz0], conc, null); continue; }
      const g0 = gY(ox0, oz0), g1 = gY(ox1, oz1); if (y0 - g0 < 0.06 && y1 - g1 < 0.06) continue; B.quad([ax, y0 + 0.004, az], [bx, y1 + 0.004, bz], [ox1, Math.min(g1, y1) - 0.1, oz1], [ox0, Math.min(g0, y0) - 0.1, oz0], dark, null); }
    // (its deck's underside on a bridge)
    for (let j = 0; j < NJ; j++) { const u0 = Lq * j / NJ, u1 = Lq * (j + 1) / NJ, k0 = Q[clamp(Math.round(u0), 0, nQ - 1)]; if (!k0.nb) continue; const [a0x, a0z] = at(u0, -hwS(u0, -1)), [a1x, a1z] = at(u0, hwS(u0, 1)), [b0x, b0z] = at(u1, -hwS(u1, -1)), [b1x, b1z] = at(u1, hwS(u1, 1)), y0 = yAt(u0, 0) - 1.0, y1 = yAt(u1, 0) - 1.0;
      B.quad([a0x, y0, a0z], [a1x, y0, a1z], [b1x, y1, b1z], [b0x, y1, b0z], dark, [0, -1, 0]); }
    // (its lines: white along an edge that is open - the pit entry's and exit's - and, where the garages are, the line
    // between the fast lane and the working area, 4.5 m out from the garage doors; a white line across it where the pit
    // lane's speed limit starts, 25 m before the first garage, and a yellow one where it ends, 25 m after the last)
    const line = (u0, u1, lAt, wd, c3) => { for (let u = u0; u < u1 - 1e-6; u += 0.5) { const ua = u, ub = Math.min(u1, u + 0.5), la = lAt(ua), lb = lAt(ub), [ax, az] = at(ua, la - wd / 2), [bx, bz] = at(ub, lb - wd / 2), [cx, cz] = at(ub, lb + wd / 2), [dx, dz] = at(ua, la + wd / 2);
      if (!off(ua, la) || !off(ub, lb)) continue; B.quad([ax, yAt(ua, la) + 0.014, az], [bx, yAt(ub, lb) + 0.014, bz], [cx, yAt(ub, lb) + 0.014, cz], [dx, yAt(ua, la) + 0.014, dz], c3, [0, 1, 0]); } };
    let g0 = -1, g1 = -1; for (let k = 0; k < nQ; k++) if (Q[k].wL === 4 || Q[k].wR === 4) { if (g0 < 0) g0 = k; g1 = k; }
    for (const sd of [1, -1]) { let a = -1; for (let k = 0; k <= nQ; k++) { const open = k < nQ && (sd > 0 ? Q[k].wL : Q[k].wR) === 0 && !Q[k].mg; if (open && a < 0) a = k; if ((!open || k === nQ) && a >= 0) { if (k - a > 3) line(a, Math.min(Lq, k), u => sd * (hwS(u, sd) - 0.25), 0.12, white); a = -1; } } }
    if (g0 >= 0 && g1 - g0 > 10) { const sd = Q[(g0 + g1) >> 1].wL === 4 ? 1 : -1; line(g0, g1, u => sd * (hwS(u, sd) - 4.5), 0.12, white);
      for (const [k, c3] of [[g0 - 12, white], [g1 + 12, yel]]) if (k > 2 && k < Lq - 2) for (let l = -hwS(k, -1) + 0.3; l < hwS(k, 1) - 0.3; l += 0.5) { const [ax, az] = at(k - 0.15, l), [bx, bz] = at(k + 0.15, l), [cx, cz] = at(k + 0.15, l + 0.5), [dx, dz] = at(k - 0.15, l + 0.5), y = yAt(k, l + 0.25) + 0.014; B.quad([ax, y, az], [bx, y, bz], [cx, y, cz], [dx, y, dz], c3, [0, 1, 0]); } }
  });
  // the pit wall's debris fence: posts every 3 m from the wall's top to 3.3 m over the track, wires and the mesh between
  const fenceM = new THREE.MeshLambertMaterial({ color: 0x3a3d40, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }), FP = [], FI = [];
  { const seen = new Set();
    for (let i = 0; i < (T.cN || P.length) - 1; i++) for (let s = 0; s < 2; s++) { const m = P[i].mb && P[i].mb[s]; if (!m || !(m.k === 'wall' || m.k === 'jersey')) continue; const sd = s ? -1 : 1, p = P[i], x = p.x + Math.cos(p.h) * sd * (m.u + m.D.b + 2.5), z = p.z - Math.sin(p.h) * sd * (m.u + m.D.b + 2.5); const r = jkAt(T, x, z, 2.5); if (!r || !r.ln.pit) continue; seen.add(i * 2 + s); }
    for (const key of seen) { const i = key >> 1, s = key & 1; if (!seen.has((i + 1) * 2 + s)) continue; const p = P[i], q = P[i + 1], m = p.mb[s], m2 = q.mb && q.mb[s]; if (!m2) continue; const sd = s ? -1 : 1, a = [p.x + Math.cos(p.h) * sd * m.u, p.z - Math.sin(p.h) * sd * m.u], b = [q.x + Math.cos(q.h) * sd * m2.u, q.z - Math.sin(q.h) * sd * m2.u];
      const ya = gY(a[0], a[1]), yb = gY(b[0], b[1]), wa = ya + Math.max(1, m.D.H), wb = yb + Math.max(1, m2.D.H), ta = Math.max(p.y, ya) + 3.3, tb = Math.max(q.y, yb) + 3.3, v = FP.length / 3;
      FP.push(a[0], wa, a[1], b[0], wb, b[1], b[0], tb, b[1], a[0], ta, a[1]); FI.push(v, v + 1, v + 2, v, v + 2, v + 3);
      if (i % 3 === 0) B.box(a[0], wa, a[1], 0.09, 0.09, ta - wa, p.h, dark, dark, wa - 0.05);
      for (const f of [0.35, 0.7, 1]) { const y0 = wa + (ta - wa) * f, y1 = wb + (tb - wb) * f; B.quad([a[0], y0 - 0.012, a[1]], [b[0], y1 - 0.012, b[1]], [b[0], y1 + 0.012, b[1]], [a[0], y0 + 0.012, a[1]], dark, null); } } }
  // (and over the map's own walls that bound a lane toward the track: Inje's pit wall)
  for (const J of L0) for (const o of J.fw || []) { const D = rwMbDim(o.k, o.wt, o.h, true), L = Math.hypot(o.bx - o.ax, o.bz - o.az), m = Math.max(1, Math.ceil(L / 3));
    for (let c = 0; c < m; c++) { const a = [o.ax + (o.bx - o.ax) * c / m, o.az + (o.bz - o.az) * c / m], b = [o.ax + (o.bx - o.ax) * (c + 1) / m, o.az + (o.bz - o.az) * (c + 1) / m], ya = gY(a[0], a[1]), yb = gY(b[0], b[1]), wa = ya + Math.max(1, D.H), wb = yb + Math.max(1, D.H), ta = ya + 3.3, tb = yb + 3.3, v = FP.length / 3;
      FP.push(a[0], wa, a[1], b[0], wb, b[1], b[0], tb, b[1], a[0], ta, a[1]); FI.push(v, v + 1, v + 2, v, v + 2, v + 3); B.box(a[0], wa, a[1], 0.09, 0.09, ta - wa, Math.atan2(b[0] - a[0], b[1] - a[1]), dark, dark, wa - 0.05);
      for (const f of [0.35, 0.7, 1]) { const y0 = wa + (ta - wa) * f, y1 = wb + (tb - wb) * f; B.quad([a[0], y0 - 0.012, a[1]], [b[0], y1 - 0.012, b[1]], [b[0], y1 + 0.012, b[1]], [a[0], y0 + 0.012, a[1]], dark, null); } } }
  if (FI.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(FP, 3)); g.setIndex(FI); g.computeVertexNormals(); const fm = new THREE.Mesh(g, fenceM); fm.renderOrder = 2; fm.userData.rw = 'pitfence'; G.add(fm); }
  // the pit buildings
  const PB = T.pitB; let nb = 0; if (PB) for (const b of PB.bl.concat(PB.tmp)) { rwPitBld(ctx, H, B, b); nb++; }
  B.build(G, stageChunks, true);
  return { lanes: n, buildings: nb };
}
// A pit building as built: the garages along its faces toward the pit lane (doors 4.6 m high, about RW_PIT_BAY wide,
// pillars between, a third of them open on a lit, white interior and the rest shut on steel shutters; where the garages
// stand back under the floor above, its soffit and columns); a fascia over them; each floor above glazed toward the pit
// lane (dark glass, mullions every 1.6 m, a white slab edge between floors); its other faces in light concrete with
// windows; a flat roof with a parapet, a glass railing where its roof is a terrace. A tower: concrete, glazed all round
// on its top floor. All of it at the pit lane's level beside it, falling with the lane along the straight.
function rwPitBld(ctx, H, B, b) {
  const f = b._pf, m = b.x.length, col = h => new THREE.Color(h), R = mulberry32(strHash('pit:' + Math.round(b.cx * 10) + ':' + Math.round(b.cz * 10)));
  const wallC = col(b.tmp ? '#d6d8da' : '#dcdad4'), glass = col('#2d3c47'), mull = col('#9aa3a8'), slab = col('#eeede8'), shut = col('#b5b9bc'), shutD = col('#9a9ea1'), inner = col('#e4e4e0'), floorC = col('#7d7f80'), pill = col('#c9c7c1'), roofC = col('#8f918f'), rail = col('#cfd6da'), soff = col('#f6f6f3');
  const yv = rwPitYv(b, ctx.T.pts[0].y), Hh = rwPitH(b), up = b.pit === 2 ? 0 : rwPitUp(b), GS = b.gs || RW_PIT_GS, FL = b.fl || RW_PIT_FL, G0 = rwPitOutline(b), pf = new Set(f.faces);
  const TOP = k => yv[k] + Hh - 1.0, lev = (k, t) => yv[k] + (yv[(k + 1) % m] - yv[k]) * t;
  const rs = rwRingSd(b.x, b.z), nrm = (k, X, Z) => { const k2 = (k + 1) % m, ex = X[k2] - X[k], ez = Z[k2] - Z[k], L = Math.hypot(ex, ez) || 1; return [rs * ez / L, -rs * ex / L, L, ex / L, ez / L]; };
  // (an upright band between two points of a face, its foot and head at their own heights at each end)
  const band = (ax, az, bx, bz, ya0, ya1, yb0, yb1, c3, nx, nz, Bq) => (Bq || B).quad([ax, ya0, az], [bx, yb0, bz], [bx, yb1, bz], [ax, ya1, az], c3, [nx, 0, nz]);
  const Bk = rwWinBaker(null);
  for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, [nx, nz, L, ux, uz] = nrm(k, b.x, b.z); if (L < 0.3) continue;
    const gx = G0.x[k], gz = G0.z[k], hx = G0.x[k2], hz = G0.z[k2], ya = yv[k], yb2 = yv[k2];
    if (!pf.has(k)) { // (a plain face: light concrete, windows along each floor)
      const lv = Math.max(1, Math.round((Hh - 1) / 3.4)), nw = Math.floor((L - 1.4) / 2.6), ex = hx - gx, ez = hz - gz, LL = Math.hypot(ex, ez) || 1;
      Bk.wn = nw < 1 || b.pit === 2 ? null : (x, y, z) => { const t = clamp(((x - gx) * ex + (z - gz) * ez) / (LL * LL), 0, 1); return [t * nw, (y - (ya + (yb2 - ya) * t)) / 3.4, lv]; };
      if ((f.sb || 0) > 0.05) { band(gx, gz, hx, hz, ya - 1.5, ya + GS, yb2 - 1.5, yb2 + GS, wallC, nx, nz, Bk); band(b.x[k], b.z[k], b.x[k2], b.z[k2], ya + GS, TOP(k), yb2 + GS, TOP(k2), wallC, nx, nz, Bk); }
      else band(gx, gz, hx, hz, ya - 1.5, TOP(k), yb2 - 1.5, TOP(k2), wallC, nx, nz, Bk);
      Bk.wn = null; continue; }
    // (a face toward the pit lane: its garages)
    const ox = b.x[k], oz = b.z[k], ex = b.x[k2] - ox, ez = b.z[k2] - oz, gex = hx - gx, gez = hz - gz, sb = f.sb || 0, bay = b.bay || RW_PIT_BAY, nb = Math.max(1, Math.round(L / bay)), dh = Math.min(4.6, GS - 0.4);
    for (let c = 0; c < nb; c++) { const t0 = c / nb, t1 = (c + 1) / nb, p0 = 0.35 / L, open = R() < 0.34, y0 = lev(k, (t0 + t1) / 2), gT = y0 + GS, ax = gx + gex * (t0 + p0), az = gz + gez * (t0 + p0), bx = gx + gex * (t1 - p0), bz = gz + gez * (t1 - p0);
      band(gx + gex * t0, gz + gez * t0, ax, az, y0 - 1.5, gT, y0 - 1.5, gT, pill, nx, nz); band(bx, bz, gx + gex * t1, gz + gez * t1, y0 - 1.5, gT, y0 - 1.5, gT, pill, nx, nz); band(ax, az, bx, bz, y0 + dh, gT, y0 + dh, gT, slab, nx, nz);
      if (!open) { band(ax - nx * 0.25, az - nz * 0.25, bx - nx * 0.25, bz - nz * 0.25, y0 - 0.3, y0 + dh, y0 - 0.3, y0 + dh, shut, nx, nz); for (let r2 = 0.35; r2 < dh; r2 += 0.35) band(ax - nx * 0.24, az - nz * 0.24, bx - nx * 0.24, bz - nz * 0.24, y0 + r2 - 0.03, y0 + r2, y0 + r2 - 0.03, y0 + r2, shutD, nx, nz); }
      else { const d = 7, bx2 = bx - nx * d, bz2 = bz - nz * d, ax2 = ax - nx * d, az2 = az - nz * d;
        B.quad([ax, y0 + 0.02, az], [bx, y0 + 0.02, bz], [bx2, y0 + 0.02, bz2], [ax2, y0 + 0.02, az2], floorC, [0, 1, 0]); band(ax2, az2, bx2, bz2, y0, y0 + dh, y0, y0 + dh, inner, nx, nz);
        B.quad([ax, y0, az], [ax2, y0, az2], [ax2, y0 + dh, az2], [ax, y0 + dh, az], inner, [ux, 0, uz]); B.quad([bx, y0, bz], [bx2, y0, bz2], [bx2, y0 + dh, bz2], [bx, y0 + dh, bz], inner, [-ux, 0, -uz]);
        B.quad([ax, y0 + dh, az], [bx, y0 + dh, bz], [bx2, y0 + dh, bz2], [ax2, y0 + dh, az2], inner, [0, -1, 0]); } }
    // (where the garages stand back under the floor above: its soffit)
    if (sb > 0.05) B.quad([ox, ya + GS, oz], [ox + ex, yb2 + GS, oz + ez], [hx, yb2 + GS, hz], [gx, ya + GS, gz], soff, [0, -1, 0]);
    // (the floors above: dark glass with mullions, a white slab edge between floors)
    let o = GS; band(ox, oz, ox + ex, oz + ez, ya + o - 0.05, ya + o + 0.9, yb2 + o - 0.05, yb2 + o + 0.9, slab, nx, nz); o += 0.9;
    for (let fl = 0; fl < up; fl++) { const ot = o + FL - 0.9; band(ox + nx * 0.02, oz + nz * 0.02, ox + ex + nx * 0.02, oz + ez + nz * 0.02, ya + o, ya + ot, yb2 + o, yb2 + ot, glass, nx, nz);
      for (let s = 1.6; s < L - 0.3; s += 1.6) { const t = s / L, px = ox + ux * s + nx * 0.05, pz = oz + uz * s + nz * 0.05, yy = ya + (yb2 - ya) * t; B.quad([px - ux * 0.04, yy + o, pz - uz * 0.04], [px + ux * 0.04, yy + o, pz + uz * 0.04], [px + ux * 0.04, yy + ot, pz + uz * 0.04], [px - ux * 0.04, yy + ot, pz - uz * 0.04], mull, [nx, 0, nz]); }
      band(ox, oz, ox + ex, oz + ez, ya + ot, ya + ot + 0.9, yb2 + ot, yb2 + ot + 0.9, slab, nx, nz); o = ot + 0.9; }
    if (ya + o < TOP(k)) band(ox, oz, ox + ex, oz + ez, ya + o, TOP(k), yb2 + o, TOP(k2), slab, nx, nz); }
  // (a tower's top floor: glazed all round)
  if (b.pit === 2) for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, [nx, nz, L] = nrm(k, b.x, b.z); if (L < 0.3) continue; band(b.x[k] + nx * 0.06, b.z[k] + nz * 0.06, b.x[k2] + nx * 0.06, b.z[k2] + nz * 0.06, TOP(k) - 3.0, TOP(k) - 0.5, TOP(k2) - 3.0, TOP(k2) - 0.5, glass, nx, nz); }
  // (the roof: flat over the map's outline at its corners' heights, a parapet round it; on a terrace a glass railing)
  { const cv = []; for (let k = 0; k < m; k++) cv.push(new THREE.Vector2(b.x[k], b.z[k])); let tr = []; try { tr = THREE.ShapeUtils.triangulateShape(cv, []); } catch (e) { tr = []; }
    for (const [a, bq, c] of tr) B.tri([b.x[a], TOP(a) + 0.02, b.z[a]], [b.x[bq], TOP(bq) + 0.02, b.z[bq]], [b.x[c], TOP(c) + 0.02, b.z[c]], roofC, [0, 1, 0]);
    const ph = b.tr ? 0.25 : 1.0;
    for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, [nx, nz, L] = nrm(k, b.x, b.z); if (L < 0.3) continue; const ax = b.x[k], az = b.z[k], bx = b.x[k2], bz = b.z[k2], ix = -nx * 0.25, iz = -nz * 0.25, t0 = TOP(k), t1 = TOP(k2);
      band(ax, az, bx, bz, t0, t0 + ph, t1, t1 + ph, slab, nx, nz); band(ax + ix, az + iz, bx + ix, bz + iz, t0, t0 + ph, t1, t1 + ph, slab, -nx, -nz); B.quad([ax, t0 + ph, az], [bx, t1 + ph, bz], [bx + ix, t1 + ph, bz + iz], [ax + ix, t0 + ph, az + iz], slab, [0, 1, 0]);
      if (b.tr) band(ax + ix / 2, az + iz / 2, bx + ix / 2, bz + iz / 2, t0 + 0.25, t0 + 1.1, t1 + 0.25, t1 + 1.1, rail, nx, nz); } }
  // (the columns that hold the floor above where the garages stand back)
  for (const c of G0.cols) { if (rwPitColIn(ctx.T.pitL || [], c)) continue; const y0 = lev(c[2], c[3]); B.box(c[0], y0, c[1], 0.45, 0.45, GS, 0, pill, pill, y0 - 0.3); }
  Bk.build(ctx.G, stageChunks, true);
  let ar = 0; for (let k = 0; k < m; k++) { const k2 = (k + 1) % m; ar += b.x[k] * b.z[k2] - b.x[k2] * b.z[k]; }
  H.keep.add(b.cx, b.cz, { x: b.cx, z: b.cz, r: Math.sqrt(Math.abs(ar) / 2) * 0.62 + 1 });
}
