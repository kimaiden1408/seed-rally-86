# Round 57: every real pit and pit road, as it is.
#  - A map road carried up a level by its layer alone (no bridge tag) stands on the ground: raised over the course only
#    where it crosses it clear of where it joins it (rwOver). The Nürburgring's start straight, its pit lane and the
#    pit lane's link from the Nordschleife are layer 1 on the map (they pass over the paddock's tunnels): they were drawn
#    as bridge decks between their ends' ground heights, floating over the pits and standing across the track by the
#    Nordschleife's T13. A side road's bridge keeps its abutments off the course (rwBridges).
#  - The pit lanes (rwIsPit: raceway=pitlane, service=pit_lane, or named so) laid whole as roads of their own (rwPits,
#    from layStage): level with the track along the pit straight, from the pit wall to the garages (the FIA's 12 m),
#    drivable as the rallycross lanes are (laneHas, jkAt, laneAt with a grid, buildGround, edgeAt); their mouths not
#    closed with bales (rwSpurs); not drawn again as side roads (rwSurfaces); the pit wall's back, the garages and the
#    columns under the floor above solid (boxes).
#  - Drawn (rwPitDraw, from rwProps): the lanes in the track's material with their lines, the pit wall's debris fence,
#    the pit buildings as built (rwPitBld) in place of the map's plain outlines (rwBuildings, rwBoxes leave them out);
#    a street circuit's garages by rule where the map has none (Monaco's).
#  - Packs made from now on keep a pit lane's flag and a pit building's (rwBuildPack).
#  - Race Friends version 14: a real circuit's pits are laid differently.
# Applied to the round 56 builds (the website's page and the artifact's: the same code). Each replacement must match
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
    mod = open(os.path.join(HERE, 'r57_pit.js'), encoding='utf-8').read()
    # ---- the module ----
    rep("// (the route planner: a circuit's one-way driven against it costs this many times its length - see RWRoute.path)",
        mod + "// (the route planner: a circuit's one-way driven against it costs this many times its length - see RWRoute.path)")
    # ---- a pit lane's mouth is not a side road closed with bales ----
    rep("const W = ways[J.way]; if (!W) continue;",
        "const W = ways[J.way]; if (!W || rwIsPit(W.t)) continue; /* (round 57: a pit lane is laid whole, open at both ends - see rwPits) */")
    # ---- a road raised by its layer alone: only where it crosses over the course ----
    rep("if (L.tu || !(L.br || (L.ly | 0) >= 1) || L.own || L.x.length < 2) return;",
        "if (L.tu || !(L.br || (L.ly | 0) >= 1) || L.own || L._laid || L.x.length < 2) return;")
    rep("    list.push({ kind, li, L, cum, len: cum[cum.length - 1], xs, bad }); });",
        "    // (round 57) carried up a level by its layer alone, not a bridge: raised only where it crosses over the course clear of\n"
        "    // where it joins it. The map's layer says a way passes over something (the Nürburgring's start straight and pit lane\n"
        "    // over the paddock's tunnels), not that it stands in the air\n"
        "    if (!L.br) { const Lt = cum[cum.length - 1], j0 = near(...at(0), 3), j1 = near(...at(Lt), 3); for (let q = xs.length - 1; q >= 0; q--) if ((j0 && xs[q].s < 15) || (j1 && xs[q].s > Lt - 15)) xs.splice(q, 1);\n"
        "      L._up = xs.length ? 1 : 0; if (!xs.length) return; }\n"
        "    list.push({ kind, li, L, cum, len: cum[cum.length - 1], xs, bad }); });")
    rep("for (const L of C.net || []) { if (L.tu || (lo && L.foot) || (!L.own && (L.br || (L.ly | 0) >= 1))) continue;",
        "for (const L of C.net || []) { if (L.tu || (lo && L.foot) || (!L.own && (L.br || L._up)) || (L._laid && T.pitL && T.pitL.length)) continue; /* (round 57: a pit lane: see rwPitDraw) */")
    rep("for (const L of C.rail || []) { if (L.tu || L.br || (L.ly | 0) >= 1) continue;",
        "for (const L of C.rail || []) { if (L.tu || L.br || L._up) continue;")
    rep("Math.hypot(q.x - x, q.z - z) < q.w / 2 + 1.5) return true; return false; };",
        "Math.hypot(q.x - x, q.z - z) < q.w / 2 + 1.5) return true; if (T.pitL && T.pitL.length && jkAt(T, x, z, 1.0)) return true; return false; };")
    rep("for (const sp of T.spurs || []) for (const q of sp.pts) mark(q); }",
        "for (const sp of T.spurs || []) for (const q of sp.pts) mark(q); for (const J of T.pitL || []) for (const q of J.pts) mark(q); }")
    # ---- a side road's bridge: no abutment on the course ----
    rep("    for (const s of [0.8, len - 0.8]) pier(s, 1.6);",
        "    for (const s of [0.8, len - 0.8]) { const [x, z, h] = at(s), lx = Math.cos(h), lz = -Math.sin(h); if ([-1, 0, 1].some(a => near(x + lx * a * bw / 2, z + lz * a * bw / 2))) continue; pier(s, 1.6); } // (round 57: never on the course)")
    # ---- the pit buildings: drawn and made solid by the pits' own code ----
    rep("  for (const b of C.bld) {\n    const X = b.x, Z = b.z, m = X.length; if (m < 3) continue;",
        "  for (const b of C.bld) {\n    const X = b.x, Z = b.z, m = X.length; if (m < 3 || b._pf) continue; // (round 57: a pit building: see rwPitBld)")
    rep("for (const b of C.bld || []) { if (nearI(b.cx, b.cz, Math.sqrt(b.a) / 2 + 26)[0] < 0) continue;",
        "for (const b of C.bld || []) { if (b._pf || nearI(b.cx, b.cz, Math.sqrt(b.a) / 2 + 26)[0] < 0) continue; /* (round 57: a pit building's walls: see rwPits) */")
    # ---- the lanes beside a track: the rallycross circuit's and a circuit's pit lanes ----
    rep("function laneHas(T) { return !!(T.sss && (T.sss.rx || T.sss.sl)); }",
        "function laneHas(T) { return !!(T.sss && (T.sss.rx || T.sss.sl)) || !!(T.pitL && T.pitL.length); } // (round 57: and a real circuit's pit lanes)")
    rep("function jkAt(T, x, z, pad) {\n  const S = T.sss; if (!S) return null; let best = null;\n  for (const J of [S.rx, S.sl]) { if (!J || !J.pts || J.pts.length < 2) continue; const r = laneAt(J, x, z, pad || 0); if (r && (!best || r.ex < best.ex)) best = r; }\n  return best;\n}",
        "function jkAt(T, x, z, pad) {\n  const S = T.sss; let best = null;\n  if (S) for (const J of [S.rx, S.sl]) { if (!J || !J.pts || J.pts.length < 2) continue; const r = laneAt(J, x, z, pad || 0); if (r && (!best || r.ex < best.ex)) best = r; }\n"
        "  if (T.pitL) { let n2 = 0, sw = 0, sy = 0; for (const J of T.pitL) { const r = laneAt(J, x, z, pad || 0); if (!r) continue; if (!best || r.ex < best.ex) best = r; if (r.ex < 0) { const wt = Math.min(1, -r.ex); sw += wt; sy += wt * r.y; n2++; } }\n"
        "    if (n2 > 1 && best && best.ln.pit) best.y = sy / sw; } // (round 57: a real circuit's pit lanes; where two overlap - a branch leaving one, a link joining it - their levels blended by how far into each the place is: no step between them)\n  return best;\n}")
    rep("  const Q = J.pts, n = Q.length; let bk = 0, bd = Infinity;\n  for (let k = 0; k < n; k++) { const dx = Q[k].x - x, dz = Q[k].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bk = k; } }",
        "  const Q = J.pts, n = Q.length; let bk = 0, bd = Infinity;\n"
        "  if (n > 64) { // (round 57: a long lane - a pit lane - by the cells its points are in)\n"
        "    let G = J._g; if (!G) { G = J._g = new SHash(8); J._hw = 0; for (let k = 0; k < n; k++) { G.add(Q[k].x, Q[k].z, k); J._hw = Math.max(J._hw, Q[k].w / 2, Q[k].wl || 0, Q[k].wr || 0); } }\n"
        "    G.query(x, z, pd + J._hw + STEP, k => { const dx = Q[k].x - x, dz = Q[k].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bk = k; } }); if (bd === Infinity) return null; }\n"
        "  else for (let k = 0; k < n; k++) { const dx = Q[k].x - x, dz = Q[k].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bk = k; } }")
    rep("  if (laneHas(T) && Math.abs(info.lat) > info.w / 2 + 4 && jkAt(T, x, z, 8)) return null; // (out on a rallycross circuit's joker lane or start lane: their own walls and tyres hold the car)",
        "  if (T.sss && laneHas(T) && Math.abs(info.lat) > info.w / 2 + 4 && jkAt(T, x, z, 8)) return null; // (out on a rallycross circuit's joker lane or start lane: their own walls and tyres hold the car)\n"
        "  if (T.pitL && Math.abs(info.lat) > info.w / 2 + 1.5) { const pj = jkAt(T, x, z, 0.4); if (pj && pj.ln.pit) return null; } // (round 57: out on a pit lane: the pit wall's back and the garages hold the car)")
    rep("  if (T.sss) for (const J of [T.sss.rx, T.sss.sl]) if (J && J.pts) for (const q of J.pts) { q.eL = q.eR = q.y; all.push(q); }",
        "  for (const J of T.pitL || []) for (const q of J.pts) { q.eL = q.eR = q.y; all.push(q); } for (const q of T.pitPad || []) { q.eL = q.eR = q.y; all.push(q); } // (round 57: a real circuit's pit lanes and the ground under its pit buildings: the land laid level to them, but under a bridge's deck)\n"
        "  if (T.sss) for (const J of [T.sss.rx, T.sss.sl]) if (J && J.pts) for (const q of J.pts) { q.eL = q.eR = q.y; all.push(q); }")
    rep("for (const p of T.sss && T.sss.lane ? P.concat(T.sss.lane) : laneHas(T) ? P.concat(T.sss.rx ? T.sss.rx.pts : [], T.sss.sl ? T.sss.sl.pts : []) : P) {",
        "for (const p of T.sss && T.sss.lane ? P.concat(T.sss.lane) : laneHas(T) ? P.concat(T.sss && T.sss.rx ? T.sss.rx.pts : [], T.sss && T.sss.sl ? T.sss.sl.pts : [], ...(T.pitL || []).map(J => J.pts)) : P) {")
    # ---- laid in layStage: after the junctions' side roads; boxes; the stage keeps them ----
    rep("  if (RWL) { rwSpurs({ pack: RWP.pack, pts, grid, cN: RWL.cN, bank,",
        "  let PIT = null; // (round 57: a real circuit's pit lanes and pit buildings: see rwPits)\n  if (RWL) { rwSpurs({ pack: RWP.pack, pts, grid, cN: RWL.cN, bank,")
    rep("{ spurs, colliders });\n    if (RWL.turn)",
        "{ spurs, colliders });\n    PIT = rwPits({ pack: RWP.pack, pts, grid, cN: RWL.cN, bank, nat: (x, z) => natAt(TL, x, z), sc: RW_SC }, { spurs, colliders });\n    if (RWL.turn)")
    rep("if (RWL) rwBoxes({ pack: RWP.pack, pts, grid, cN: RWL.cN, boxes, nat: (x, z) => natAt(TL, x, z) }); // (a real course's houses and walls by the road)",
        "if (RWL) rwBoxes({ pack: RWP.pack, pts, grid, cN: RWL.cN, boxes, nat: (x, z) => natAt(TL, x, z) }); // (a real course's houses and walls by the road)\n"
        "  if (PIT) for (const b of PIT.boxes) boxes.push(b); // (round 57: the pit wall's back, the garages at their doors, the columns under the floor above)")
    rep("slab, sss, loop: RXC });", "slab, sss, loop: RXC, pitL: PIT ? PIT.lanes : null, pitB: PIT ? { bl: PIT.bl, tmp: PIT.tmp } : null, pitPad: PIT ? PIT.pads : null });")
    # ---- the drawing ----
    rep("const tu = rwTunnels(ctx, H), b = rwBuildings(ctx, H), l = rwLines(ctx, H), s = rwSurfaces(ctx, H), br = rwBridges(ctx, H);\n  H.stats.real = ctx.T.rwStats = { buildings: b, tunnels: tu, bridges: br, ...l, ...s, ms: Math.round(performance.now() - t0) }; return H.stats.real;",
        "const tu = rwTunnels(ctx, H), b = rwBuildings(ctx, H), l = rwLines(ctx, H), s = rwSurfaces(ctx, H), br = rwBridges(ctx, H), pits = rwPitDraw(ctx, H);\n  H.stats.real = ctx.T.rwStats = { buildings: b, tunnels: tu, bridges: br, pits, ...l, ...s, ms: Math.round(performance.now() - t0) }; return H.stats.real;")
    # ---- packs made from now on keep the pits' flags ----
    rep("foot: foot ? 1 : 0 }); continue; }", "foot: foot ? 1 : 0, ...(rwIsPit(t) ? { pit: 1 } : {}) }); continue; }")
    rep("      if (o) { const [X, Z] = rwSimp(X0, Z0, 0.3); bar.push({ k: o.k, x: X, z: Z, h: rwNum(t.height) || 0, wt: o.st }); } continue; }",
        "      if (o) { const [X, Z] = rwSimp(...rwBarLine(X0, Z0, t), 0.3); bar.push({ k: o.k, x: X, z: Z, h: rwNum(t.height) || 0, wt: o.st }); } continue; } // (round 57: one drawn as an area, as its middle line)")
    rep("bld.push(Object.assign({ x: X, z: Z, cx: rwR(cx), cz: rwR(cz), a: Math.round(A), name: t.name ? String(t.name).slice(0, 40) : undefined }, B));",
        "bld.push(Object.assign({ x: X, z: Z, cx: rwR(cx), cz: rwR(cz), a: Math.round(A), name: t.name ? String(t.name).slice(0, 40) : undefined, pit: rwPitBldOf(t) || undefined }, B));")
    # ---- Race Friends: pages of round 56 and round 57 lay a real circuit's pits differently ----
    rep("        if (T.sss) { const r = T.fieldAt(x, z); if (r.np && r.nd < r.np.w / 2 + 0.4) continue; } // (a super special's lanes run close: none on another stretch of the course, or on a lane beside it)",
        "        if (T.sss) { const r = T.fieldAt(x, z); if (r.np && r.nd < r.np.w / 2 + 0.4) continue; } // (a super special's lanes run close: none on another stretch of the course, or on a lane beside it)\n"
        "        if (T.pitL && jkAt(T, x, z, 0.5)) continue; // (round 57: none on a pit lane)")
    # ---- the game's own guard rails (on a drop) never across a pit lane ----
    rep("if (T.real) for (let i = 0; i < N; i++) if (P[i].mb && P[i].mb[T.alf && T.alf[i] < 0 ? 1 - sd : sd]) P[i][key] = 0; // (round 56: none of the game's own where the map has a barrier on that side: see rwMapBars)",
        "if (T.real) for (let i = 0; i < N; i++) if (P[i].mb && P[i].mb[T.alf && T.alf[i] < 0 ? 1 - sd : sd]) P[i][key] = 0; // (round 56: none of the game's own where the map has a barrier on that side: see rwMapBars)\n    if (T.real && T.pitL) rwPitRails(T, key, sd); // (round 57: nor in a pit lane beside the course)")
    # ---- a pit lane has no crown (a joker lane's stays): where two meet, or one meets the track, no step between them ----
    rep("y: A.y + (C.y - A.y) * r.t + 0.04 * (1 - xr * xr) + 0.01,",
        "y: A.y + (C.y - A.y) * r.t + (J.pit ? 0 : 0.04 * (1 - xr * xr)) + 0.01,")
    # ---- in a pit lane, a car is placed by the course's point level with it (the lane's own), not by whatever other part of
    # the lap its last place leads the search to (Monaco's pit lane runs between the start straight and the harbour front)
    rep("if (LP && laneHas(T) && bd > (P[best].w / 2 + 1) * (P[best].w / 2 + 1)) { const j = jkAt(T, x, z, 4); if (j) { onJk = true; best = j.mi % LP; } }",
        "if (LP && laneHas(T) && bd > (P[best].w / 2 + 1) * (P[best].w / 2 + 1)) { const j = jkAt(T, x, z, 4); if (j) { onJk = true; best = j.mi % LP; } }\n"
        "  if (!onJk && T.pitL && bd > (P[best].w / 2 + 1) * (P[best].w / 2 + 1)) { const j = jkAt(T, x, z, 2); if (j && j.ln.pit) { onJk = true; const ci = T.ali && !T.rwDrawing ? rwRunNear(T, j.mi, hint | 0) : j.mi; best = LP ? ci % LP : clamp(ci, 0, N - 1); } } // (round 57: in a pit lane, by the course's point it was laid beside)")
    # ---- a course bridge's parapet left out on a side where a pit lane runs on beside it (rwPits: p.parOff) ----
    rep("    for (let s = 0; s < 2; s++) { const o = i * 2 + s; B.kind[o] = br ? 1 : 2;",
        "    for (let s = 0; s < 2; s++) { if (p.parOff & (s ? 2 : 1)) continue; /* (round 57: a pit lane on beside it there - see rwPits) */ const o = i * 2 + s; B.kind[o] = br ? 1 : 2;")
    rep("return { p, lx, lz, fx: Math.sin(p.h), fz: Math.cos(p.h), S: [[L1, y - (f.depth || 1.1)], [L1, y + 0.85], [L0, y + 0.85], [L0, y - 0.03], [-L0, y - 0.03], [-L0, y + 0.85], [-L1, y + 0.85], [-L1, y - (f.depth || 1.1)]] }; };",
        "const tL = p.parOff & 1 ? y - 0.03 : y + 0.85, tR = p.parOff & 2 ? y - 0.03 : y + 0.85; /* (round 57: no parapet on a side a pit lane runs on beside it - see rwPits) */\n"
        "      return { p, lx, lz, fx: Math.sin(p.h), fz: Math.cos(p.h), S: [[L1, y - (f.depth || 1.1)], [L1, tL], [L0, tL], [L0, y - 0.03], [-L0, y - 0.03], [-L0, tR], [-L1, tR], [-L1, y - (f.depth || 1.1)]] }; };")
    # ---- inside a pit lane, the lane's surface before a side road's stub that reaches over it ----
    rep("  let kb = -1e9; if (T.spurs && T.spurs.length) { const sv = spurSurf(T, x, z, info, SPUR_SH); if (sv && !sv.on) { if (sv.ex <= 0) return sv.y; kb = sv.kerb; } }",
        "  let kb = -1e9; if (T.spurs && T.spurs.length) { const sv = spurSurf(T, x, z, info, SPUR_SH); if (sv && !sv.on) { if (sv.ex <= 0 && !rwInPit(T, x, z)) return sv.y; kb = sv.kerb; } } // (round 57: in a pit lane, the lane's)")
    rep("function groundY(T, x, z) { let kb = -1e9; if (T.spurs && T.spurs.length) { const sv = spurSurf(T, x, z, null, SPUR_SH); if (sv && !sv.on) { if (sv.ex <= 0) return sv.y; kb = sv.kerb; } }",
        "function groundY(T, x, z) { let kb = -1e9; if (T.spurs && T.spurs.length) { const sv = spurSurf(T, x, z, null, SPUR_SH); if (sv && !sv.on) { if (sv.ex <= 0 && !rwInPit(T, x, z)) return sv.y; kb = sv.kerb; } }")
    # ---- a pit lane's sides each its own half: its middle is not halfway between them (laneAt, jkBox) ----
    rep("const A = Q[r.a], C = Q[r.a + 1], h = Math.atan2(r.ex, r.ez), lat = (x - r.px) * Math.cos(h) - (z - r.pz) * Math.sin(h), w = A.w + (C.w - A.w) * r.t, hw = w / 2, ex = Math.abs(lat) - hw; if (ex > pd) return null;",
        "const A = Q[r.a], C = Q[r.a + 1], h = Math.atan2(r.ex, r.ez), lat = (x - r.px) * Math.cos(h) - (z - r.pz) * Math.sin(h), w = A.w + (C.w - A.w) * r.t, hw = w / 2, ex = A.wl != null ? (lat >= 0 ? lat - (A.wl + (C.wl - A.wl) * r.t) : -lat - (A.wr + (C.wr - A.wr) * r.t)) : Math.abs(lat) - hw; if (ex > pd) return null; /* (round 57: a pit lane's sides, each its own half) */")
    rep("function jkBox(J) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of J.pts) { const r = q.w / 2 + 1;",
        "function jkBox(J) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of J.pts) { const r = Math.max(q.w / 2, q.wl || 0, q.wr || 0) + 1;")
    rep("const MP_V = 13,", "const MP_V = 14,")

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    page(st, rep)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
