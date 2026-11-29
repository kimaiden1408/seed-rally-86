# Round 56: the map's barriers where they stand, as they are built.
#  - The map's barriers kept by kind (rwBarOf): guard rails (wood, two-sided), concrete safety barriers, wire ropes, tyres,
#    walls, noise barriers and retaining walls (each line's direction as the map draws it: a guard rail's face, a retaining
#    wall's lower side), fences and hedges; tyre stacks drawn as points too.
#  - Those along the course within reach become its own barriers on that side, at the map's distance (rwMapBars, called
#    by rwLayout): in the physics (barriers: kinds 6-12, their faces, backs and tops as built; BAR_E, BAR_MU, BAR_RAIL),
#    in the scenery (rwMbDraw, swept shapes and posts), for the crews' line on a circuit (rwLineRoom) and for signs
#    (signSpot); the game's own rails (drop rule, motorway, circuit) left out on that side there.
#  - The rest of the map's lines as before, less what became the course's (rwBarFree): in the physics (rwBoxes) and the
#    scenery (rwLines), guard rails, concrete barriers, wire ropes and tyres as built instead of as fences.
# Applied to the round 55 builds (the website's page and the artifact's: the same code). Each replacement must match
# exactly the stated number of times.
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def page(st, rep):
    mod = open(os.path.join(HERE, 'r56_bar.js'), encoding='utf-8').read()
    # ---- the module: the map's barriers by kind, along the course, their shapes ----
    rep("// (the route planner: a circuit's one-way driven against it costs this many times its length - see RWRoute.path)",
        mod + "// (the route planner: a circuit's one-way driven against it costs this many times its length - see RWRoute.path)")
    # ---- a circuit's own rails step aside for every kind of the map's barriers ----
    rep("if (!/^(rail|wall|jersey)$/.test(b.k)) continue;", "if (!/^(rail|wall|jersey|cable|tyres|retain|noise)$/.test(b.k)) continue;")
    # ---- the course's barriers from the map, once its points are laid ----
    rep("  rwRaceRails({ pack: C, pts, cN }); // (a circuit's guard rails where the map has none: see rw_race)",
        "  rwRaceRails({ pack: C, pts, cN }); // (a circuit's guard rails where the map has none: see rw_race)\n"
        "  rwMapBars({ pack: C, pts, cN }); // (round 56: the map's barriers along the course, where they stand: see rwMapBars)")
    # ---- the crews' line on a circuit keeps off the map's barriers along it too ----
    rep("BA = T.boxAt; if (!BA) return 0; let cut = 0;", "BA = T.boxAt || []; let cut = 0;")
    rep("L[k] = Math.min(L[k], cl); R[k] = Math.min(R[k], cr); } }",
        "L[k] = Math.min(L[k], cl); R[k] = Math.min(R[k], cr); }\n"
        "    if (p.mb) { let cl = p.mb[0] ? p.mb[0].u - p.mb[0].D.f : 1e9, cr = p.mb[1] ? p.mb[1].u - p.mb[1].D.f : 1e9; if (flip) [cl, cr] = [cr, cl]; L[k] = Math.min(L[k], cl); R[k] = Math.min(R[k], cr); } } // (round 56: and the map's barriers along it)")
    # ---- the map's lines that stand on their own: solid as built ----
    rep("  for (const w of C.bar || []) { const kind = w.k === 'wall' ? 'wall' : w.k === 'fence' ? 'fence' : w.k === 'rail' ? 'rail' : w.k === 'jersey' ? 'wall' : null; if (!kind) continue;\n"
        "    const H = w.h > 0 ? w.h : kind === 'wall' ? 1.2 : kind === 'fence' ? 1.2 : 0.75, th = kind === 'wall' ? 0.45 : kind === 'rail' ? 0.25 : 0.12;",
        "  for (const w of rwBarFree(C)) { const kind = /^(wall|jersey|retain|noise)$/.test(w.k) ? 'wall' : w.k === 'fence' ? 'fence' : /^(rail|cable)$/.test(w.k) ? 'rail' : w.k === 'tyres' ? 'tyres' : null; if (!kind) continue; // (round 56: what became the course's is left out: see rwMapBars)\n"
        "    const D = w.k in RW_MB_KIND ? rwMbDim(w.k, w.wt, w.h, false) : null, H = D && D.H > 0 ? D.H : w.h > 0 ? w.h : 1.2, th = D ? Math.max(0.12, D.f + D.b) : kind === 'fence' ? 0.12 : 0.45;")
    rep("const BOX_HIT = { rail: ['rail', 0.3, 0.3], chev: ['chev', 0.15, 0.5], fence: ['post', 0.1, 0.5], gate: ['post', 0.12, 0.5] };",
        "const BOX_HIT = { rail: ['rail', 0.3, 0.3], chev: ['chev', 0.15, 0.5], fence: ['post', 0.1, 0.5], gate: ['post', 0.12, 0.5], tyres: ['tyres', 0.06, 0.7] };")
    # ---- the course's barriers in the physics: the map's (kinds 6-12) ----
    rep("const BAR_HIT = ['', 'wall', 'wall', 'rail', 'wall', 'wall'];",
        "const BAR_HIT = ['', 'wall', 'wall', 'rail', 'wall', 'wall', 'rail', 'wall', 'wall', 'rail', 'tyres', 'wall', 'wall'];\n"
        "// (round 56) how each kind gives back a blow (e) and grips the car along it (mu); which are rails (their ends turned down):\n"
        "// 6 the map's guard rail, 7 its concrete safety barrier, 8 its wall, 9 its wire ropes, 10 its tyres, 11 its retaining\n"
        "// wall, 12 its noise barrier\n"
        "const BAR_E = [0, 0.22, 0.22, 0.3, 0.22, 0.22, 0.3, 0.22, 0.22, 0.25, 0.06, 0.22, 0.22], BAR_MU = [0, 0.45, 0.45, 0.3, 0.45, 0.45, 0.3, 0.4, 0.45, 0.35, 0.7, 0.45, 0.45], BAR_RAIL = k => k === 3 || k === 6 || k === 9;")
    rep("  if (T.rwTun) rwTunBars(T, B); // (a real tunnel's walls, at its walkways' backs)",
        "  // (round 56) the map's barriers along the course, where they stand and as they are built (see rwMapBars, rwMbDim): on\n"
        "  // the ground as the course's own rail stands; a rail's ends turned down; a retaining wall up to the ground behind it\n"
        "  if (T.real) { const n = Math.min(N, T.cN || N); for (let s = 0; s < 2; s++) { const sd = s ? -1 : 1; for (let i = 0; i < n; i++) { const m = P[i].mb && P[i].mb[s]; if (!m) continue;\n"
        "    const p = P[i], o = i * 2 + s, D = m.D, y = railBase(p, sd, gy(p, sd * m.u)), e = !D.e ? 1 : m.ef === 0 ? 0.15 : m.ef === 1 ? 0.6 : 1;\n"
        "    B.kind[o] = RW_MB_KIND[m.k]; B.L0[o] = m.u - D.f; B.L1[o] = m.u + D.b; B.top[o] = y + (m.k === 'retain' ? clamp(gy(p, sd * (m.u + 1.5)) - y, 1, 6) : D.H * e); B.bot[o] = -1e4; } } }\n"
        "  if (T.rwTun) rwTunBars(T, B); // (a real tunnel's walls, at its walkways' backs)")
    rep("const rail = q.kind === 3; best = { pen: h.pen, n: [h.nx, h.ny || 0, h.nz], kind: BAR_HIT[q.kind], e: rail ? 0.3 : 0.22, mu: rail ? 0.3 : 0.45 }; }",
        "best = { pen: h.pen, n: [h.nx, h.ny || 0, h.nz], kind: BAR_HIT[q.kind], e: BAR_E[q.kind], mu: BAR_MU[q.kind] }; }")
    rep("if (q) ends(q, k, BAR_HIT[q.kind], q.kind !== 3); }", "if (q) ends(q, k, BAR_HIT[q.kind], !BAR_RAIL(q.kind)); }")
    rep("soft = h.k === 'bank' ? 0.45 : h.k === 'rail' ? 0.8 : 1;", "soft = h.k === 'bank' ? 0.45 : h.k === 'tyres' ? 0.4 : h.k === 'rail' ? 0.8 : 1;")
    # ---- none of the game's own rails where the map has a barrier on that side ----
    rep("if (T.real) for (let i = 0; i < N; i++) if ((P[i].rwrail || (P[i].rwrb && P[i].rwrb[T.alf && T.alf[i] < 0 ? 1 - sd : sd])) && railOk(i)) P[i][key] = 1; // (a motorway's steel barriers, all along it: see rwClassOf)",
        "if (T.real) for (let i = 0; i < N; i++) if ((P[i].rwrail || (P[i].rwrb && P[i].rwrb[T.alf && T.alf[i] < 0 ? 1 - sd : sd])) && railOk(i)) P[i][key] = 1; // (a motorway's steel barriers, all along it: see rwClassOf)\n"
        "    if (T.real) for (let i = 0; i < N; i++) if (P[i].mb && P[i].mb[T.alf && T.alf[i] < 0 ? 1 - sd : sd]) P[i][key] = 0; // (round 56: none of the game's own where the map has a barrier on that side: see rwMapBars)")
    # ---- a sign stands behind the map's barrier along the road ----
    rep("  const need = rail ? railLat(T, p) + (par ? -0.05 : 0.28) : wall ? p.w / 2 + 0.5 : p.w / 2 + 0.25;",
        "  let need = rail ? railLat(T, p) + (par ? -0.05 : 0.28) : wall ? p.w / 2 + 0.5 : p.w / 2 + 0.25;\n"
        "  { const mbS = T.real && p.mb && p.mb[sd > 0 ? 0 : 1]; if (mbS) { need = Math.max(need, mbS.u + mbS.D.b + 0.15); L = Math.max(L, mbS.u + mbS.D.b + 0.4 + (o.off || 0)); } } // (round 56: behind the map's barrier)")
    # ---- the scenery: the map's barriers along the course, as built ----
    rep("  // The marker posts are solid: plastic (a snow pole, fibreglass), a kilo or so, set in a socket in the ground - struck,",
        "  // (round 56) the map's barriers along the course, as they are built (see rwMbDraw): steel, concrete and tyres baked in\n"
        "  // 200 m pieces, masonry likewise with the walls' stone; posts drawn as instances\n"
        "  if (T.real) { const Bk = new Baker(), Bm = new Baker(), mo = { posts: [] }; T.rwMbDrawn = rwMbDraw(T, gY, E, Bk, Bm, mo); Bk.build(G, stageChunks, true); const c0 = stageChunks.length; Bm.build(G, stageChunks, true);\n"
        "    if (stageChunks.length > c0) { const mm = masonryMat({ vertexColors: true }); for (let k = c0; k < stageChunks.length; k++) stageChunks[k].m.material = mm; }\n"
        "    const ps = (geo, mat, L) => { if (L.length) inst(geo, mat, L, (d, t) => { d.position.set(t.x, t.y - 0.3, t.z); d.rotation.set(0, t.h, 0); d.scale.set(1, t.top - (t.y - 0.3), 1); }); }, pk = k => mo.posts.filter(t => t.k === k);\n"
        "    ps(new THREE.BoxGeometry(0.1, 1, 0.05).translate(0, 0.5, 0), stdMat(E.railPost || 0x6d7175), pk('post')); ps(new THREE.CylinderGeometry(0.08, 0.08, 1, 8).translate(0, 0.5, 0), stdMat(0x6e5236), pk('log')); ps(new THREE.BoxGeometry(0.2, 1, 0.2).translate(0, 0.5, 0), stdMat(0x5b625d), pk('hea')); }\n"
        "  // The marker posts are solid: plastic (a snow pole, fibreglass), a kilo or so, set in a socket in the ground - struck,")
    # ---- the map's lines that stand on their own, drawn as built ----
    rep("  for (const w of C.bar || []) {\n    if (w.k === 'wall') { for (const run of runs(w.x, w.z, 3, 0.8)) { H.lineAlong(run, 'wall', H.wallC, true, w.h > 0 ? Math.min(3, w.h) : undefined); st.walls++; } }",
        "  const Bk = new Baker(), mo = { posts: [], cols: rwMbCols(E) }; // (round 56: guard rails, concrete barriers, wire ropes and tyres as built)\n"
        "  for (const w of rwBarFree(C)) {\n"
        "    if (w.k === 'wall' || w.k === 'retain' || w.k === 'noise') { const nz = w.k === 'noise'; for (const run of runs(w.x, w.z, 3, 0.8)) { H.lineAlong(run, 'wall', nz ? mo.cols.noise : H.wallC, true, nz ? rwMbDim('noise', '', w.h, false).H : w.h > 0 ? Math.min(3, w.h) : undefined, nz ? 0.16 : undefined); st.walls++; } }\n"
        "    else if (w.k in RW_MB_KIND) { for (const run of runs(w.x, w.z, 2, 0.6)) { rwMbSweep(Bk, Bk, w, rwMbDim(w.k, w.wt, w.h, false), rwMbLinePath(run.map(p => p.x), run.map(p => p.z), gY, 2), mo); st.fences++; } }")
    rep("    else if (w.k === 'fence' || w.k === 'rail' || w.k === 'jersey') { for (const run of runs(w.x, w.z, 3, 0.6)) { if (w.k === 'jersey') H.lineAlong(run, 'wall', new THREE.Color('#b9b6ae'), true, 0.8, 0.6); else H.fence(run, w.k === 'rail' || /rail|wood|split/.test(w.wt || '')); st.fences++; } }",
        "    else if (w.k === 'fence') { for (const run of runs(w.x, w.z, 3, 0.6)) { H.fence(run, /rail|wood|split/.test(w.wt || '')); st.fences++; } }")
    rep("  // (lone trees: the map's, each a tree of the country's kinds as tall as the map says; within a car's reach, solid)",
        "  // (a stack of tyres the map has as a point: four tyres high, solid within a car's reach)\n"
        "  for (const q of C.pt || []) { if (q.k !== 'tyres' || !clear(q.x, q.z, 0.8)) continue; const y = gY(q.x, q.z); Bk.cyl(q.x, y, q.z, 0.34, Math.max(1, q.h || 1), 10, mo.cols.tyre, mo.cols.belt, y - 0.2);\n"
        "    const g = T.fieldAt(q.x, q.z), gi = g && g.np && g.np.i >= 0 && !g.np.spur && g.nd < g.np.w / 2 + 11 ? g.np.i : -1; if (gi >= 0) (T.colAt[gi] || (T.colAt[gi] = [])).push({ i: gi, x: q.x, z: q.z, r: 0.34, kind: 'post' }); }\n"
        "  for (const t of mo.posts) Bk.box(t.x, t.y, t.z, t.k === 'hea' ? 0.2 : 0.1, t.k === 'hea' ? 0.2 : 0.06, t.top - t.y, t.h, t.k === 'log' ? mo.cols.wood : mo.cols.rail, null, t.y - 0.3);\n"
        "  Bk.build(ctx.G, stageChunks, true);\n"
        "  // (lone trees: the map's, each a tree of the country's kinds as tall as the map says; within a car's reach, solid)")
    # ---- the map: every kind of barrier, its sort and its line's direction; tyre stacks as points ----
    a = st['s'].find("    if (t.barrier && !closed || (t.barrier && closed && /^(wall|fence|hedge|retaining_wall|city_wall)$/.test(t.barrier))) {")
    e_ = "wt: t.wall || t.fence_type || t.material || '' }); } continue; }"
    b = st['s'].find(e_, a)
    if a < 0 or b < 0 or st['s'].count("    if (t.barrier && !closed || (t.barrier && closed && /^(wall|fence|hedge|retaining_wall|city_wall)$/.test(t.barrier))) {") != 1: raise SystemExit('barrier parse anchor')
    st['s'] = st['s'][:a] + ("    if (t.barrier) { const o = rwBarOf(t); // (round 56: every kind, its sort, its line's direction as the map has it: see rwBarOf)\n"
        "      if (o) { const [X, Z] = rwSimp(X0, Z0, 0.3); bar.push({ k: o.k, x: X, z: Z, h: rwNum(t.height) || 0, wt: o.st }); } continue; }") + st['s'][b + len(e_):]; st['n'] += 1
    rep('node[barrier~"^(bollard|gate|lift_gate)$"](${bb})', 'node[barrier~"^(bollard|gate|lift_gate|tyres)$"](${bb})')
    rep("t.barrier === 'bollard' ? 'bollard' :", "t.barrier === 'tyres' ? 'tyres' : t.barrier === 'bollard' ? 'bollard' :")

def patch(path, kind, stamp_old=None, stamp_new=None):
    st, rep = mk(open(path, encoding='utf-8').read(), path)
    rep(f"const SR86_BUILD = '{stamp_old}';", f"const SR86_BUILD = '{stamp_new}';")
    page(st, rep)
    open(path, 'w', encoding='utf-8').write(st['s']); print(path, kind, st['n'], 'replacements')

if __name__ == '__main__':
    patch(sys.argv[1], sys.argv[2], *(sys.argv[3:5]))
