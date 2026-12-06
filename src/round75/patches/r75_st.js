R75._o = [0, 0, 0];
// ==== ROUND 75: THE ROAD'S OWN TEMPERATURE ====
// The air's temperature was the only one the road had. A road's surface is not at the air's: in the sun it takes up
// the sun's heat faster than the air and the ground carry it off - asphalt in full summer sun stands 20 to 30 K over
// the air - and under a clear night sky it radiates more than it gets back and falls a few kelvin below the air, so
// frost and ice form on it while the air is still above freezing, a bridge's deck (cooled from below as well) first.
// The surface's balance, steady, with the sun's place an hour ago (the surface lags it):
//   T_road = T_air + (a S - E) / h
//   S: the sun on a level road, W/m2: 1000 sin(el)^1.15 under a clear sky, less under cloud by Kasten and Czeplak's
//      1 - 0.75 c^3.4; none in the shade (a point's share: the hillside's and the woods', as the layers have it);
//   a: what the surface takes of it: asphalt 0.9, concrete 0.65, stone setts 0.75, gravel 0.7, snow and ice 0.25;
//   E: what it loses to a clear sky, 70 W/m2, a fifth of that under full cloud;
//   h: what carries heat off for each kelvin, W/m2 K: the air (more in wind), the surface's own radiation and the
//      ground under it: 22 + 4 v;
//   a wet road gives most of the sun's heat to drying (the sun's share less 65 % when soaked).
// Air 30 C, sun at 60 degrees, a light wind: asphalt at 53 C (measured: 50 to 60 C); a clear calm night: 3 K under the
// air. A tunnel's road is at the day's mean air; snow and ice never above 0 C.
// What follows from it (RT75.on):
//   - the tyres: the tread gives its heat to the air and to the road it rolls on; RT75.k of that exchange is with the
//     road (at the road's temperature, not the air's), so a hot road brings a tyre up to its window sooner and past it
//     sooner, and a cold one holds it down;
//   - ice: its grip goes by the ice's own temperature (the road's, never over 0 C) - near melting in the sun it is at
//     its slickest, hard frozen under a clear night sky it grips better; black ice forms where the road, not the air,
//     is below freezing: in the shade and on bridges first;
//   - drying: a wet road dries by the road's warmth.
const RT75 = { on: true, k: 0.4, abs: { tarmac: 0.9, concrete: 0.65, stone: 0.75, gravel: 0.7, snow: 0.25, ice: 0.25, mixed: 0.8 } };
// the day's terms for a stage (kept as T.rt75): sun and sky in kelvin at a = 1 on an open road, the air, the tunnel's
function r75Env(T, Rg, hour, W, wet) {
  const el = skyAt(Rg, hour - 1, 0).sunEl, s = Math.max(0, Math.sin(el)), c = clamp(W.cloud || 0, 0, 1), h = 22 + 4 * (W.wind || 0);
  const S = 1000 * Math.pow(s, 1.15) * (1 - 0.75 * Math.pow(c, 3.4)), air = T.air != null ? T.air : 15;
  const E = T.rt75 || (T.rt75 = {}); E.air = air; E.sun = S / h * (1 - 0.65 * clamp(wet || 0, 0, 1)); E.sky = -70 * (1 - 0.8 * c) / h;
  E.tun = (Rg.temp[0] + Rg.temp[1]) / 2; E.white = T.surface === 'snow' || !!stageWinter(T); return E;
}
// the road's surface temperature at a point of the road (i), C
function r75RoadT(T, i) {
  const E = T.rt75; if (!E) return T.air != null ? T.air : 15; const P = T.pts, p = P[i < 0 ? 0 : i >= P.length ? P.length - 1 : i];
  if (p.rwtu) return E.tun; const sh = T.sh75 ? T.sh75[i < 0 ? 0 : i >= T.sh75.length ? T.sh75.length - 1 : i] : 0.2, a = E.white ? 0.25 : RT75.abs[p.surf] || 0.8;
  const t = E.air + a * E.sun * (1 - sh) + E.sky * (p.tag === 'bridge' ? 1.6 : 1); return p.surf === 'snow' || E.white ? Math.min(t, 0.5) : t;
}
// (an open, level stretch of the stage's own surface: for the menu)
function r75RoadTyp(T, Rg, hour, W, wet) { const E = r75Env({ air: stageAir(T, Rg, hour, W), surface: T.surface, type: T.type, pts: T.pts, seed: T.seed, winter: T.winter, rwRg: T.rwRg }, Rg, hour, W, wet), a = E.white ? 0.25 : RT75.abs[T.surface] || 0.8, t = E.air + a * E.sun * 0.85 + E.sky; return E.white ? Math.min(t, 0.5) : t; }

// ==== ROUND 75: A REAL ROAD'S SURFACE AS THE MAP HAS IT ====
// The map's surface was read as four kinds (tarmac, concrete, stone, gravel). Its own words say more, and each is laid
// as what it is (S75: by the map's surface; and its smoothness, the road's unevenness against an unremarked road's):
//   g: the dry grip against the kind's own; lw: the grip a wet surface loses, against the kind's own loss;
//   a: the unevenness; kind: what the tyre meets, where that is another of the game's surfaces; slab: laid in slabs
//   with a joint between each; gv: a loose road's own make-up (how much of it is loose stones, how far the line is
//   swept to the hard base, how much clay is in it - what turns to mud in the wet).
// Sealed: chip seal is coarse (a little less rubber on the stones when dry, far better drained when wet, and rougher
// under the wheels); a road's brushed concrete keeps its grip in the wet (the game's own concrete is an army range's,
// polished by tank tracks); concrete plates have their joints; paving stones are even and gritty; setts as the game's
// stone; cobbles - rounded, polished - grip less, much less when wet, and shake the car; a steel deck and a timber one
// are the game's steel (timber a little better, its planks' joints felt).
// Loose: compacted is a hard, bound surface with little lying on it; fine gravel has more; pebbles are
// round stones that roll under the tyre; dirt, earth and ground are soil - hard when dry, with few stones, mud when
// wet; sand lies deep and loose; clay is hard as a road when dry and grease when wet. The map's plain "gravel" and
// "unpaved" say nothing more than that the road is loose (Finland's hard, fast roads carry the same word as a track of
// ballast): those keep the country's own make-up.
const S75 = {
  chipseal: { g: 0.97, lw: 0.8, a: 1.25 }, concrete: { lw: 0.6 }, 'concrete:lanes': { lw: 0.6 }, 'concrete:plates': { lw: 0.6, slab: 1, a: 1.15 },
  paving_stones: { g: 1.04, lw: 0.8, a: 0.8 }, bricks: { lw: 0.9 }, sett: { a: 1.2 }, cobblestone: { g: 0.93, lw: 1.2, a: 2.2 }, unhewn_cobblestone: { g: 0.9, lw: 1.25, a: 3 },
  metal: { kind: 'steel', a: 0.7 }, metal_grid: { kind: 'steel', lw: 0.8, a: 0.9 }, wood: { kind: 'steel', g: 1.05, lw: 0.85, a: 1.5 },
  compacted: { a: 0.75, gv: { loose: 0.16, sweep: 0.8 } }, fine_gravel: { a: 0.85, gv: { loose: 0.3, sweep: 0.62 } },
  pebblestone: { a: 1.2, gv: { loose: 0.62, sweep: 0.3 } }, dirt: { a: 1.1, gv: { loose: 0.12, sweep: 0.8, clay: 2 } }, earth: { a: 1.1, gv: { loose: 0.12, sweep: 0.8, clay: 2 } },
  ground: { a: 1.1, gv: { loose: 0.14, sweep: 0.78, clay: 1.8 } }, mud: { a: 1.2, gv: { loose: 0.1, sweep: 0.8, clay: 2.6 } }, clay: { a: 0.8, gv: { loose: 0.08, sweep: 0.85, clay: 2.4 } },
  sand: { a: 1, gv: { loose: 0.62, sweep: 0.2, clay: 0.4 } }
};
const S75_TRACK = { grade2: 'compacted', grade3: 'fine_gravel', grade4: 'dirt', grade5: 'ground' };
const S75_SMOOTH = { excellent: 0.55, good: 0.8, intermediate: 1.25, bad: 1.8, very_bad: 2.5, horrible: 3.2, very_horrible: 3.2, impassable: 3.2 };
const S75_ON = { on: true };
// a real course's points given their mapped surface (p.s75: one of S75's, or none), their unevenness scaled, their
// slabs' joints; where the survey was read (p.rwf75), the generator's long swells are left to the survey's own
function r75Tags(T) {
  const C = T.real, P = T.pts; if (!C || !C.r || !S75_ON.on) return; let any = 0, slab = null; const A = T.amp, fine = R75.on && C.hf;
  const sw = fine ? new Float32Array(P.length).fill(1) : null, al = fine ? C._al75 : null, cum = fine ? (al ? p => al[Math.min(al.length - 1, p.rwm)] : rwCum75(C)) : null;
  for (let i = 0; i < P.length; i++) { const p = P[i]; if (p.rwv == null || p.rwm == null || p.rwm < 0) continue;
    const t = (C.ways[C.r.w[clamp(p.rwv | 0, 0, C.r.w.length - 1)]] || {}).t || {}, s = String(t.surface || '').toLowerCase().split(';')[0];
    let K = S75[s] || null; if (!K && !s && (t.highway || '') === 'track' && S75_TRACK[t.tracktype]) K = S75[S75_TRACK[t.tracktype]];
    if (K && K.gv && p.surf !== 'gravel') K = null; if (K && !K.gv && p.surf === 'gravel') K = null;
    const sm = S75_SMOOTH[String(t.smoothness || '').toLowerCase()] || 1, a = (K && K.a || 1) * sm;
    if (K) { p.s75 = K; any++; if (K.slab) { if (!slab) slab = T.slab ? T.slab : new Uint8Array(P.length); slab[i] = 1; } } else if (sm !== 1) any++;
    if (A && a !== 1 && i < A.length) A[i] *= a;
    if (sw && cum) { const f = r75HAt(C, cum(p), R75._o); if (f) { sw[i] = 0.35; p.rwf75 = 1; } } }
  if (slab) T.slab = slab; if (sw) T.sw75 = sw; T.s75 = any > 0;
}
// (how far along the map's line a laid point is: as rwAlongOf, from the point's own place)
function rwCum75(C) { const R = C.r, cum = new Float64Array(R.x.length); for (let k = 1; k < R.x.length; k++) cum[k] = cum[k - 1] + Math.hypot(R.x[k] - R.x[k - 1], R.z[k] - R.z[k - 1]);
  return p => { const v = clamp(p.rwv | 0, 0, R.x.length - 2), ex = R.x[v + 1] - R.x[v], ez = R.z[v + 1] - R.z[v], L2 = ex * ex + ez * ez || 1, t = clamp(((p.x - R.x[v]) * ex + (p.z - R.z[v]) * ez) / L2, 0, 1); return cum[v] + t * Math.sqrt(L2); }; }

// ==== ROUND 75: THE LOOSE GRAVEL, MOVED BY THE TYRES ====
// The loose stones on a gravel road lay where the stage was dressed and stayed there. They are a layer of material,
// and every tyre that passes moves some of it: a rolling tyre presses most of it into the base and flicks a little
// aside, a sliding or spinning one throws it. What a tyre moves leaves its track (the hard base shows through: more
// grip, sooner) and lies beside it (deeper loose stones off the line), nothing lost. So the line cleans as cars pass:
// lap by lap on a circuit, on the way back of a there-and-back, and the rear tyres run on what the fronts have swept.
//   each tyre, for each metre it rolls: GS75.roll of the loose cover under it moved, and up to GS75.slide more by how
//   far it slides (its slip speed against its rolling speed), half to each side.
// Not stone by stone: a gravel road has some hundred thousand stones on every metre of it. The stones big enough to
// see and to hit are bodies of their own already (see stoneInit); the rest is this layer, with its depth and what it
// does under a tyre (TYRE.loose, .hard).
const GS75 = { on: true, roll: 0.04, slide: 0.5 };
function r75Sweep(T, wh, dist, lat, w, vr, vs) {
  const L = T.lay; if (!L || !L.A0 || L.dim !== 'wet') return; const k = Math.round(dist); if (k < 1 || k >= L.NR - 1) return;
  if (wh.sk75 === k) { wh.sf75 = Math.max(wh.sf75 || 0, vs / Math.max(1, vr)); return; }
  const f = Math.min(0.6, GS75.roll + GS75.slide * Math.min(1, wh.sf75 || 0)), k0 = wh.sk75; wh.sk75 = k; wh.sf75 = vs / Math.max(1, vr); if (k0 == null || Math.abs(k - k0) > 3) return;
  const x = clamp(lat / (w / 2), -1, 1); let c = 0, bd = 9; for (let j = 0; j < LAY_NC; j++) { const d = Math.abs(LAY_COLS[j] - x); if (d < bd) { bd = d; c = j; } }
  const tr = trackAt(lat, L.line[k]), U = L.sw75 || (L.sw75 = new Map());
  // (a byte of an array changed, its first value kept for a new run)
  const put = (arr, id, o, d) => { const v0 = arr[o], v = clamp(v0 + d, 0, 255); if (v === v0) return 0; const key = id * 4294967296 + o; if (!U.has(key)) U.set(key, v0); arr[o] = v; return v - v0; };
  const sets = [[L.A0, L.B0, 0], [L.A1, L.B1, 2], [L.A, L.B, 4]];
  for (const [A, B, id] of sets) { const oA = (k * LAY_NC + c) * LAY_CH, oB = k * LAY_CH;
    if (tr > 0.5) { const m = -put(B, id + 1, oB + L_LOOSE, -Math.round(B[oB + L_LOOSE] * f)); if (m > 0) { put(B, id + 1, oB + L_BARE, Math.round(m * 0.8));
        for (const cc of [c - 1, c + 1]) if (cc >= 0 && cc < LAY_NC) put(A, id, (k * LAY_NC + cc) * LAY_CH + L_LOOSE, Math.round(m * 0.35)); } }
    else { const m = -put(A, id, oA + L_LOOSE, -Math.round(A[oA + L_LOOSE] * f)); if (m > 0) { put(A, id, oA + L_BARE, Math.round(m * 0.8));
        for (const cc of [c - 1, c + 1]) if (cc >= 0 && cc < LAY_NC) put(A, id, (k * LAY_NC + cc) * LAY_CH + L_LOOSE, Math.round(m * 0.5)); } } }
  const D = L.d75; if (D) { if (k < D[0]) D[0] = k; if (k > D[1]) D[1] = k; } else L.d75 = [k, k];
}
// (a new run: the road as it was dressed)
function r75SweepReset(T) {
  const L = T && T.lay; if (!L || !L.sw75 || !L.sw75.size) return; const arrs = [L.A0, L.B0, L.A1, L.B1, L.A, L.B];
  for (const [key, v] of L.sw75) { const id = Math.floor(key / 4294967296), o = key - id * 4294967296; arrs[id][o] = v; }
  L.sw75.clear(); L.d75 = [0, L.NR - 1];
}
// (each frame: the rows the tyres have swept, drawn so)
function r75SweepPaint(T) { const L = T && T.lay; if (!L || !L.d75) return; const D = L.d75; L.d75 = null; try { paintRows(T, Math.max(0, D[0] - 1), Math.min(L.NR, D[1] + 2)); } catch (e) { } }
