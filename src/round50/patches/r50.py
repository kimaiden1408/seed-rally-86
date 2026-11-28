# Round 50: every road as wide as it is on the ground. Where a national survey measures a road (France's IGN BD TOPO,
# Wallonia's PICC, the Netherlands' BGT, Japan's GSI Fundamental Geospatial Data) or the map draws its surface as an
# area, the course's roads and the network's are laid as wide as those say, reading by reading along each road; the
# survey's lane count where the map gives none; the side roads and the network's ribbons at their measured widths, their
# lines spread across them as they widen and narrow. The pack builder fetches the survey for the course's country and
# keeps each road's readings and its parts' tags. Applied to the round 49 builds. Each replacement must match exactly
# the stated number of times.
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
T50 = lambda f: open(os.path.join(HERE, 't50', f), encoding='utf-8').read()
def patch(path, stamp_old, stamp_new):
    s = open(path, encoding='utf-8').read()
    n_ok = 0
    def rep(old, new, n=1):
        nonlocal s, n_ok
        c = s.count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:90]!r}, found {c}')
        s = s.replace(old, new); n_ok += 1
    def cut(start, end, new):
        nonlocal s, n_ok
        a = s.find(start)
        if a < 0 or s.count(start) != 1: raise SystemExit(f'{path}: cut start {start[:80]!r} found {s.count(start)}')
        b = s.find(end, a)
        if b < 0: raise SystemExit(f'{path}: cut end {end[:80]!r} not found')
        s = s[:a] + new + s[b:]; n_ok += 1
    rep(f"const SR86_BUILD = '{stamp_old}';", f"const SR86_BUILD = '{stamp_new}';")
    # (pages that lay real roads at their surveyed widths race only each other)
    rep("const MP_V = 10,", "const MP_V = 11,")
    # ---- the surveys (rw_survey), before the real course's laying out ----
    rep("// ---- laying a real course (see layStage) ----", T50('rw_survey.js') + "\n// ---- laying a real course (see layStage) ----")
    # ---- the survey's lane count where the map gives none ----
    rep("const hw = (t.highway || 'road').replace('_link', ''), ln = parseInt(t.lanes, 10), one = t.oneway === 'yes'",
        "const hw = (t.highway || 'road').replace('_link', ''), ln = parseInt(t.lanes || t['sv:lanes'], 10), one = t.oneway === 'yes'")
    rep("let n = num(t.lanes), f = num(t['lanes:forward'])", "let n = num(t.lanes || t['sv:lanes']), f = num(t['lanes:forward'])")
    # ---- the course as wide as it is measured, where it is (rw_survey: rwSvCourse, rwSvWidths) ----
    rep("  const n = CL.n, pts = K.pts, Ws = rwEaseW(CL, tagsAt, wAt, closed), Wl = rwEaseW(CL, tagsAt, v => Math.min(wAt(v), rwLanesOf(tagsAt(v), narrow).W), closed);",
        "  // (round 50: where a survey or the map's outline measures the road and the map gives no width, as wide as it is -\n"
        "  // its paved width and its painted one: see rw_survey)\n"
        "  const SV = rwSvCourse(C, CL), WsM = new Float32Array(CL.n), WlM = new Float32Array(CL.n);\n"
        "  for (let m = 0; m < CL.n; m++) if (SV.W[m] > 0) { const t = tagsAt(CL.v[m]); if ((t.highway || '') === 'raceway' || t.width || t['width:carriageway']) continue; const o = rwSvWidths(t, SV.W[m], SV.kk[m]); WsM[m] = clamp(o.w, 2.6, 30); WlM[m] = Math.min(WsM[m], o.wl); }\n"
        "  K.svN = SV.any;\n"
        "  const n = CL.n, pts = K.pts, Ws = rwEaseW(CL, tagsAt, wAt, closed, WsM), Wl = rwEaseW(CL, tagsAt, v => Math.min(wAt(v), rwLanesOf(tagsAt(v), narrow).W), closed, WlM);")
    rep("function rwEaseW(CL, tagsAt, wAt, closed) {", "function rwEaseW(CL, tagsAt, wAt, closed, wM) {")
    rep("  for (let m = 0; m < n; m++) { const t = tagsAt(CL.v[m]); W[m] = wAt(CL.v[m]); R[m] = rwTaperR(t);",
        "  for (let m = 0; m < n; m++) { const t = tagsAt(CL.v[m]); W[m] = wM && wM[m] > 0 ? wM[m] : wAt(CL.v[m]); R[m] = rwTaperR(t);")
    rep("tg[m] = t.width || t['width:carriageway'] ? 1 : 0; }", "tg[m] = t.width || t['width:carriageway'] || (wM && wM[m] > 0) ? 1 : 0; }")
    rep("fixed[m] = firm[m] || t.width || t['width:carriageway'] || (t.highway || '') === 'raceway' ? 1 : 0; }",
        "fixed[m] = firm[m] || t.width || t['width:carriageway'] || (t.highway || '') === 'raceway' || (wM && wM[m] > 0) ? 1 : 0; }")
    # ---- a side road as wide as it is measured just off the course ----
    rep("    const sw = Math.min(rwWidthOf(t, K.narrow), p.w), srf = rwSurfOf(t, K.gravelC, K.snow), sp = [];",
        "    const svw = t.width || t['width:carriageway'] ? 0 : rwSvSpurW(W, J.at, d), sw = Math.min(svw > 0 ? rwSvWidths(t, svw, W.sv.m === 'kk').w : rwWidthOf(t, K.narrow), p.w), srf = rwSurfOf(t, K.gravelC, K.snow), sp = [];")
    # ---- the network's roads as wide as they are measured, their lines spread across them (rw_net) ----
    cut("function rwNetRibbon(gY, L, w, lift, skip, step, mk) {", "// (the lane tags a pack keeps of its ways", T50('rw_net.js'))
    # ---- the builder: the map's road outlines, the survey, each road's parts' tags ----
    rep("    const t = {}; for (const k of ['highway', 'surface', 'width', 'lanes', 'oneway', 'junction', 'bridge', 'tunnel', 'covered', 'layer', 'tracktype', 'smoothness', 'name', 'ref', 'maxspeed', 'lit', 'sidewalk', 'cutting', 'embankment', 'access', 'service', 'width:carriageway'].concat(RW_TAGS48, ['raceway', 'sport', 'est_width']))",
        "    const t = {}; for (const k of ['highway', 'surface', 'width', 'lanes', 'oneway', 'junction', 'bridge', 'tunnel', 'covered', 'layer', 'tracktype', 'smoothness', 'name', 'ref', 'maxspeed', 'lit', 'sidewalk', 'cutting', 'embankment', 'access', 'service', 'width:carriageway'].concat(RW_TAGS48, ['raceway', 'sport', 'est_width'], RW_TAGS50))")
    rep("  for (const el of els.values()) { const t = el.tags || {};\n",
        "  const AH = []; for (const el of els.values()) { const t = el.tags || {};\n"
        "    if (t['area:highway'] && el.type === 'way' && el.geometry && el.geometry.length > 3 && RW_SVCARS.test(t['area:highway'])) AH.push([el.geometry.map(p => [p.lat, p.lon])]); // (the map's outline of a road's surface: see rw_survey)\n")
    rep("  // the sea: the map's coastline in each box the map was fetched in",
        "  // each road's width from the country's survey and the map's own outlines of road surfaces (see rw_survey)\n"
        "  let SVS = null; try { SVS = await rwSurveyPack({ o, cc, r: { x: RX, z: RZ }, ways, net }, F, f => say('survey', f), AH); } catch (e) { SVS = null; }\n"
        "  // the sea: the map's coastline in each box the map was fetched in")
    rep("    src: 'map: OpenStreetMap contributors (ODbL); heights: Mapterhorn, AWS Terrain Tiles', len: Math.round(len) };",
        "    sv: SVS ? { s: SVS.src, km: SVS.km, kmW: SVS.kmW, ah: SVS.ah } : undefined,\n"
        "    src: 'map: OpenStreetMap contributors (ODbL); heights: Mapterhorn, AWS Terrain Tiles' + (SVS && SVS.kmW > 0 && RW_SVCRED[SVS.src] ? '; ' + RW_SVCRED[SVS.src] : ''), len: Math.round(len) };")
    # ---- the builder's progress: the survey's stretch ----
    rep("const stage = { route: 'Finding the roads', map: 'Fetching the map round the course', land: 'Fetching the land’s heights' }, share = { route: [0, 0.15], map: [0.15, 0.55], land: [0.55, 1] };",
        "const stage = { route: 'Finding the roads', map: 'Fetching the map round the course', survey: 'Measuring the roads’ widths', land: 'Fetching the land’s heights' }, share = { route: [0, 0.15], map: [0.15, 0.5], survey: [0.5, 0.58], land: [0.58, 1] };")
    rep("for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });",
        "{ const K = ['Measuring the roads’ widths… {0}%'], L = { ko: ['도로 폭을 재는 중… {0}%'], ja: ['道路の幅を測っています… {0}%'], zh: ['正在测量道路宽度… {0}%'], es: ['Midiendo el ancho de las carreteras… {0}%'], fr: ['Mesure de la largeur des routes… {0}%'], de: ['Straßenbreiten werden gemessen… {0}%'] };\n"
        "  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K);\n"
        "    for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }\n"
        "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });")
    # ==== each real road laid once, the course a path over them (rw_share) ====
    rep("// ---- laying a real course (see layStage) ----", T50('rw_share.js') + "\n// ---- laying a real course (see layStage) ----")
    rep("  rwRaceRails({ pack: C, pts, cN }); // (a circuit's guard rails where the map has none: see rw_race)",
        "  const SH = rwShare({ pts, grid: K.grid }, cN, kind === 'loop'); // (round 50: a road the course has laid already, driven again or met: see rw_share)\n"
        "  rwRaceRails({ pack: C, pts, cN }); // (a circuit's guard rails where the map has none: see rw_race)")
    rep("  return { CL, kind, iA, iB, cN, ctl, cctl, rng, run, turn };", "  return { CL, kind, iA, iB, cN, ctl, cctl, rng, run, turn, sh: SH };")
    rep("  for (let i = 0; i < N; i++) { pts[i].y = y[i] + (pts[i].dh || 0); pts[i].fi = -1; }",
        "  if (RWL && RWL.sh) rwShareY(pts, y, N, RWL.sh); // (round 50: a road driven again, or met, at its own heights: see rw_share)\n"
        "  for (let i = 0; i < N; i++) { pts[i].y = y[i] + (pts[i].dh || 0); pts[i].fi = -1; }")
    rep("  if (T.ali && res.s >= T.cN) { const c = T.ali[res.s]; if (T.alf[res.s] < 0) { res.s = Math.max(0, c - 1); res.t = 1 - res.t; res.ex = -res.ex; res.ez = -res.ez; } else res.s = Math.min(c, T.cN - 2); }",
        "  if (T.ali && res.s >= T.cN) { const c = T.ali[res.s]; if (T.alf[res.s] < 0) { res.s = Math.max(0, c - 1); res.t = 1 - res.t; res.ex = -res.ex; res.ez = -res.ez; } else res.s = Math.min(c, T.cN - 2); }\n"
        "  if (T.rwShare) rwShareLoc(T, res, x, z); // (round 50: on a road the course laid before, that road: see rw_share)")
    rep("  Object.assign(T, { real: P.pack, rwKind: L.kind,", "  Object.assign(T, { real: P.pack, rwShare: L.sh && L.sh.nAl + L.sh.nX ? 1 : 0, rwKind: L.kind,")
    # (side roads: one each, none from a later pass, none down the course's own road)
    rep("  for (const J of C.jn || []) {", "  const keepJ = rwSpurKeep(C, pts); // (round 50: see rw_share)\n  for (const J of C.jn || []) {")
    rep("    const a = nearIdx(path[0][0], path[0][1]); if (a < 0) continue; const p = pts[a];", "    const a0 = nearIdx(path[0][0], path[0][1]); if (a0 < 0 || !keepJ(J, a0)) continue; const a = pts[a0].rwhide ? pts[a0].rwsh : a0, p = pts[a];")
    rep("K.grid.query(x, z, 12, o => { if (o.i != null && o.i < cN && Math.abs(o.i - a) > 25 && Math.hypot(o.x - x, o.z - z) < pts[o.i].w / 2 + sw / 2 + 1) clash = true; }",
        "K.grid.query(x, z, 12, o => { if (o.i != null && o.i < cN && !pts[o.i].rwhide && Math.abs(o.i - a) > 25 && Math.hypot(o.x - x, o.z - z) < pts[o.i].w / 2 + sw / 2 + 1) clash = true; }")
    # (a bridge, a tunnel, a roundabout the course passes again: one)
    rep("    if (j - i >= 1) { K.feat('bridge', i, j, Object.assign({ rw: 1, hump: 0 }, rwBridgeKind(pts, i, j)));",
        "    if (pts[i].rwhide && pts[j].rwhide) { i = j; continue; } // (round 50: the bridge laid once: see rw_share)\n"
        "    if (j - i >= 1) { K.feat('bridge', i, j, Object.assign({ rw: 1, hump: 0 }, rwBridgeKind(pts, i, j)));")
    rep("if (j - i >= 3) { for (let k = i; k <= j; k++) { pts[k].wall = true; pts[k].tag = pts[k].tag || null; } K.feat('tunnel', i, j, { rw: 1 });",
        "if (j - i >= 3) { for (let k = i; k <= j; k++) { pts[k].wall = true; pts[k].tag = pts[k].tag || null; } if (!(pts[i].rwhide && pts[j].rwhide)) K.feat('tunnel', i, j, { rw: 1 }); // (round 50: a tunnel driven again built once - its hill kept over it either way)")
    rep("for (let i = 0; i < n; i++) { if (pts[i].tag !== 'ring') continue; let j = i; while (j < n - 1 && pts[j + 1].tag === 'ring' && pts[j + 1].rwv === pts[i].rwv) j++;",
        "for (let i = 0; i < n; i++) { if (pts[i].tag !== 'ring') continue; let j = i; while (j < n - 1 && pts[j + 1].tag === 'ring' && pts[j + 1].rwv === pts[i].rwv) j++; if (pts[i].rwhide && pts[j].rwhide) { i = j; continue; }")
    # (drawn once: a later pass's points are not drawn - the road, its lines, its roadside, its rails, posts and poles)
    rep("    rows.push({ s: k * STEP / 2, x: lerp(A.x, B.x, t), z: lerp(A.z, B.z, t), lx: Math.cos(h), lz: -Math.sin(h), w: lerp(A.w, B.w, t), i0, wall: !!(A.wall && B.wall), surf: A.surf });",
        "    rows.push({ s: k * STEP / 2, x: lerp(A.x, B.x, t), z: lerp(A.z, B.z, t), lx: Math.cos(h), lz: -Math.sin(h), w: lerp(A.w, B.w, t), i0, wall: !!(A.wall && B.wall), surf: A.surf, hid: !!(A.rwhide && B.rwhide) });")
    rep("for (let k = 0; k < rows.length - 1; k++) { const ch = chunks[Math.floor(k / RC)] || (chunks[Math.floor(k / RC)] = kinds.map(() => [])); const kk",
        "for (let k = 0; k < rows.length - 1; k++) { const ch = chunks[Math.floor(k / RC)] || (chunks[Math.floor(k / RC)] = kinds.map(() => [])); if (rows[k].hid && rows[k + 1].hid) continue; const kk")
    rep("      for (let k = 0; k < rows.length; k++) { const r = rows[k], p = P[r.i0], ok = r.surf === 'tarmac' && (!r.wall || T.real)",
        "      for (let k = 0; k < rows.length; k++) { const r = rows[k], p = P[r.i0], ok = !r.hid && r.surf === 'tarmac' && (!r.wall || T.real)")
    rep("  const lineOK = i => { const p = P[i]; return p && (p.surf === 'tarmac' || p.surf === 'concrete') && !p.rlNo", "  const lineOK = i => { const p = P[i]; return p && !p.rwhide && (p.surf === 'tarmac' || p.surf === 'concrete') && !p.rlNo")
    rep("    for (let i = 0; i < N - 1; i++) { const L = chunks[Math.floor(i / SC)] || (chunks[Math.floor(i / SC)] = []);",
        "    for (let i = 0; i < N - 1; i++) { const L = chunks[Math.floor(i / SC)] || (chunks[Math.floor(i / SC)] = []); if (P[i].rwhide && P[i + 1].rwhide) continue;")
    rep("      if (P[i].wall || P[i].tag === 'ring' || P[i].tag === 'rbt') continue;", "      if (P[i].wall || P[i].rwhide || P[i].tag === 'ring' || P[i].tag === 'rbt') continue;")
    rep("        if (i < next) continue; const p = P[i]; if (p.wall || p.kerb || skip.has(p.tag)", "        if (i < next) continue; const p = P[i]; if (p.wall || p.rwhide || p.kerb || skip.has(p.tag)")
    rep("{ const p = P[i]; if (!p.kerb || p.tag) continue;", "{ const p = P[i]; if (!p.kerb || p.tag || p.rwhide) continue;")
    rep("      const r = rows[k]; if (r.wall || r.surf === 'stone' ||", "      const r = rows[k]; if (r.wall || r.hid || r.surf === 'stone' ||")
    rep("let ok = (!r.np || r.nd > r.np.w / 2 + 7) && !(r.np && r.np.set === 'village'); // (not through a village's houses)",
        "let ok = (!r.np || r.nd > r.np.w / 2 + 7) && !(r.np && r.np.set === 'village') && !P[i].rwhide; // (not through a village's houses)")
    rep("  { const PR = roadProfile(T), H = PR.list.filter(h => h.r >= 0.18); if (H.length) {",
        "  { const PR = roadProfile(T), H = PR.list.filter(h => h.r >= 0.18 && !(P[clamp(Math.round(h.s / STEP), 0, N - 1)] || {}).rwhide); if (H.length) {")
    # (a later pass's rails drawn by the earlier road's: theirs put aside while the stage is drawn, the car finding the
    # earlier road's either way)
    rep("  T.pts = run.pts.slice(0, T.cN); Object.assign(T, T.rwView);",
        "  const hid = []; for (let i = 0; i < T.cN; i++) { const p = run.pts[i]; if (p && p.rwhide && (p.rl || p.rr)) { hid.push([p, p.rl, p.rr]); p.rl = p.rr = 0; } } // (round 50: see rw_share)\n"
        "  T.pts = run.pts.slice(0, T.cN); Object.assign(T, T.rwView);")
    rep("  try { buildStage(T); } finally { T.pts = run.pts;", "  try { buildStage(T); } finally { for (const [p, a, b] of hid) { p.rl = a; p.rr = b; } T.pts = run.pts;")
    # ==== the network round the course drawn once: the course's own ways not again beside it ====
    rep("const k = L.foot ? 'path' : L.s === 'gravel' ? 'gravel' : 'tarmac', skip = (x, z) => nearRoad(1.2)(x, z) || spurNear(x, z);",
        "const k = L.foot ? 'path' : L.s === 'gravel' ? 'gravel' : 'tarmac', skip = L.own ? (x, z) => nearRoad(3.5)(x, z) || spurNear(x, z) : (x, z) => nearRoad(1.2)(x, z) || spurNear(x, z); // (round 50: the course's own way, where it runs on past the course, only clear of it)")
    open(path, 'w', encoding='utf-8').write(s)
    print(f'{path}: {n_ok} replacements')
if __name__ == '__main__':
    patch(sys.argv[1], sys.argv[2], sys.argv[3])
