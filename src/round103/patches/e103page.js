// ======== round 103: one country kit for every mode (claude/shared-world-2026-12.md) ========
// ---- the plants' materials: one definition, for the stages, the real courses and the Earth alike ----
// (each part of a plant - trunk, crown, needles' skirts, fronds, tussocks - in its own material: its leaves' clumps and
// light (plantLook), its sway in the wind unless it stands still (plantSwayShader); see flushPlants)
function plantMat(k) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, side: PLANT_SIDE[k] ? THREE.DoubleSide : THREE.FrontSide, transparent: !!PLANT_SEE[k], opacity: PLANT_SEE[k] || 1, depthWrite: !PLANT_SEE[k] });
  const sway = !PLANT_STILL.has(k); m.defines = { PLANTK: PLANT_LOOK[k] || 0 }; m.extensions = { derivatives: true }; m.onBeforeCompile = sh => { if (sway) plantSwayShader(sh); plantLook(sh); }; m.customProgramCacheKey = () => 'sr86-plant:' + k; return m; }
// ---- the Earth's plants, grown from the country's kit ----
// (the Earth's trees were five shapes of its own - a ball, a cone, a pine's flat top, a column, a palm - flat-shaded and
// tinted. Now each tree the map has is grown as a stage or a real course in that country grows it: the country's look
// (rwLookFor - the stage type whose country the place is like, as a real course there takes), the species the map
// names (rw82Kind: genus or species, else its leaves and their cycle), else one of that country's own woods (in a wood)
// or of its open ground (alone, in a row, on a street), as tall as the map says. The trees by the roads are grown in
// full, trunk to leaves (growTree), drawn near in full and far in their far versions; the trees deeper in are drawn as
// the stages' far woods draw theirs (farStandGeo), one shape a tree. Each set is one instanced pool for its square (as a
// stage's plants are: see InstPool), what shows of it picked each frame (cullPools), out to a distance by the graphics
// setting. Grown a few milliseconds' worth a frame. The trees are in every setting now, the car meeting their trunks on
// every one alike (before, the lower two had none, drawn or met))
const E103 = { mats: null, lv: '', far: new Map(), farMat: null, dummy: null };
// (how far by the roads a tree is grown in full, and how far any is drawn, by the graphics setting)
function e103Lv() { const l = Gfx.level || 'high'; return l === 'high' ? { full: 90, dmax: 1700 } : l === 'medium' ? { full: 60, dmax: 1000 } : l === 'low' ? { full: 40, dmax: 520 } : { full: 25, dmax: 260 }; }
function e103Mat(k) { if (E103.lv !== (Gfx.level || 'high') || !E103.mats) { E103.mats = {}; E103.lv = Gfx.level || 'high'; } return E103.mats[k] || (E103.mats[k] = plantMat(k)); }
// (a square's look: the country's, its trees in leaf - the Earth's land is its summer photograph - a dry country's as it is)
function e103Look(lat, lon, alt) { const id = rwLookFor(lat, lon, alt || 0, false), L = LOOK[id] || {}, E = Object.assign({}, ENV.gravel || {}, L); E.id = id;
  E.flora = Object.assign({ cover: [220, 0.4, 0.55], dens: 1, openDens: 0.1, forest: [['spruce', 0.5], ['broadleaf', 0.5]], open: [['broadleaf', 1]], shrubs: [], shrubDens: 0, grass: 1, leaf: {} }, L.flora || {});
  if (!E.dry) { E.season = 'summer'; E.flora = Object.assign({}, E.flora, { leaf: {} }); } E.masonry = E.masonry || '#8c857a'; E.woods = 0.5; return E; }
// (palms' share of the trees by streets and in the open, where palms grow - the tropics, the arid belt's oases, the warm
// west coasts - as the Earth's own rules had it (n97TreeCtx); a quarter of it in woods)
function e103Palm(lat, lon) { const al = Math.abs(lat), eAsia = lat > 0 && lon > 95 && lon < 150, wCoast = (lon > -125 && lon < -110 && lat > 0) || (lon > -10 && lon < 45 && lat > 0) || (lat < 0 && ((lon > 110 && lon < 155) || (lon > -76 && lon < -55) || (lon > 15 && lon < 35))), arid = lat > 12 && lat < 32 && lon > -18 && lon < 62;
  return arid ? 0.45 : al < 23.5 ? (eAsia ? 0.1 : 0.3) : al < 30 ? (eAsia ? 0.05 : 0.25) : al < 36 ? (wCoast && !eAsia ? 0.14 : 0) : 0; }
// (a tree's kind: the map's word for it, else the country's - a shrub in scrub seven times in ten; a palm where they grow)
function e103Kind(E, cx, lt, cy, g, H, u) { const F = E.flora;
  if (cx === 4 && u < 0.7 && F.shrubs && F.shrubs.length) { const sp = pickW(F.shrubs, () => u / 0.7); if (sp && SPECIES[sp]) return sp; }
  if (!g && lt !== 1 && E.palm > 0 && SPECIES.cabbage) { const pw = cx === 3 ? E.palm * 0.25 : cx === 4 ? 0 : E.palm; if (e103U(u, 9) < pw) return 'cabbage'; }
  const info = g || lt || cy ? { g: g || '', lt: lt === 1 ? 'n' : lt === 2 ? 'b' : '', cy: cy === 1 ? 'e' : cy === 2 ? 'd' : '' } : null, wooded = cx === 3 || cx === 4;
  let sp = info ? rw82Kind(F, info, H, wooded, u) : null; if (!sp && cx === 5) sp = rw82Kind(F, { lt: 'b' }, H, false, u);
  if (!sp) sp = pickW(wooded ? F.forest : F.open && F.open.length ? F.open : F.forest, () => u);
  return sp && SPECIES[sp] ? sp : 'broadleaf'; }
// (a far tree's shape for a species: the stages' far woods' own, built at the kind's usual height - a tree drawn so is
// that shape scaled to its own height - hi out to some 500 m, lo past it)
function e103FarGeo(sp, E, lo) { const key = sp + ':' + E.id + (lo ? ':lo' : ''); let g = E103.far.get(key); if (g) return g; const ft = FAR_TREE[sp] || FAR_TREE.broadleaf;
  g = farStandGeo([{ sp, x: 0, y: 0, z: 0, H: ft[1], trunk: true }], { [sp]: farLook(sp, E, 0, strHash('e103:' + sp + ':' + E.id)) }, false, mulberry32(strHash(key)), lo); g.computeBoundingSphere(); E103.far.set(key, g); return g; }
function e103FarMat() { if (!E103.farMat) { E103.farMat = new THREE.MeshLambertMaterial({ vertexColors: true }); E103.farMat.userData.far = true; } return E103.farMat; }
// (a square's trees from the worker: A its places (x, y, z, size, kind, own random), meta its five numbers each (see
// n103Put), gen the genera and species the map names. Queued, grown a few milliseconds a frame - e103Step)
function e103Plants(EA, t, g, A, meta, gen) {
  if (!A || !meta || !A.length) return; const n = A.length / 6, s = 1 / (t.isc || 1), W = t.W || 2000, [lat, lon] = EA.latLon(t.px + W * s / 2, t.pz + W * s / 2);
  let ys = 0; for (let i = 0; i < n; i += Math.max(1, Math.floor(n / 64))) ys += A[i * 6 + 1]; const alt = ys / Math.min(n, 64);
  const E = e103Look(lat, lon, alt); E.palm = e103Palm(lat, lon); const job = { t, g, A, meta, gen, n, i: 0, E, lv: e103Lv(), PL: plantParts(), far: new Map(), R: mulberry32(strHash('e103:' + t.key)), dead: false };
  job.add = partAdder(job.PL); t.e103Job = job; (EA.e103Q || (EA.e103Q = [])).push(job); }
function e103Step(EA, ms) { const Q = EA.e103Q; if (!Q || !Q.length) return; const t0 = performance.now();
  while (Q.length && performance.now() - t0 < ms) { const J = Q[0]; if (J.dead) { Q.shift(); continue; }
    const end = Math.min(J.n, J.i + 24); for (; J.i < end; J.i++) e103Tree(J, J.i);
    if (J.i >= J.n) { Q.shift(); try { e103Finish(EA, J); } catch (e) { console.warn('e103', e); } } } }
const e103U = (h, k) => { const v = Math.sin(h * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
function e103Tree(J, i) {
  const A = J.A, M = J.meta, o = i * 6, x = A[o], y = A[o + 1], z = A[o + 2], h = A[o + 5], q = i * 5, code = M[q], cx = code & 7, lt = (code >> 3) & 3, cy = (code >> 5) & 3, gi = M[q + 1], Hm = M[q + 2] / 10, cd = M[q + 3] / 10, rd = M[q + 4];
  const u = e103U(h, 1), u2 = e103U(h, 2), g = gi > 0 ? J.gen[gi - 1] : '', E = J.E, sp = e103Kind(E, cx, lt, cy, g, Hm, u); if (!SPECIES[sp]) return;
  const shrub = SHRUB.has(sp); let H = shrub ? 0.7 + 1.0 * u2 : cx === 3 ? 9 + 9 * u2 : cx === 4 ? 5 + 6 * u2 : cx === 5 ? 6 + 5 * u2 : 7 + 8 * u2, sc = 1;
  if (!shrub && Hm > 1) { const fit = rw82Fit(sp, E); H = clamp(Math.min(45, Hm) / fit.hk, 1, 70); if (cd > 0.5) sc = clamp(cd / 2 / (fit.rk * H), 0.55, 1.8); }
  if (rd <= J.lv.full || shrub) { growTree(sp, rw82Scaled(J.add, x, z, sc, 1), { x, y: y - 0.25, z, H, R: J.R, E, snow: 0 }); return; }
  // (deeper in: the far woods' shape of its kind, as tall as it grows)
  const ft = FAR_TREE[sp] || FAR_TREE.broadleaf, top = (Hm > 1 ? Math.min(45, Hm) : H * rw82Fit(sp, E).hk);
  let L = J.far.get(sp); if (!L) J.far.set(sp, L = []); L.push({ x, y: y - 0.1, z, k: top / ft[1], ry: u * 6.283, c: new THREE.Color(1, 1, 1).multiplyScalar(0.9 + 0.2 * u2) }); }
// (the pools: each of the parts grown in full, and each species' far shape)
function e103Finish(EA, J) { if (J.dead || !J.t.g) return; const G0 = plantGeos(), pools = [], t = J.t;
  for (const k of PLANT_PARTS) { const L = J.PL[k]; if (!L || !L.length) continue; const P = e103Pool(t, J.g, G0[k], e103Mat(k), L, (d, it) => { d.position.set(it.x, it.y, it.z); d.rotation.set(it.rx, it.ry, it.rz, 'YXZ'); d.scale.set(it.sx, it.sy, it.sz); }, G0[k + 'Lo'], J.lv.dmax); if (P) pools.push(P); }
  for (const [sp, L] of J.far) { const P = e103Pool(t, J.g, e103FarGeo(sp, J.E, false), e103FarMat(), L, (d, it) => { d.position.set(it.x, it.y, it.z); d.rotation.set(0, it.ry, 0); d.scale.set(it.k, it.k, it.k); }, e103FarGeo(sp, J.E, true), J.lv.dmax); if (P) pools.push(P); }
  t.e103 = { pools }; t.e103Job = null; J.PL = null; J.far = null; }
// (a pool of one geometry for a square: as a stage's (InstPool.make), its places in the world's frame - the square's own
// kept, to place it again when the Earth's frame is moved (e103Place))
function e103Pool(t, g, geo, mat, list, setup, lo, dmax) {
  const n = list.length; if (!n) return null; const d = E103.dummy || (E103.dummy = new THREE.Object3D()), Mf = new Float32Array(n * 16), XL = new Float32Array(n * 3), X3 = new Float32Array(n * 3), SS = new Float32Array(n), s = 1 / (t.isc || 1); let sc = 1;
  for (let k = 0; k < n; k++) { setup(d, list[k]); d.updateMatrix(); Mf.set(d.matrix.elements, k * 16); XL[k * 3] = d.position.x; XL[k * 3 + 1] = d.position.y; XL[k * 3 + 2] = d.position.z; X3[k * 3] = t.px + d.position.x * s; X3[k * 3 + 1] = d.position.y; X3[k * 3 + 2] = t.pz + d.position.z * s;
    const m = Math.max(Math.abs(d.scale.x), Math.abs(d.scale.y), Math.abs(d.scale.z)); SS[k] = m; if (m > sc) sc = m; }
  if (!geo.boundingSphere) geo.computeBoundingSphere(); const gr0 = geo.boundingSphere.radius + geo.boundingSphere.center.length(), gr = gr0 * sc, cells = new Map();
  for (let k = 0; k < n; k++) { const key = Math.floor(X3[k * 3] / 250) + ',' + Math.floor(X3[k * 3 + 2] / 250); let a = cells.get(key); if (!a) cells.set(key, a = []); a.push(k); }
  const P = InstPool.make(g, geo, mat, list, Mf, X3, SS, gr0 * s, gr * s, cells, lo); P.dmax = dmax; P.e103 = { XL, SS, gr0 }; stagePools.push(P); return P; }
// (a square placed again - the Earth's frame moved under the car: its pools' places in the world's frame anew)
function e103Place(t) { if (!t.e103) return; const s = 1 / (t.isc || 1);
  for (const P of t.e103.pools) { const { XL, SS, gr0 } = P.e103, X = P.X, n = P.n;
    for (let k = 0; k < n; k++) { X[k * 4] = t.px + XL[k * 3] * s; X[k * 4 + 1] = XL[k * 3 + 1]; X[k * 4 + 2] = t.pz + XL[k * 3 + 2] * s; X[k * 4 + 3] = gr0 * SS[k] * s; if (P.st[k]) InstPool.state(P, k, 0); }
    for (const c of P.cells) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9, rm = 0; for (const k of c.ids) { const x = X[k * 4], y = X[k * 4 + 1], z = X[k * 4 + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; if (X[k * 4 + 3] > rm) rm = X[k * 4 + 3]; }
      c.s.center.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); c.s.radius = Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2 + rm; const R = { X, n: c.ids.length }; cullSubs(R, c.ids); c.sub = R.sub; c.live = false; } } }
// (a square gone: its growing stopped, its pools out of the frame's list and their buffers freed)
function e103Drop(t) { if (t.e103Job) { t.e103Job.dead = true; t.e103Job = null; } if (!t.e103) return; const S = new Set(t.e103.pools);
  for (let i = stagePools.length - 1; i >= 0; i--) if (S.has(stagePools[i])) stagePools.splice(i, 1);
  for (const P of t.e103.pools) { for (const Sx of [P.hi, P.lo]) if (Sx && Sx.m && Sx.m.parent) Sx.m.parent.remove(Sx.m); InstPool.dispose(P); } t.e103 = null; }
