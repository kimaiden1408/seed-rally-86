// ==== ROUND 84: THE REAL FAR COUNTRY ====
// A course built from the map has had, past the near land its road runs through, a far country of the game's own making:
// three layers of hills round the horizon drawn by its region's kind of country (FAR_LAND) - the same green hills behind
// Tokyo's expressways as behind a Welsh forest stage, and none of the Alps the A8 runs toward. A course built now keeps the
// land round it out to 130 km as well (hzc: the elevation tiles at zoom 7, a cell about a kilometre; the pack's own far
// field, df, has it 15 km round the course at 60 to 90 m), and its far country is the real one, seen from where the car is:
// round the horizon, the highest the land rises in the sky from 1.1 to 4 km off, from 4 to 12 km and beyond (the earth's
// curve, less the air's bending of the light, taken off as the sky takes it), each layer's crest set at the height that
// stands that high in the sky at the layer's own distance. Worked out again as the car goes on: once it is 600 m from
// where the far country was last seen from, or 25 m higher or lower, a quarter of the horizon a frame. By the sea the
// sea's level is the land's lowest (the elevation models' sea bed is not seen). Its colours, its woods, rock and snow
// stay its region's. A course without hzc (every one built before) keeps the far country it had.
const RW84_FAR = { D: [2500, 8000, 30000], cut: [4000, 12000], N: 1024, d0: 1100, d1: 130000, move: 600, rise: 25, per: 256 };
function rw84FarH(K, x, z) { let h = rwGridAt(K.df, x, z); if (h === null && K.hzc) h = rwGridAt(K.hzc, x, z); return h; }
// (one ray round the horizon: the steepest the land stands in each of the three distances, as tan of its angle up)
function rw84FarRay(K, x, z, alt, cx, cz, sea, J, i) {
  const Re2 = 2 * 7.43e6, C = RW84_FAR.cut; let d = RW84_FAR.d0, t0 = -9, t1 = -9, t2 = -9;
  while (d < RW84_FAR.d1) { const h0 = rw84FarH(K, x + cx * d, z + cz * d); if (h0 === null) break;
    const h = sea ? Math.max(0, h0) : h0, t = (h - alt - d * d / Re2) / d;
    if (d < C[0]) { if (t > t0) t0 = t; } else if (d < C[1]) { if (t > t1) t1 = t; } else if (t > t2) t2 = t;
    d += Math.max(60, d * 0.035); }
  if (t0 < -8) t0 = -0.02; if (t1 < -8) t1 = t0; if (t2 < -8) t2 = t1; // (no land read there: the nearer layer's)
  J.t[0][i] = t0; J.t[1][i] = t1; J.t[2][i] = t2;
}
// (the whole horizon from one place, at once: the first time, as the stage is set)
function rw84FarJob(K, x, z, altS, altR) { const N = RW84_FAR.N, J = { x, z, altS, altR, i: 0, t: [new Float32Array(N), new Float32Array(N), new Float32Array(N)] }; return J; }
function rw84FarRun(K, J, n, sea) { const N = RW84_FAR.N, TAU = Math.PI * 2, e = Math.min(N, J.i + n);
  for (; J.i < e; J.i++) { const az = (J.i + 0.5) / N * TAU - Math.PI; rw84FarRay(K, J.x, J.z, J.altR, Math.cos(az), Math.sin(az), sea, J, J.i); }
  return J.i >= N; }
// (the three layers' crests round the horizon at FAR_N points, each the height that stands at its angle at its distance,
// packed as farLandOf packs them: a byte a layer between its lowest and highest, the nearest's slope in the fourth)
function rw84FarPack(FL, J) {
  const N = RW84_FAR.N, M = FAR_N, Re = 7.43e6, data = FL.data;
  for (let li = 0; li < 3; li++) { const D = RW84_FAR.D[li], t = J.t[li], H = FL.rt.H[li]; let lo = 1e9, hi = -1e9;
    for (let i = 0; i < M; i++) { const f = (i + 0.5) / M * N - 0.5, a = Math.floor(f), u = f - a, ta = t[(a + N) % N], tb = t[(a + 1) % N], tt = ta + (tb - ta) * u;
      const h = J.altS + tt * D + D * D / (2 * Re); H[i] = h; if (h < lo) lo = h; if (h > hi) hi = h; }
    hi = Math.max(hi, lo + 1); const L = FL.layers[li]; L.lo = lo; L.hi = hi; L.D = D;
    for (let i = 0; i < M; i++) data[i * 4 + li] = Math.round((H[i] - lo) / (hi - lo) * 255); }
  { const L = FL.layers[0], H = FL.rt.H[0], A = (L.hi - L.lo) / L.D, du = 8 / M * Math.PI * 2;
    for (let i = 0; i < M; i++) { const sl = A * (H[(i + 8) % M] - H[(i - 8 + M) % M]) / (L.hi - L.lo) / (2 * du); data[i * 4 + 3] = Math.round(clamp(sl / 4 + 0.5, 0, 1) * 255); } }
}
// a course's real far country (null where its pack has not the land round it): seen first from its start
function rw84FarLand(T) {
  const K = T && T.real; if (!K || !K.hzc || !K.df || typeof rwGridAt !== 'function') return null;
  const id = T.type ? T.type.id : 'fast', F = FAR_LAND[id] || FAR_LAND.fast, sea = !!(K.sea && K.sea.on), P = T.pts || [], p = P[T.startIdx || 0] || P[0] || { x: 0, y: 0, z: 0 };
  const altR = p.y + (K.y0 || 0), altS = T.yRef != null ? (T.alt || 0) + p.y - T.yRef : altR;
  const FL = { data: new Uint8Array(FAR_N * 4), layers: RW84_FAR.D.map((D, li) => ({ D, lo: 0, hi: 1, c: F.L[Math.min(li, F.L.length - 1)].c })), F, volc: null, seaAz: null,
    tree: F.tree != null ? F.tree : 1e5, snow: F.snow != null ? F.snow : 1e5, rock: F.rock || '#8a8680',
    rt: { K, sea, x: p.x, z: p.z, alt: altS, job: null, H: [new Float32Array(FAR_N), new Float32Array(FAR_N), new Float32Array(FAR_N)] } };
  const J = rw84FarJob(K, p.x, p.z, altS, altR); rw84FarRun(K, J, RW84_FAR.N, sea); rw84FarPack(FL, J); return FL;
}
// (each frame, from the sky's update: the far country seen again once the car has gone on far enough; a quarter of the
// horizon a frame, then the whole of it into the sky's strip at once)
function rw84FarTick(A, cam) {
  const FL = A.FL, R = FL && FL.rt, T = A.T; if (!R || !T || T.real !== R.K) return;
  const altS = (T.alt || 0) + cam.y - (T.yRef || 0);
  if (!R.job) { if (Math.hypot(cam.x - R.x, cam.z - R.z) < RW84_FAR.move && Math.abs(altS - R.alt) < RW84_FAR.rise) return;
    R.job = rw84FarJob(R.K, cam.x, cam.z, altS, cam.y + (R.K.y0 || 0)); }
  if (!rw84FarRun(R.K, R.job, RW84_FAR.per, R.sea)) return;
  const J = R.job; R.job = null; rw84FarPack(FL, J); R.x = J.x; R.z = J.z; R.alt = J.altS;
  const tx = A.bkTex; if (!tx) return; const BN = tx.image.width, src = FL.data, dst = tx.image.data, k = FAR_N / BN;
  if (k === 1) dst.set(src); else for (let i = 0; i < BN; i++) for (let c = 0; c < 4; c++) { let m = 0; for (let j = 0; j < k; j++) m = c < 3 ? Math.max(m, src[(i * k + j) * 4 + c]) : m + src[(i * k + j) * 4 + c] / k; dst[i * 4 + c] = Math.round(m); }
  tx.needsUpdate = true;
}
// (the builder's: the land round the course out to 130 km, from the elevation tiles at zoom 7 - a cell a kilometre or so,
// at most 320 a side; heights above the sea, as the pack's far field keeps them)
async function rw84FarGrid(F, x0, z0, x1, z1) {
  const M = 130000, gx0 = Math.round(x0 - M), gz0 = Math.round(z0 - M), gx1 = x1 + M, gz1 = z1 + M, c = Math.max(1000, Math.ceil(Math.max(gx1 - gx0, gz1 - gz0) / 320)), nx = Math.ceil((gx1 - gx0) / c) + 1, nz = Math.ceil((gz1 - gz0) / c) + 1, zz = 7;
  const P = [F.ll(gx0, gz0), F.ll(gx1, gz1), F.ll(gx0, gz1), F.ll(gx1, gz0)], s = Math.max(-84, Math.min(...P.map(q => q[0]))), n = Math.min(84, Math.max(...P.map(q => q[0]))), w = Math.min(...P.map(q => q[1])), e = Math.max(...P.map(q => q[1]));
  await RWDem.cover(zz, s, w, n, e);
  const H = new Float32Array(nx * nz); let lo = 1e9, hi = -1e9;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const ll = F.ll(gx0 + i * c, gz0 + j * c), h = RWDem.at(zz, ll[0], ll[1]); H[j * nx + i] = h === null ? NaN : h; if (h !== null) { lo = Math.min(lo, h); hi = Math.max(hi, h); } }
  if (!(hi >= lo)) return null;
  const q = Math.max(0.25, (hi - lo + 40) / 65000), b = Math.floor(lo) - 20, U = new Uint16Array(H.length);
  for (let k = 0; k < H.length; k++) U[k] = H[k] === H[k] ? clamp(Math.round((H[k] - b) / q), 0, 65534) : 65535;
  return { x0: gx0, z0: gz0, c, nx, nz, b, q, h: U };
}
