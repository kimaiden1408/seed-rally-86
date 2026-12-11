# Round 86: the whole Shuto Expressway network round a Shuto course (notes/r86-analysis.md; claude/shuto-network-2026-12.md).
#  - The network (real/shuto_net.json: tools/world86.js from the map and tools/solve86.js's one height solution) laid
#    round the course when a Shuto course is driven alone: every carriageway and slip road drivable and drawn round the
#    car (w86world.js: W86), its surfaces found under a wheel by height, its parapets walls, the stage's edge no bound
#    out on it; the network's roads no longer the course's scenery's to draw; the course's junctions open past their
#    noses (no closures).
#  - The run: off the course on the network, untimed; back over the course's start line going its way, a rolling start,
#    its times kept apart; the HUD's map the network round the car while off the course; a reset off the course puts the
#    car back on the network's nearest road.
#  - The course menu: the network loaded with a Shuto course, and an option to drive the course alone without it.
# Applied to round 85's builds (artifact D85A, website 21BB). Each replacement must match exactly once.
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
WORLD = rd('w86world.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def world(st, rep):
    rep("// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====", WORLD + "\n// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====")
    # (the network's roads are the network's to draw, and its junctions open, when it is laid round the course)
    rep("  o = o || {}; rwPrep(K); if (K.hw84) rw85Widths(K); /* (round 85) */",
        "  o = o || {}; rwPrep(K); if (K.hw84) rw85Widths(K); /* (round 85) */ W86.prep(K); /* (round 86: the Shuto network round it, if it is laid - see W86) */")
    rep("  const C = K.pack, pts = K.pts, cN = K.cN; if (C._ov && C._ov.cN === cN) return C._ov.list;",
        "  const C = K.pack, pts = K.pts, cN = K.cN; if (C._ov && C._ov.cN === cN && C._ov.w86 === (C.w86 | 0)) return C._ov.list;")
    rep("    if (L.tu || !(L.br || (L.ly | 0) >= 1) || L.own || L._laid || L.x.length < 2 || (kind === 'net' && r72IsOval(C, L))) return;",
        "    if (L.tu || !(L.br || (L.ly | 0) >= 1) || L.own || L._laid || L._w86 || L.x.length < 2 || (kind === 'net' && r72IsOval(C, L))) return; /* (round 86: a road of the Shuto network laid round the course is the network's: see W86) */")
    rep("  C._ov = { cN, list }; return list;", "  C._ov = { cN, list, w86: C.w86 | 0 }; return list;")
    rep("  for (const L of C.net || []) { if (L.tu || r72IsOval(C, L) || (lo && L.foot) || (!L.own && (L.br || L._up)) || (L._laid && T.pitL && T.pitL.length)) continue;",
        "  for (const L of C.net || []) { if (L.tu || L._w86 || r72IsOval(C, L) || (lo && L.foot) || (!L.own && (L.br || L._up)) || (L._laid && T.pitL && T.pitL.length)) continue; /* (round 86: the network's) */")
    rep("    // (the slip road closed just past its nose: barriers across it, red and white, a no-entry board over them)",
        "    if (T.real && T.real.w86) continue; // (round 86: the network open past it, driven alone - see W86)\n    // (the slip road closed just past its nose: barriers across it, red and white, a no-entry board over them)")
    # (the physics: the network's surfaces, parapets, and no stage edge out on it)
    rep("function surfaceY(T, info, x, z, y, sc) {",
        "// (round 86: on the Shuto network, a road of the network's under the point - the highest not more than 0.7 m over the\n"
        "// point's height - unless the course's own road is there and at least as high, or the point has no height yet (a car\n"
        "// set down on the course: on the course, not on a deck over it): see W86.surf; else as before. Round 87: on the\n"
        "// course's road or its junctions' lanes, a road of the network's joining it there no more than 0.35 m over it is the\n"
        "// course's - the two meet as one road, no kerb between them)\n"
        "function surfaceY(T, info, x, z, y, sc) {\n"
        "  if (W86.on && W86.T === T) { const r = W86.surf(x, z, y);\n"
        "    if (r) { const ry = r.y, hw = info.w / 2, X = T.pts[info.i] && T.pts[info.i].x85, foot = hw + (X ? X[info.lat >= 0 ? 0 : 1] || 0 : 0); if (Math.abs(info.lat) <= foot + 0.3) { const yc = roadSurfY(T, info.dist, clamp(info.lat, -hw, hw), info.w); if (y === undefined || (yc >= ry - 0.35 && yc <= y + 0.7)) { W86.hitW = 0; return surfaceY0(T, info, x, z, y, sc); } } W86.hitW = 1; return ry; }\n"
        "    W86.hitW = 0; }\n"
        "  return surfaceY0(T, info, x, z, y, sc);\n"
        "}\n"
        "function surfaceY0(T, info, x, z, y, sc) {")
    rep("function barrierAt(T, info, x, z, y, rad, cx, cz) {",
        "function barrierAt(T, info, x, z, y, rad, cx, cz) { const a = barrierAt0(T, info, x, z, y, rad, cx, cz); if (!W86.on || W86.T !== T) return a; const b = W86.wall(x, z, y, rad, cx, cz); return !b ? a : !a || b.pen > a.pen ? b : a; } // (round 86: and the Shuto network's parapets: see W86.wall)\n"
        "function barrierAt0(T, info, x, z, y, rad, cx, cz) {")
    rep("function edgeAt(T, info, x, z, hwc) {",
        "function edgeAt(T, info, x, z, hwc) {\n"
        "  if (W86.on && W86.T === T && Math.abs(info.lat) > info.w / 2 + 0.5 && (Math.abs(info.lat) > info.w / 2 + 40 || W86.near(x, z, 2.5))) return null; // (round 86: out on the Shuto network: its parapets hold the car)")
    rep("    wh.surf = onR ? wp.surf : ring ? 'tarmac' :", "    wh.surf = W86.on && W86.hitW ? 'tarmac' : onR ? wp.surf : ring ? 'tarmac' :") # (round 86: a road of the network's)
    rep("  let on = Math.abs(info.lat) < info.w / 2 + 0.25; let sname = info.surf;",
        "  let on = Math.abs(info.lat) < info.w / 2 + 0.25; let sname = info.surf; if (!on && W86.on && W86.T === T && W86.surf(c.x, c.z, (c.yb || 0) + 0.6)) { on = true; sname = 'tarmac'; } // (round 86: on the Shuto network)")
    # (the run: off the course, untimed; back over its start line, a rolling start)
    rep("  if (!hold && !G.finished) {\n    courseCheck(c, T, dt);",
        "  if (W86.on && !hold) W86.runCheck(c, T, dt); // (round 86: off the course on the Shuto network, untimed; back over its start line, a rolling start - see W86)\n"
        "  if (!hold && !G.finished && !G.void86) {\n    courseCheck(c, T, dt);")
    rep("function startRun() {",
        "function startRun() {\n"
        "  G.void86 = false; G.roll86 = false; W86.offT = 0; W86.lastD = NaN; if (G.T && G.T.real && G.T.real.w86 && W86.net) W86.build(G.T); else if (W86.on) W86.drop(); // (round 86: the Shuto network round a Shuto course - see W86)")
    rep("  RWLap.start(G.T); // (a real circuit: timed by laps and sectors, see RWLap)",
        "  RWLap.start(G.T); // (a real circuit: timed by laps and sectors, see RWLap)\n  if (W86.on) W86.warm(G.car.x, G.car.z); // (round 86: the network round the start drawn before it)")
    rep("  const lv = G.run ? G.run.lv : null, key = runKey(T.seed);",
        "  const lv = G.run ? G.run.lv : null, key = runKey(T.seed) + (G.roll86 ? '~roll' : ''); // (round 86: a rolling start's times kept apart)")
    rep("  if (RWLap.on) { const fl = RWLap.finLine(); if (fl) lines.push(fl); }",
        "  if (RWLap.on) { const fl = RWLap.finLine(); if (fl) lines.push(fl); }\n  if (G.roll86) lines.push('A rolling start, timed from the line at speed: kept apart from your standing-start times.'); // (round 86)")
    rep("  setText(hud$('#time'), RWLap.on ? RWLap.timeTxt() : fmtT(G.finished ? G.finT : G.time + G.penalty));",
        "  setText(hud$('#time'), G.void86 ? 'untimed' : RWLap.on ? RWLap.timeTxt() : fmtT(G.finished ? G.finT : G.time + G.penalty)); // (round 86: off the course on the network)")
    rep("    setText(E.time, RWLap.on ? RWLap.timeTxt() : fmtT(G.finished ? G.finT : G.time + G.penalty));",
        "    setText(E.time, G.void86 ? 'untimed' : RWLap.on ? RWLap.timeTxt() : fmtT(G.finished ? G.finT : G.time + G.penalty)); // (round 86: and each frame)")
    rep("function rw85ZoneHud(T) { if (!T || !T.real || !T.real.hw84) {", "function rw85ZoneHud(T) { if (W86.on && W86.T === T && G.void86 && W86.zoneHud()) return; /* (round 86: off the course, the network road's name) */ if (!T || !T.real || !T.real.hw84) {")
    rep("  const T = G.T; if (!T || !mapCache) return; const dpr = Math.min(2, window.devicePixelRatio || 1);",
        "  if (live && G.void86 && W86.on && W86.T === G.T) return W86.drawMap(cv); // (round 86: off the course, the network round the car)\n"
        "  const T = G.T; if (!T || !mapCache) return; const dpr = Math.min(2, window.devicePixelRatio || 1);")
    rep("  let righted = false; { const c0 = G.car; if (c0.over) { if (!c0.stuck && Math.hypot(c0.u, c0.v, c0.vyb) > 2.5) return; righted = true; } }",
        "  let righted = false; { const c0 = G.car; if (c0.over) { if (!c0.stuck && Math.hypot(c0.u, c0.v, c0.vyb) > 2.5) return; righted = true; } }\n"
        "  if (W86.on && G.void86 && W86.T === T) { const sp = W86.spot(G.car.x, G.car.z, G.car.yb); if (sp) { const c = G.car; Object.assign(c, { x: sp.x, z: sp.z, psi: sp.h, u: 0, v: 0, r: 0, gear: 1, boost: 0, spin: 0, rpm: 1000, flooded: false, floodT: 0, deep: 0, _yHint: sp.y + 0.5 }); settleCar(c, G.phys, T);\n"
        "    if (G.steerSt) G.steerSt = steerState(); engineRecover(c); G.cut = null; Rec.mark('reset'); flash('Back on the road'); G.camYaw = c.psi; snapCamera(); return; } } // (round 86: off the course, back on the network's nearest road)")
    rep("function updateRun(dt) {\n  const c = G.car, S = G.phys || G.spec, T = G.T;",
        "function updateRun(dt) {\n  const c = G.car, S = G.phys || G.spec, T = G.T;\n  W86.tick(dt); // (round 86: the Shuto network drawn round the car)\n ")
    # (the course menu: the network with a Shuto course, and the option)
    rep("K = rwPackIn(await rwGunzip(await r.arrayBuffer())); K.name = p.name; K.preset = p.id; this.use({ K, preset: p.id });",
        "K = rwPackIn(await rwGunzip(await r.arrayBuffer())); K.name = p.name; K.preset = p.id; if (W86_IDS.has(p.id)) await W86.load(); /* (round 86: the Shuto network) */ this.use({ K, preset: p.id });")
    rep('<div class="mpopt"><span>Season</span><div class="assist"><button id="realSnow" type="button">Under snow</button></div></div>',
        '<div class="mpopt"><span>Season</span><div class="assist"><button id="realSnow" type="button">Under snow</button></div></div>       <div class="mpopt" id="realW86Row" hidden><span>Network</span><div class="assist"><button id="realW86" type="button">The whole Shuto open</button></div></div>')
    rep("    on('#realSnow', () => { this.opt.snow = !this.opt.snow; lsSet('sr86.realopt', this.opt); if (this.cur) this.use(this.cur); else this.render(); });",
        "    on('#realSnow', () => { this.opt.snow = !this.opt.snow; lsSet('sr86.realopt', this.opt); if (this.cur) this.use(this.cur); else this.render(); });\n"
        "    on('#realW86', () => { W86.setOn(!W86.option().on); if (this.cur) this.use(this.cur); else this.render(); }); // (round 86: the Shuto network round a Shuto course, or the course alone)")
    rep("    { const sn = $('#realSnow'); if (sn) sn.setAttribute('aria-pressed', this.opt.snow ? 'true' : 'false'); }",
        "    { const sn = $('#realSnow'); if (sn) sn.setAttribute('aria-pressed', this.opt.snow ? 'true' : 'false'); }\n"
        "    { const r = $('#realW86Row'), b2 = $('#realW86'); if (r) r.hidden = !(this.cur && W86_IDS.has(this.cur.preset)); if (b2) b2.setAttribute('aria-pressed', W86.option().on ? 'true' : 'false'); } // (round 86)")

def opennose(st, rep):
    # (the course's parapet or rail where it steps back from a lane's outer edge to the course's own at the nose: open, the
    # way onto the slip road - round 85 closed the slip road there; on the network it is open)
    rep("  if (T.rwTun) rwTunBars(T, B); // (a real tunnel's walls, at its walkways' backs)\n  return T._bars = B;",
        "  if (T.j85 && T.real && T.real.w86) { const LP = colLP(T); for (const J of T.j85.cj) for (const k of [J.iNose - 1, J.iNose]) { const kk = LP > 0 ? ((k % LP) + LP) % LP : k; for (let j = kk; j >= 0 && j < N; j += (LP > 0 ? LP : N)) B.kind[j * 2 + J.sI] = 0; } } // (round 86: the way onto each slip road open at its nose, on the Shuto network)\n"
        "  if (T.rwTun) rwTunBars(T, B); // (a real tunnel's walls, at its walkways' backs)\n  return T._bars = B;")

def solids(st, rep):
    # (the course's own solids where a road of the network's runs: see W86.clear - each house wall, map wall and pier box
    # knows what it was made for, so that what is left out is not drawn either; the network laid before the stage is
    # drawn, and dropped when another stage is)
    rep("const piece = (ax, az, bx, bz, th, top, kind) => {", "const piece = (ax, az, bx, bz, th, top, kind, src) => {")
    rep("K.boxes.push({ i, q: Float64Array.from([ax + nx, az + nz, bx + nx, bz + nz, bx - nx, bz - nz, ax - nx, az - nz]), top: y, bot: -1e4, kind, rw: 1 }); };",
        "K.boxes.push({ i, q: Float64Array.from([ax + nx, az + nz, bx + nx, bz + nz, bx - nx, bz - nz, ax - nx, az - nz]), top: y, bot: -1e4, kind, rw: 1, src86: src }); }; // (round 86: src, the house or map wall it is of - see W86.clear)")
    rep("piece(ax, az, bx, bz, 0.5, 1e4, b.k === 6 || b.k === 7 ? 'shed' : 'house'); }); } }", "piece(ax, az, bx, bz, 0.5, 1e4, b.k === 6 || b.k === 7 ? 'shed' : 'house', b); }); } }")
    rep("piece(ax, az, bx, bz, th, (x, z) => K.nat(x, z) + H, kind); }); }", "piece(ax, az, bx, bz, th, (x, z) => K.nat(x, z) + H, kind, w); }); }")
    rep("top: 1e4, bot: -1e4, kind: 'pier', rw: 1 }); } }", "top: 1e4, bot: -1e4, kind: 'pier', rw: 1, ov86: o, s86: pr.s }); } } // (round 86: the bridge it is of, and where - see W86.clear)")
    rep("boxes.push({ i, q: boxQ(i, 0, deck, 1.4), top: pts[i].y - 0.9, bot: -1e4, kind: 'pier' });", "boxes.push({ i, q: boxQ(i, 0, deck, 1.4), top: pts[i].y - 0.9, bot: -1e4, kind: 'pier', f86: f });")
    rep("for (const i of [f.s0, f.s1]) boxes.push({ i, q: boxQ(i, 0, deck + 1.6, 2.4), top: pts[i].y - 0.9, bot: -1e4, kind: 'pier' }); }",
        "for (const i of [f.s0, f.s1]) boxes.push({ i, q: boxQ(i, 0, deck + 1.6, 2.4), top: pts[i].y - 0.9, bot: -1e4, kind: 'pier', f86: f }); } // (round 86: f86, its bridge - see W86.clear)")
    # (drawn: none of those left out)
    rep("for (let i = f.s0 + 4; i < f.s1 - 2; i += f.rw ? rwPierStep(f) : 9) { const p = P[i]; let floor = Infinity;",
        "for (let i = f.s0 + 4; i < f.s1 - 2; i += f.rw ? rwPierStep(f) : 9) { if (f.off86 && f.off86.has(i)) continue; /* (round 86: one standing in a road of the Shuto network's) */ const p = P[i]; let floor = Infinity;")
    rep("for (const i of [f.s0, f.s1]) { const p = P[i]; const ab = new THREE.Mesh(", "for (const i of [f.s0, f.s1]) { if (f.off86 && f.off86.has(i)) continue; const p = P[i]; const ab = new THREE.Mesh(")
    rep("for (const pr of rwOverPiers(o)) pier(pr.s, 1.2);", "for (const pr of rwOverPiers(o)) if (!(o.off86 && o.off86.has(Math.round(pr.s * 4)))) pier(pr.s, 1.2); // (round 86: none standing in a road of the Shuto network's)")
    rep("if (X.length < 3 || b._pf || b.l2c) continue;", "if (X.length < 3 || b._pf || b.l2c || b.w86x) continue; /* (round 86: one a road of the Shuto network's runs into) */")
    rep("for (const p of C.bpart || []) { if (p.l2c) continue;", "for (const p of C.bpart || []) { if (p.l2c || p.w86x) continue;")
    rep("const X = b.x, Z = b.z, m = X.length; if (m < 3 || b._pf) continue;", "const X = b.x, Z = b.z, m = X.length; if (m < 3 || b._pf || b.w86x) continue;")
    rep("for (const w of rwBarFree(C)) {\n    if (w.k === 'wall'", "for (const w of rwBarFree(C)) { if (w.w86x) continue; /* (round 86: one a road of the Shuto network's runs into) */\n    if (w.k === 'wall'")
    rep("return Math.max(t.Ho + 0.6, Math.min(Lmax, L + 0.8)); };",
        "return Math.min(Math.max(t.Hi + 0.1, W86.faceReach(T, p0, sd, t.Hi + 0.1, t.Ho + 9, y0)), Math.max(t.Ho + 0.6, Math.min(Lmax, L + 0.8))); }; /* (round 86: short of a road of the Shuto network's beside the mouth) */")
    rep("function rwUseStage(T) { G.T = T; rwBuild(T);",
        "function rwUseStage(T) { G.T = T; if (T.real && T.real.w86 && W86.net) W86.build(T); else if (W86.on) W86.drop(); /* (round 86: the network laid before the stage is drawn, its roads clear of the course's things - see W86.clear) */ rwBuild(T); W86.clear(T);")
    rep("function buildStage(T) {\n  Duel.drop();", "function buildStage(T) {\n  if (W86.on && W86.T !== T) W86.drop(); // (round 86: another stage's network)\n  Duel.drop();")

def rails85(st, rep):
    # (round 85's lanes beside the course at its junctions took the course's rail on that side out to the lane's outer
    # edge - but a real course's rails are laid with the stage, after the lanes were planned, so a rail or a kerb's stone
    # parapet stood on along the course's edge, across the lane, solid; taken out to the lane's edge as round 85 meant)
    rep("    if (T.real && T.pitL) rwPitRails(T, key, sd); // (round 57: nor in a pit lane beside the course)\n",
        "    if (T.real && T.pitL) rwPitRails(T, key, sd); // (round 57: nor in a pit lane beside the course)\n"
        "    if (T.real) for (let i = 0; i < N; i++) { const x = P[i].x85; if (x && x[sd] > 0.05 && P[i][key]) { P[i][key] = 0; (P[i].b85 || (P[i].b85 = [0, 0]))[sd] = 1; } } // (round 86: out at a junction's lane's outer edge instead - see rw85Widths, barriers)\n")

def cushions85(st, rep):
    # (a junction's own crash cushion at its nose and its closure's barriers marked as round 85's: the cushion stays solid
    # where the network clears the course's things out of its lanes - see W86.clear)
    rep("const solid = (x, z, r) => { const g = rw84Pt(T, x, z); if (!g) return; (T.colAt[g.i] || (T.colAt[g.i] = [])).push({ i: g.i, x, z, r, kind: 'post' }); };",
        "const solid = (x, z, r) => { const g = rw84Pt(T, x, z); if (!g) return; (T.colAt[g.i] || (T.colAt[g.i] = [])).push({ i: g.i, x, z, r, kind: 'post', hw85: 1 }); }; // (round 86: hw85, a junction's own)")

def piers85(st, rep):
    # (the piers of a bridge over the course stood beside the course's road as it was before round 85 added its lanes at
    # each junction: in a deceleration lane, as solid as ever. Now beside the lanes too)
    rep("function rwOverPiers(o) {", "function rw86X(pts, i) { let m = 0; for (let k = Math.max(0, i - 8); k <= Math.min(pts.length - 1, i + 8); k++) { const X = pts[k].x85; if (X) m = Math.max(m, X[0], X[1]); } return m; } // (round 86: the widest of a junction's lanes beside the course near point i - see rw85Widths)\nfunction rwOverPiers(o) {")
    rep("sin: Math.abs(Math.sin(hl - p.h)), w: p.w, tu }); }); }", "sin: Math.abs(Math.sin(hl - p.h)), w: p.w + 2 * rw86X(pts, o.i), tu }); }); } // (round 86: w, the course's road with its junctions' lanes)")

def notes(st, rep):
    # (off the course on the network no pace notes: the co-driver's are the course's)
    rep("  // pace notes\n  const dist = (c.info ? c.info.dist : G.prog * STEP); const ahead = 45 + sp * 2.6;",
        "  // pace notes (round 86: none off the course on the Shuto network)\n  const dist = G.void86 ? -1e9 : (c.info ? c.info.dist : G.prog * STEP); const ahead = G.void86 ? -1e9 : 45 + sp * 2.6;")
    rep("    if (mode === 'off' || G.finished || k0 >= N.length) { if (!box.hidden) box.hidden = true; this.key = null; return; }",
        "    if (mode === 'off' || G.finished || G.void86 || k0 >= N.length) { if (!box.hidden) box.hidden = true; this.key = null; return; } // (round 86: and off the course on the network)")

def closes87(st, rep):
    # (round 87, a round 85 bug: a slip road's closure - its row of barriers just past its nose, where the course is
    # driven with its slip roads closed: with friends, in a rally, or with the network off - stood where the map's line of
    # the slip road still lay inside the course's road, across the course's own lane (C1 outer by Shiodome, a merge).
    # Now moved on along the slip road until every barrier of it stands clear of the course's road and its lanes)
    rep("    const [c2, sl2] = J.along(J.sNose + 2.5), [x, z, h0] = rw85At(c2.L, c2.cum, sl2),",
        "    const sCl = rw87CloseS(T, J); if (sCl == null) { st.closed87 = (st.closed87 || 0) + 1; continue; } /* (its slip road lies on the course's road past its nose: nothing to close) */ const [c2, sl2] = J.along(sCl), [x, z, h0] = rw85At(c2.L, c2.cum, sl2),")
    rep("// (how far out an added lane takes the course's edge on side sd at point p: see rw85Plan)\nfunction rw85X(p, sd) {",
        "// (round 87: how far along a junction's slip road its closure goes - 2.5 m past its nose, or further, to the first\n"
        "// place every barrier of its row stands clear of the course's road and its junctions' lanes, 0.4 m; none if there is no such\n"
        "// place within 40 m: see rw85Draw)\n"
        "function rw87CloseS(T, J) {\n"
        "  const P = T.pts, clear = s => { const [c2, sl2] = J.along(J.sNose + s), [x, z, h0] = rw85At(c2.L, c2.cum, sl2), hR = h0 + (c2.e ? Math.PI : 0), lx = Math.cos(hR), lz = -Math.sin(hR), wR2 = Math.max(3.2, c2.L.w || J.wR), m = Math.max(2, Math.round(wR2 / 1.25));\n"
        "    for (let b = 0; b < m; b++) { const l = (b - (m - 1) / 2) * (wR2 - 0.3) / Math.max(1, m - 1), bx = x + lx * l, bz = z + lz * l, g = rw84Pt(T, bx, bz); if (!g) continue; const info = locate(T, bx, bz, g.i), X = P[clamp(info.i, 0, P.length - 1)].x85, ex = X ? X[info.lat >= 0 ? 0 : 1] || 0 : 0; if (Math.abs(info.lat) < info.w / 2 + ex + 0.4 + 0.6) return false; }\n"
        "    return true; };\n"
        "  for (const s of [2.5, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 40]) if (clear(s)) return J.sNose + s;\n"
        "  return null; // (its slip road still on the course's road 40 m past the nose - the map's line of a road the course runs along: no closure)\n"
        "}\n"
        "// (how far out an added lane takes the course's edge on side sd at point p: see rw85Plan)\nfunction rw85X(p, sd) {")

def look88(st, rep):
    # (round 88: the chase camera in a tunnel of the network's: not lifted over the land above it - the tube is the
    # network's, which the course's ground does not know)
    rep("  let need = 0; for (const t of [0.3, 0.45, 0.6, 0.75, 0.9, 1]) { const g = groundY(T, Cam.rx + (px - Cam.rx) * t, Cam.rz + (pz - Cam.rz) * t) + (t < 1 ? 0.6 : 1.1); need = Math.max(need, (g - ay) / t - (py - ay)); }",
        "  let need = 0; const w88 = W86.on && W86.T === T; if (!(w88 && W86.inTun(c))) for (const t of [0.3, 0.45, 0.6, 0.75, 0.9, 1]) { const qx = Cam.rx + (px - Cam.rx) * t, qz = Cam.rz + (pz - Cam.rz) * t, g = (w88 ? W86.camGround(qx, qz, ay, groundY(T, qx, qz)) : groundY(T, qx, qz)) + (t < 1 ? 0.6 : 1.1); need = Math.max(need, (g - ay) / t - (py - ay)); } // (round 88: in a tunnel of the network's, not lifted over the land above it; over a road of the network's, its road the ground)")

def streets88(st, rep):
    # (round 88: the map's other roads by the course with an asphalt's grain, laid by their place on the ground - see w88Grain)
    rep("  const mats = { tarmac: new THREE.MeshLambertMaterial({ color: 0x55575a, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),",
        "  const mats = { tarmac: Object.assign(new THREE.MeshLambertMaterial({ color: 0x55575a, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), { onBeforeCompile: w88Grain, customProgramCacheKey: () => 'w88grain' }), /* (round 88: its grain) */")

def night88(st, rep):
    # (round 88: the city after dark - a share of every building's windows lit, see RW59_WIN_GLSL; the course's own highway
    # lamps' pools of light on its road; the night's measure for both kept in RW88N, from lmAnimate)
    rep("sh.vertexShader = 'attribute vec3 aWn;\\nvarying vec3 vWn;\\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\\n  vWn = aWn;');\n    sh.fragmentShader = 'varying vec3 vWn;\\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>' + RW59_WIN_GLSL); };",
        "sh.vertexShader = 'attribute vec3 aWn;\\nvarying vec3 vWn;\\nvarying vec3 vWP88;\\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\\n  vWn = aWn; vWP88 = (modelMatrix * vec4(transformed, 1.0)).xyz;'); sh.uniforms.uNight88 = RW88N; /* (round 88: its place, for its windows lit after dark) */\n    sh.fragmentShader = 'varying vec3 vWn;\\nvarying vec3 vWP88;\\nuniform float uNight88;\\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>' + RW59_WIN_GLSL); };")
    rep("    diffuseColor.rgb = mix(diffuseColor.rgb, gc, clamp(win, 0.0, 1.0) * 0.92); }`;",
        "    diffuseColor.rgb = mix(diffuseColor.rgb, gc, clamp(win, 0.0, 1.0) * 0.92);\n"
        "    /* (round 88: after dark a share of the windows lit, each its own - by its bay, its floor and its building's place - warm in homes and shops, cooler in offices and towers, a shop's front lit all along; far off, the share lit spread over the facade) */\n"
        "    if (uNight88 > 0.01) { vec2 cel88 = floor(vWn.xy); float hs88 = fract(sin(dot(cel88 + floor(vWP88.xz / 37.0) * 17.31, vec2(12.9898, 78.233))) * 43758.5453);\n"
        "      float sh88 = sty < 0.5 ? 0.42 : sty < 1.5 ? 0.5 : sty < 2.5 ? 0.6 : sty < 3.5 ? 0.25 : sty < 4.5 ? 0.3 : sty < 6.5 ? 0.12 : 0.55; float lit88 = step(hs88, sh88); vec3 lc88 = sty < 1.5 ? vec3(1.0, 0.7, 0.4) : vec3(0.78, 0.86, 1.0);\n"
        "      if (sty > 0.5 && sty < 1.5 && vWn.y < 1.0) { lit88 = 1.0; lc88 = vec3(1.0, 0.88, 0.66); }\n"
        "      totalEmissiveRadiance += lc88 * (0.7 + 0.6 * fract(hs88 * 7.13)) * uNight88 * clamp(win, 0.0, 1.0) * mix(lit88, sh88, far) * 0.55; } }`;")
    rep("function lmAnimate(LM, dt, t, wind, yaw, dark, cam) {\n  if (!LM) return;",
        "function lmAnimate(LM, dt, t, wind, yaw, dark, cam) {\n  RW88N.value = smooth(0.12, 0.5, dark || 0); /* (round 88: the night's measure, for the windows and the pools) */\n  if (!LM) return; if (LM.pool88) { LM.pool88.material.opacity = RW88N.value * 0.36; LM.pool88.visible = RW88N.value > 0.02; }")
    rep("  p.frustumCulled = false; p.visible = false; G.add(p); out.glowStreet = p;\n}\n",
        "  p.frustumCulled = false; p.visible = false; G.add(p); out.glowStreet = p; w88CoursePools(T, G, out); /* (round 88: and their pools of light on the road) */\n}\n")

def sky88(st, rep):
    # (round 88: a great city's own light in its night sky - over the Shuto network's Tokyo the horizon a warm murky glow,
    # the zenith greyed, few stars; the fog's colour, the far city's, with it)
    rep("    const hor = horA.clone().lerp(horS, Math.pow(toward, 1.5));\n",
        "    const cityK = (typeof W86 !== 'undefined' && W86.on && W86.T === this.T) ? night : 0; if (cityK > 0) for (const h of [horS, horA]) h.lerp(_c1.set('#4c3b30'), 0.62 * cityK); // (round 88: a city's glow)\n"
        "    const hor = horA.clone().lerp(horS, Math.pow(toward, 1.5));\n")
    rep("    u.uHorS.value.copy(horS); u.uHorA.value.copy(horA);",
        "    if (cityK > 0) u.uZen.value.lerp(_c1.set('#1b1a21'), 0.55 * cityK); // (round 88: the zenith greyed over a city)\n"
        "    u.uHorS.value.copy(horS); u.uHorA.value.copy(horA);")
    rep("u.uStars.value = smooth(-7, -15, el) * (1 - cloud) * (1 - 0.6 * S.moonLit * moonUp) * (1 - murk);",
        "u.uStars.value = smooth(-7, -15, el) * (1 - cloud) * (1 - 0.6 * S.moonLit * moonUp) * (1 - murk) * (1 - 0.85 * cityK);")

def credits88(st, rep):
    # (round 88: the Shuto network's sources among the credits - GSI's aerial photographs, vector map and heights, PLATEAU's
    # bridge and building models)
    rep("[Daten bearbeitet].</p>\n",
        "[Daten bearbeitet].</p>\n      <p class=\"small\">Shuto Expressway network and the land along it (Tokyo, Kanagawa): 出典 国土地理院 (GSI Japan) — シームレス空中写真を加工して作成 (aerial photographs, processed), 地理院地図Vector and 基盤地図情報 (map, heights); PLATEAU, 国土交通省 (MLIT Japan), CC BY 4.0 (bridge and building models, processed).</p>\n")

def patch(st, rep):
    world(st, rep)
    opennose(st, rep)
    solids(st, rep)
    rails85(st, rep)
    piers85(st, rep)
    cushions85(st, rep)
    notes(st, rep)
    closes87(st, rep)
    look88(st, rep)
    streets88(st, rep)
    night88(st, rep)
    sky88(st, rep)
    credits88(st, rep)

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
