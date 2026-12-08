// ==== ROUND 82: THE MAP'S PLANTS WHERE THEY GROW ====
// On a real course (the game's own and every one the map editor makes) what grows is what the map says grows: each tree
// the map has where it stands, of its species, as tall and as wide as the map gives it; each row of trees along its
// line; each orchard's trees in rows of the fruit it grows, each vineyard's vines in rows, the way the plot runs; and
// the woods and scrub the map outlines filled out to the far woods (round 46's planting reached only some 32 m from the
// road, where the field's search for the nearest road point ends), each tree of the kind the map tags its wood with -
// needles or broad leaves, evergreen or deciduous, its genus or species - else of the country's own woods.
// (each kind's leaves: N evergreen needles, L needles dropped in winter (a larch), B broad leaves dropped, E broad leaves
// kept, P a palm's, a fern's, a cactus's)
const RW82_LEAF = { spruce: 'N', pine: 'N', scots: 'N', maritime: 'N', radiata: 'N', aleppo: 'N', umbrella: 'N', cypress: 'N', cedar: 'N', larch: 'L',
  birch: 'B', broadleaf: 'B', chestnut: 'B', maple: 'B', fruit: 'B', poplar: 'B', mesquite: 'B', holm: 'E', olive: 'E', corkoak: 'E', gum: 'E', gumwhite: 'E', acacia: 'E', fever: 'E', molle: 'E',
  cabbage: 'P', euphorbia: 'P', cactus: 'P', yucca: 'P', grasstree: 'P', fern: 'P', bamboo: 'P' };
// (the map's genus, or genus and species, to the kind drawn for it)
const RW82_TAXA = { picea: 'spruce', abies: 'spruce', pseudotsuga: 'spruce', tsuga: 'spruce', pinus: 'pine', 'pinus sylvestris': 'scots', 'pinus densiflora': 'scots', 'pinus pinaster': 'maritime', 'pinus halepensis': 'aleppo', 'pinus brutia': 'aleppo',
  'pinus pinea': 'umbrella', 'pinus radiata': 'radiata', larix: 'larch', metasequoia: 'larch', taxodium: 'larch', cedrus: 'cedar', cryptomeria: 'cedar', sequoia: 'cedar', sequoiadendron: 'cedar', chamaecyparis: 'cypress', cupressus: 'cypress',
  thuja: 'cypress', juniperus: 'cypress', taxus: 'cypress', xanthocyparis: 'cypress', betula: 'birch', quercus: 'broadleaf', 'quercus ilex': 'holm', 'quercus rotundifolia': 'holm', 'quercus coccifera': 'holm', 'quercus agrifolia': 'holm', 'quercus virginiana': 'holm',
  'quercus suber': 'corkoak', fagus: 'broadleaf', carpinus: 'broadleaf', castanea: 'chestnut', aesculus: 'chestnut', acer: 'maple', liquidambar: 'maple', populus: 'poplar', salix: 'poplar', alnus: 'birch', platanus: 'broadleaf', tilia: 'broadleaf',
  fraxinus: 'broadleaf', ulmus: 'broadleaf', zelkova: 'broadleaf', juglans: 'broadleaf', robinia: 'broadleaf', gleditsia: 'broadleaf', celtis: 'broadleaf', ginkgo: 'broadleaf', magnolia: 'broadleaf', liriodendron: 'broadleaf', sophora: 'broadleaf', styphnolobium: 'broadleaf',
  prunus: 'fruit', malus: 'fruit', pyrus: 'fruit', sorbus: 'fruit', crataegus: 'fruit', citrus: 'fruit', ficus: 'broadleaf', olea: 'olive', ceratonia: 'olive', eucalyptus: 'gum', corymbia: 'gumwhite', melaleuca: 'gumwhite', acacia: 'acacia', vachellia: 'acacia',
  schinus: 'molle', prosopis: 'mesquite', phoenix: 'cabbage', washingtonia: 'cabbage', trachycarpus: 'cabbage', cocos: 'cabbage', cordyline: 'cabbage', chamaerops: 'cabbage', syagrus: 'cabbage', roystonea: 'cabbage', butia: 'cabbage', jubaea: 'cabbage' };
// (an orchard's trees, as the map's trees=* names them: the kind drawn, rows and spacing along them (m), height (m))
const RW82_ORCH = { apple_trees: ['fruit', 4.5, 3.5, 4.5], pear_trees: ['fruit', 4.5, 3.5, 5], cherry_trees: ['fruit', 5.5, 4.5, 6], plum_trees: ['fruit', 5, 4, 5], peach_trees: ['fruit', 5, 4, 4], apricot_trees: ['fruit', 5.5, 4.5, 5],
  orange_trees: ['fruit', 6, 4.5, 5], lemon_trees: ['fruit', 6, 4.5, 4.5], citrus_trees: ['fruit', 6, 4.5, 4.5], olive_trees: ['olive', 7, 6, 6], almond_trees: ['fruit', 7, 6, 6], walnut_trees: ['broadleaf', 9, 8, 12], hazel_plants: ['fruit', 5, 4, 4],
  chestnut_trees: ['chestnut', 9, 8, 12], oil_palms: ['cabbage', 9, 8, 9], coconut_palms: ['cabbage', 9, 9, 14], date_palms: ['cabbage', 9, 8, 10], avocado_trees: ['broadleaf', 7, 6, 7], mango_trees: ['broadleaf', 9, 8, 9] };
// (how tall each kind grows at most: a taller tree the map gives is another kind of its leaf)
const RW82_HMAX = { olive: 12, fruit: 11, umbrella: 26, aleppo: 24, holm: 22, corkoak: 18, molle: 15, acacia: 18, fever: 22, mesquite: 12, cypress: 32, birch: 30, maple: 30 };
// (the share of the woods' trees planted out past 32 m from the road, by how far out and the graphics setting: on a real
// course the far woods' stands take over from 85 m, all theirs from 150 m)
function rw82Thin(nd) { return (nd <= 40 ? 0.85 : nd <= 85 ? 0.55 : 0.2) * (Gfx.level === 'high' ? 1 : Gfx.level === 'medium' ? 0.75 : Gfx.level === 'low' ? 0.55 : 0.4); }
// the map's woods with their tags, indexed in cells of 64 m (built once a stage): what the map says grows at a point
function rw82VgIndex(C) {
  if (C._vgi !== undefined) return C._vgi; const V = C.vg; let I = null;
  if (V && V.length) { const H = new Map(), S = 64; V.forEach((A, i) => { for (const [X, Z] of A.o) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < X.length; k++) { x0 = Math.min(x0, X[k]); x1 = Math.max(x1, X[k]); z0 = Math.min(z0, Z[k]); z1 = Math.max(z1, Z[k]); }
      for (let a = Math.floor(x0 / S); a <= Math.floor(x1 / S); a++) for (let b = Math.floor(z0 / S); b <= Math.floor(z1 / S); b++) { const key = a + ',' + b; (H.get(key) || H.set(key, []).get(key)).push(i); } } }); I = { H, S }; }
  Object.defineProperty(C, '_vgi', { value: I, enumerable: false, writable: true, configurable: true }); return I;
}
function rw82InRing(x, z, X, Z) { let c = false; for (let k = 0, j = X.length - 1; k < X.length; j = k++) if ((Z[k] > z) !== (Z[j] > z) && x < (X[j] - X[k]) * (z - Z[k]) / (Z[j] - Z[k]) + X[k]) c = !c; return c; }
function rw82VgAt(C, x, z) {
  const I = rw82VgIndex(C); if (!I) return null; const L = I.H.get(Math.floor(x / I.S) + ',' + Math.floor(z / I.S)); if (!L) return null;
  for (let q = L.length - 1; q >= 0; q--) { const A = C.vg[L[q]]; if (A.o.some(([X, Z]) => rw82InRing(x, z, X, Z)) && !(A.in || []).some(([X, Z]) => rw82InRing(x, z, X, Z))) return A; }
  return null;
}
// the kind of a tree from what the map says of it (its genus or species; its leaf type and cycle) among the country's
// trees (its woods' first in the woods, its open country's first out of them), tall enough for its height; null when
// the map says nothing (the country's own mix then, as before)
function rw82Kind(F, info, h, wooded, u) {
  if (!info) return null; const ok = sp => SPECIES[sp] && !SHRUB.has(sp);
  if (info.g) { const g = info.g, sp = RW82_TAXA[g] || RW82_TAXA[g.split(' ')[0]]; if (sp && ok(sp)) {
    // (the genus alone, for a pine: the country's own pine where it has one)
    if (sp === 'pine' && !RW82_TAXA[g]) { const own = ['scots', 'pine', 'maritime', 'aleppo', 'umbrella', 'radiata'].filter(s => F.forest.some(e => e[0] === s) || F.open.some(e => e[0] === s)); if (own.length) return own[Math.floor(u * own.length) % own.length]; }
    if (sp === 'broadleaf' && g === 'quercus' && info.cy === 'e') return ok('holm') ? 'holm' : sp; return sp; } }
  const lt = info.lt || '', cy = info.cy || ''; if (!lt && !cy) return null;
  const want = cy === 'e' ? (lt === 'n' ? 'N' : lt === 'b' ? 'E' : 'NE') : cy === 'd' ? (lt === 'n' ? 'L' : lt === 'b' ? 'B' : 'BL') : (lt === 'n' ? 'NL' : lt === 'b' ? 'BE' : 'NLBE');
  const lists = wooded ? [F.forest, F.open] : [F.open, F.forest];
  for (const tall of [true, false]) for (const L of lists) {
    const W = L.filter(e => ok(e[0]) && RW82_LEAF[e[0]] && want.includes(RW82_LEAF[e[0]]) && (!tall || !h || (RW82_HMAX[e[0]] || 60) >= h * 0.8)); if (!W.length) continue;
    let tot = 0; for (const e of W) tot += e[1]; let v = u * tot; for (const e of W) { v -= e[1]; if (v <= 0) return e[0]; } return W[W.length - 1][0]; }
  const fb = { N: 'spruce', L: 'larch', B: 'broadleaf', E: 'holm' }; return fb[want[0]] || null;
}
// (how tall each kind stands and how wide its crown and trunk are for the height asked of it (H): measured off its own
// parts once a season)
const _rw82Fit = {};
function rw82Fit(sp, E) {
  const key = sp + ':' + (E.season || '') + (E.dry ? 'd' : ''); if (_rw82Fit[key]) return _rw82Fit[key]; let top = 0, rad = 0, tk = 0;
  for (let s = 0; s < 6; s++) { const parts = []; tk += +SPECIES[sp]((...p) => parts.push(p), { x: 0, y: 0, z: 0, H: 10, R: mulberry32(9001 + s * 77), E, snow: 0 }) || 0;
    let t = 0, r = 0; for (const p of parts) { const [k, x, y, z, sx, sy, sz, , rx] = p; t = Math.max(t, k === 'blob' || k === 'twig' ? y + sy : y + sy * Math.cos(rx || 0)); if (k !== 'trunk') r = Math.max(r, Math.hypot(x, z) + Math.max(sx, sz)); }
    top += t; rad += r; }
  return _rw82Fit[key] = { hk: Math.max(0.3, top / 60), rk: Math.max(0.05, rad / 60), tk: Math.max(0.005, tk / 60) };
}
// a part adder drawing a crown s times as wide about the trunk at (x0, z0), and the trunk w times as thick
function rw82Scaled(A, x0, z0, s, w) {
  w = w || 1; if (Math.abs(s - 1) < 0.04 && Math.abs(w - 1) < 0.04) return A;
  return (k, x, y, z, sx, sy, sz, ry, rx, rz, c) => { if (k === 'trunk' && !((rx || 0) > 0.25)) return A(k, x, y, z, sx * w, sy, sz * w, ry, rx, rz, c);
    if (k === 'trunk') return A(k, x0 + (x - x0) * s, y, z0 + (z - z0) * s, sx * w, sy * s, sz * w, ry, rx, rz, c);
    return A(k, x0 + (x - x0) * s, y, z0 + (z - z0) * s, sx * s, sy, sz * s, ry, rx, rz, c); };
}
// one tree the map has (or of a row or an orchard it has): grown where it stands as the map gives it - its height (m),
// its crown's width (m), its trunk's girth (m; or cm, as some mappers write it) - and solid within a car's reach.
// Returns its trunk's reach, or -1.
function rw82Grow(ctx, sp, x, z, o) {
  const { T, E, A, gY, snowy } = ctx; if (!SPECIES[sp]) return -1; const fit = rw82Fit(sp, E), R = o.R;
  const h = o.h > 1 ? Math.min(45, o.h) : o.hd || 10, Hp = clamp(h / fit.hk, 1, 70);
  const s = o.cd > 0.5 ? clamp(o.cd / 2 / (fit.rk * Hp), 0.55, 1.8) : 1, cf = o.cf > 0 ? (o.cf > 15 ? o.cf / 100 : o.cf) : 0, w = cf > 0.05 ? clamp(cf / (2 * Math.PI) / (fit.tk * Hp), 0.5, 2.5) : 1;
  const y = gY(x, z), reach = (growTree(sp, rw82Scaled(A, x, z, s, w), { x, y, z, H: Hp, R, E, snow: snowy ? snowy(x, y, z) : 0 }) || 0) * w;
  const g = T.fieldAt(x, z); if (reach > 0 && g && g.np && !g.np.spur && g.np.i >= 0 && g.nd < g.np.w / 2 + 11.5) { const i = g.np.i; (T.colAt[i] || (T.colAt[i] = [])).push({ i, x, z, r: Math.max(0.2, reach * 1.1), kind: 'tree' }); }
  return reach;
}
// (a tree over the road's edge - an avenue's, or one the map puts a metre off - set back to the verge it stands on;
// null if it cannot stand there)
function rw82Verge(T, x, z, clear, r) {
  if (clear(x, z, r)) return [x, z]; const f = T.fieldAt(x, z), p = f && f.np; if (!p || p.spur || !(f.nd > 0.3)) return null;
  const lim = p.w / 2 + (p.rwclr || 0) + r + 0.15; if (f.nd >= lim || lim - f.nd > 2.6) return null; const L = lim / f.nd, nx = p.x + (x - p.x) * L, nz = p.z + (z - p.z) * L; return clear(nx, nz, r) ? [nx, nz] : null;
}
// (a field of distances from the course's line, 10 m apart out to 220 m past it, by two chamfer sweeps; beyond it 1e9)
function rw82DistField(T) {
  const P = T.pts, C = 10, M = 230; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of P) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
  x0 -= M; z0 -= M; x1 += M; z1 += M; const nx = Math.ceil((x1 - x0) / C) + 1, nz = Math.ceil((z1 - z0) / C) + 1, D = new Float32Array(nx * nz).fill(1e9), d1 = C, d2 = C * Math.SQRT2;
  for (let i = 0; i < P.length; i++) { const q = Math.round((P[i].x - x0) / C), r = Math.round((P[i].z - z0) / C); if (q >= 0 && r >= 0 && q < nx && r < nz) D[r * nx + q] = 0; }
  for (let j = 1; j < nz; j++) for (let i = 1; i < nx - 1; i++) { const k = j * nx + i; D[k] = Math.min(D[k], D[k - 1] + d1, D[k - nx] + d1, D[k - nx - 1] + d2, D[k - nx + 1] + d2); }
  for (let j = nz - 2; j >= 0; j--) for (let i = nx - 2; i >= 1; i--) { const k = j * nx + i; D[k] = Math.min(D[k], D[k + 1] + d1, D[k + nx] + d1, D[k + nx + 1] + d2, D[k + nx - 1] + d2); }
  return (x, z) => { const fx = (x - x0) / C, fz = (z - z0) / C; if (!(fx >= 0 && fz >= 0 && fx < nx - 1 && fz < nz - 1)) return 1e9; const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * nx + i;
    return (D[k] * (1 - u) + D[k + 1] * u) * (1 - v) + (D[k + nx] * (1 - u) + D[k + nx + 1] * u) * v; };
}
// the map's own trees, rows, orchards and vineyards (from rwLines: its clear(), its line drawer, its random)
function rw82MapPlants(ctx, H, clear) {
  const { T, E } = ctx, C = T.real, F = E.flora, R = H.R, st = { trees: 0, rows: 0, rowTrees: 0, orch: 0, orchTrees: 0, vine: 0, vineRows: 0 };
  const u = (x, z) => ((Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1 + 1) % 1;
  const kindOf = (info, h, x, z, open) => rw82Kind(F, info, h, !open, u(x, z)) || rw82Kind(F, rw82VgAt(C, x, z), h, !open, u(x, z)) || pickW(open && F.open && F.open.length ? F.open : F.forest, R);
  const placed = new SHash(20), near = (x, z, r) => { let hit = false; placed.query(x, z, r, q => { if (Math.hypot(q.x - x, q.z - z) < r) hit = true; }); return hit; };
  // (the map's trees: its tagged ones where the pack has them, else round 59's points)
  const lone = C.tr || (C.pt || []).filter(q => q.k === 'tree').map(q => ({ x: q.x, z: q.z, h: q.h }));
  for (const q of lone) { const at = rw82Verge(T, q.x, q.z, clear, 0.9); if (!at) continue;
    if (q.sh) { const sp = pickW(F.shrubs && F.shrubs.length ? F.shrubs : [['box', 1]], R); if (sp && SPECIES[sp]) { growTree(sp, ctx.A, { x: at[0], y: ctx.gY(at[0], at[1]), z: at[1], H: q.h > 0.3 ? q.h : 1, R, E }); st.shrubs = (st.shrubs || 0) + 1; } continue; } // (a shrub the map has)
    const sp = kindOf(q, q.h, q.x, q.z, true); if (!sp) continue;
    if (rw82Grow(ctx, sp, at[0], at[1], { h: q.h, hd: 7 + 6 * u(q.x, q.z), cd: q.cd, cf: q.cf, R }) >= 0) { st.trees++; placed.add(at[0], at[1], { x: at[0], z: at[1] }); H.keep.add(at[0], at[1], { x: at[0], z: at[1], r: 1.5 }); } }
  // (each row of trees: one every few metres along it - closer for poplars and fruit - none where the map has one of its trees)
  const rows = C.trw || (C.bar || []).filter(w => w.k === 'trees').map(w => ({ x: w.x, z: w.z, h: w.h }));
  for (const w of rows) { const sp0 = kindOf(w, w.h, w.x[0], w.z[0], true); if (!sp0) continue; const gap = sp0 === 'poplar' || sp0 === 'cypress' ? 6 : sp0 === 'fruit' ? 5 : 8; st.rows++;
    for (let k = 0; k + 1 < w.x.length; k++) { const L = Math.hypot(w.x[k + 1] - w.x[k], w.z[k + 1] - w.z[k]), n = Math.max(1, Math.round(L / gap));
      for (let j = (k ? 1 : 0); j <= n; j++) { const x = w.x[k] + (w.x[k + 1] - w.x[k]) * j / n, z = w.z[k] + (w.z[k + 1] - w.z[k]) * j / n; if (near(x, z, gap * 0.6)) continue; const at = rw82Verge(T, x, z, clear, 0.9); if (!at) continue;
        if (rw82Grow(ctx, sp0, at[0], at[1], { h: w.h, hd: 9 + 5 * u(x, z), R }) >= 0) { st.rowTrees++; placed.add(at[0], at[1], { x: at[0], z: at[1] }); H.keep.add(at[0], at[1], { x: at[0], z: at[1], r: 1.5 }); } } } }
  // (orchards and vineyards near enough the course to be seen: in rows the way the plot runs - along its longest side;
  // how far each point is from the course read off a field of distances 10 m apart, worked out once, the road's own
  // search asked only near it)
  const dRoad = rw82DistField(T);
  for (const A of C.lc || []) { const isO = A.k === 'orchard', isV = A.k === 'vineyard'; if (!isO && !isV) continue;
    for (const [X, Z] of A.o) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < X.length; k++) { x0 = Math.min(x0, X[k]); x1 = Math.max(x1, X[k]); z0 = Math.min(z0, Z[k]); z1 = Math.max(z1, Z[k]); }
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; if (dRoad(cx, cz) > 120 + Math.hypot(x1 - x0, z1 - z0) / 2) continue;
      const tag = rw82VgAt(C, cx, cz), spec = isO ? (tag && RW82_ORCH[(tag.tr || '').split(';')[0]]) || (tag && tag.nu ? ['broadleaf', 3, 2.5, 2.5] : ['fruit', 5, 4, 4.5]) : null;
      let best = 0, ang = 0; for (let k = 0; k < X.length; k++) { const j = (k + 1) % X.length, L = Math.hypot(X[j] - X[k], Z[j] - Z[k]); if (L > best) { best = L; ang = Math.atan2(Z[j] - Z[k], X[j] - X[k]); } }
      const ca = Math.cos(ang), sa = Math.sin(ang); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
      for (let k = 0; k < X.length; k++) { const uu = X[k] * ca + Z[k] * sa, vv = -X[k] * sa + Z[k] * ca; u0 = Math.min(u0, uu); u1 = Math.max(u1, uu); v0 = Math.min(v0, vv); v1 = Math.max(v1, vv); }
      const Wd = (uu, vv) => [uu * ca - vv * sa, uu * sa + vv * ca], inside = (x, z) => rw82InRing(x, z, X, Z) && !(A.in || []).some(([XI, ZI]) => rw82InRing(x, z, XI, ZI));
      if (isO) { st.orch++; const [sp, rowW, gapT, ht] = spec; if (!SPECIES[sp]) continue;
        for (let vv = v0 + rowW / 2; vv < v1; vv += rowW) for (let uu = u0 + gapT / 2; uu < u1; uu += gapT) { const [x, z] = Wd(uu, vv); if (!inside(x, z)) continue; const dr = dRoad(x, z); if (dr > 120 || near(x, z, 1.5) || (dr < 30 && !clear(x, z, 1))) continue; // (only near the road can a tree be in its way)
          if (rw82Grow(ctx, sp, x, z, { h: ht * (0.85 + 0.3 * u(x, z)), R }) >= 0) { st.orchTrees++; H.keep.add(x, z, { x, z, r: 1.2 }); } } }
      else { st.vine++; const vc = new THREE.Color(E.vineLeaf ? E.vineLeaf[Math.floor(u(cx, cz) * E.vineLeaf.length) % E.vineLeaf.length] : '#6e8a3e');
        for (let vv = v0 + 1.2; vv < v1; vv += 2.4) { let run = []; const flush = () => { if (run.length > 1) { H.lineAlong(run, 'vine', vc, true); st.vineRows++; } run = []; };
          for (let uu = u0 + 1; uu <= u1; uu += 6) { const [x, z] = Wd(uu, vv); let ok = inside(x, z); if (ok) { const dr = dRoad(x, z); ok = dr < 120 && (dr >= 30 || clear(x, z, 1)); } if (ok) run.push({ x, z }); else flush(); } flush(); } } } }
  return st;
}
