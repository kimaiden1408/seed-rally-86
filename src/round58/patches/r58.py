# Round 58: the Nordschleife's T13 as measured.
#  - A pack's measured fixes (fix: the track's centre and width between its white lines, from the Rhineland-Palatinate
#    survey's orthophoto): the course's line moved onto the measured centre (rwFixLine, after rwRaceSmooth in rwLayout),
#    its width the measured one, not tapered (rwLayout's survey widths, rwEaseW), the map's other lines on it moved and as
#    wide (rwFixNet).
#  - A pit stop area paved wider than a lane (apr: T13's Pitstop Area): the lane through it bounded by its measured far
#    side (rwPits: why 7, the building's front, the grass, the forecourt's walls) and laid at the terrain model's heights,
#    falling across as the surface does (cs: laneAt, buildGround); a lane inside one another lane runs through is that
#    lane's (not laid again: T13's second line); the land under its corners laid level to it (pads); no debris fence on its
#    pit wall (there is none); the building, the cabin, the pumps, the chargers, the footbridge's towers solid (rwAprBoxes).
#  - Drawn (rwAprDraw, from rwPitDraw): its painted lines, the fuel pad and pump island, the chargers, the toilet cabin,
#    the footbridge (rwFootbridge), the timed laps' start and finish line, Tribune 13 as built (rwStandDraw).
# Applied to the round 57 builds (work/site57, work/art57). Each replacement must match exactly once.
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
    mod = open(os.path.join(HERE, 'r58_t13.js'), encoding='utf-8').read()
    rep("// (the route planner: a circuit's one-way driven against it costs this many times its length - see RWRoute.path)",
        mod + "// (the route planner: a circuit's one-way driven against it costs this many times its length - see RWRoute.path)")
    # ---- the survey's credit, as its licence asks (dl-de/by-2-0: the source note the Rhineland-Palatinate survey gives,
    # the licence, and that the data were changed), under the map's in the Real roads menu ----
    rep('<p class="small">Map data © OpenStreetMap contributors (ODbL); heights from Mapterhorn and AWS Terrain Tiles.</p>',
        '<p class="small">Map data © OpenStreetMap contributors (ODbL); heights from Mapterhorn and AWS Terrain Tiles.</p>\n'
        '      <p class="small">Nordschleife T13: ©GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0 (www.govdata.de/dl-de/by-2-0), www.lvermgeo.rlp.de [Daten bearbeitet].</p>')
    # ---- the measured centre and width ----
    rep("rwPrep(C); if (C._tu) C._tu.on = false;",
        "rwPrep(C); if (C._tu) C._tu.on = false; rwFixNet(C); // (round 58: the map's other lines on a measured line - see rwFixNet)")
    rep("rwRaceSmooth(CL, v => tagsAt(v).highway === 'raceway', closed); // (a circuit's line: see rw_race)",
        "rwRaceSmooth(CL, v => tagsAt(v).highway === 'raceway', closed); // (a circuit's line: see rw_race)\n"
        "  rwFixLine(C, CL, closed); // (round 58: onto the measured centre where the pack has one - see rwFixLine)")
    rep("  K.svN = SV.any;\n",
        "  K.svN = SV.any;\n"
        "  if (CL.fk) for (let m = 0; m < CL.n; m++) if (CL.fk[m] > 0) { const v = CL.v[m], w0 = WsM[m] > 0 ? WsM[m] : wAt(v), w1 = clamp(CL.fw[m] + 0.13 + CL.fvl[m] + CL.fvr[m], 6, 42), l0 = WlM[m] > 0 ? WlM[m] : Math.min(wAt(v), rwLanesOf(tagsAt(v), narrow).W); WsM[m] = w0 + (w1 - w0) * CL.fk[m]; WlM[m] = l0 + (CL.fw[m] + 0.13 - l0) * CL.fk[m]; } // (round 58: the measured width between the white lines - their middles, so their outer edges 13 cm further - and its verges beyond them)\n")
    # (a measured width kept as measured: it is smooth already, so it is not tapered at a circuit's 1 in 20 - past T13's
    # south-east bridge the track widens by 2 m in 32 m, and the taper had left its lines up to 0.3 m inside the photo's)
    rep("W[m] = wM && wM[m] > 0 ? wM[m] : wAt(CL.v[m]); R[m] = rwTaperR(t);",
        "W[m] = wM && wM[m] > 0 ? wM[m] : wAt(CL.v[m]); R[m] = CL.fk && CL.fk[m] >= 1 ? 0.5 : rwTaperR(t);")
    rep("V0.push(hw === 'raceway' ? ((C.xz || 0) >= 0.5 ? RW_VC_RACE : RW_VC.raceway) : RW_VC[hw] || RW_VC.road); }",
        "V0.push(hw === 'raceway' ? ((C.xz || 0) >= 0.5 ? RW_VC_RACE : RW_VC.raceway) : RW_VC[hw] || RW_VC.road);\n"
        "    if (CL.fk && CL.fk[m] > 0 && CL.fy[m] === CL.fy[m]) { D0[m] += (CL.fy[m] - D0[m]) * CL.fk[m]; if (CL.fk[m] >= 0.5) { S0[m] = 0.15; T0[m] = 0; } } } // (round 58: the measured surface's height, on a bridge's deck too - see rwFixLine)")
    # ---- the pit stop area: the lane through it ----
    rep("function rwPits(K, out) {\n  const C = K.pack, P = K.pts, cN = K.cN; for (const b of C.bld || []) delete b._pf; for (const l of C.net || []) delete l._laid; for (const p of P) if (p.parOff) p.parOff = 0;",
        "function rwPits(K, out) {\n  const C = K.pack, P = K.pts, cN = K.cN; for (const b of C.bld || []) delete b._pf; for (const l of C.net || []) delete l._laid; for (const p of P) if (p.parOff) p.parOff = 0;\n"
        "  const APR = rwAprOf(C); // (round 58: the pack's pit stop areas - see rwAprOf)")
    rep("  if (!chains.length) return null; const laidIds = new Set();",
        "  if (!chains.length) return null; if (APR.length) { const cl = c => { let d = 0; for (let k = 1; k < c.x.length; k++) d += Math.hypot(c.x[k] - c.x[k - 1], c.z[k] - c.z[k - 1]); return d; }; chains.sort((a, b) => cl(b) - cl(a)); } /* (round 58: by a pit stop area, the longest lane first: the one through it) */ const laidIds = new Set();")
    rep("  const layAll = () => { for (const ch of chains) {",
        "  const layAll = () => { for (const A of APR) A.lane = null; for (const ch of chains) {\n"
        "    if (APR.some(A => A.lane && ch.x.filter((x, k) => rwAprIn(A, x, ch.z[k])).length >= 0.8 * ch.x.length)) continue; // (round 58: a lane inside a pit stop area another runs through - T13's second line - is that one's: not laid again)")
    rep("else if (gb[0] < b && gb[0] < RW_PIT_HW0 + 4) { b = gb[0] - 0.3; w = 6; } } // (any other building: up to it only if it is near - the lane is not carried across open ground to it)\n        bnd[sd][k] = b; why[sd][k] = w; }",
        "else if (gb[0] < b && gb[0] < RW_PIT_HW0 + 4) { b = gb[0] - 0.3; w = 6; } } // (any other building: up to it only if it is near - the lane is not carried across open ground to it)\n"
        "        if (APR.length) for (const A of APR) { if (!rwAprIn(A, q.x, q.z)) continue; const ab = rwAprRay(A, q.x, q.z, dxl, dzl, RW_PIT_REACH + 8); if (ab != null && ab > 0.3 && (!c || ab < c.d - P[c.i].w / 2 + 0.5)) { b = ab - 0.02; w = 7; } } // (round 58: in a pit stop area, as far as its measured far side)\n"
        "        bnd[sd][k] = b; why[sd][k] = w; }")
    rep("yv[k] = yc * (1 - f) + K.nat(x, z) * f;",
        "yv[k] = yc * (1 - f) + K.nat(x, z) * f; if (!q.mg) for (const A of APR) { const ya = rwAprY(A, x, z); if (ya != null) { yv[k] = ya; break; } } // (round 58: in a pit stop area, its measured surface)")
    rep("    for (let k = 1; k + 1 < n; k++) pts[k].h = Math.atan2(pts[k + 1].x - pts[k - 1].x, pts[k + 1].z - pts[k - 1].z);\n",
        "    for (let k = 1; k + 1 < n; k++) pts[k].h = Math.atan2(pts[k + 1].x - pts[k - 1].x, pts[k + 1].z - pts[k - 1].z);\n"
        "    // (round 58: in a pit stop area, its surface's fall across as measured - the lane's cross-slope, eased along it)\n"
        "    if (APR.length) { const cs0 = new Float64Array(n); let any = 0; for (let k = 0; k < n; k++) { const q = pts[k]; if (q.mg) continue; const a = Math.min(q.wl, q.wr, 6) - 0.3; if (!(a > 0.5)) continue; const lx = Math.cos(q.h), lz = -Math.sin(q.h);\n"
        "        for (const A of APR) { const yl = rwAprY(A, q.x + lx * a, q.z + lz * a), yr = rwAprY(A, q.x - lx * a, q.z - lz * a); if (yl != null && yr != null) { cs0[k] = clamp((yl - yr) / (2 * a), -0.06, 0.06); any = 1; break; } } }\n"
        "      if (any) for (let k = 0; k < n; k++) { let s2 = 0, c2 = 0; for (let j = Math.max(0, k - 4); j <= Math.min(n - 1, k + 4); j++) { s2 += cs0[j]; c2++; } const v = s2 / c2; if (Math.abs(v) > 1e-4) pts[k].cs = Math.round(v * 1e4) / 1e4; } }\n")
    rep("const J = { pts, pit: 1, ids: ch.ids, surf: pts[0].surf, w: Math.max(...pts.map(q => q.w)), fw: [...fws] };",
        "const J = { pts, pit: 1, ids: ch.ids, surf: pts[0].surf, w: Math.max(...pts.map(q => q.w)), fw: [...fws] };\n"
        "    for (const A of APR) if (!A.lane && pts.filter(q => rwAprIn(A, q.x, q.z)).length >= 0.3 * pts.length) { A.lane = J; J.apr = A; for (const q of pts) q.pa = 1; } // (round 58: the lane through a pit stop area)")
    rep("    for (let sd = 0; sd < 2; sd++) { const B0 = Float64Array.from(bnd[sd]), W0 = Uint8Array.from(why[sd]);",
        "    const inA = Q.map(q => APR.some(A => rwAprIn(A, q.x, q.z))); for (let sd = 0; sd < 2; sd++) { const B0 = Float64Array.from(bnd[sd]), W0 = Uint8Array.from(why[sd]);")
    rep("for (let k = 0; k < n; k++) if (W0[k] === 2 || W0[k] === 4 || W0[k] === 6) for (let j = Math.max(0, k - 2); j <= Math.min(n - 1, k + 2); j++) if (j !== k && !Q[j].mg && B0[k] < bnd[sd][j]) {",
        "for (let k = 0; k < n; k++) if (W0[k] === 2 || W0[k] === 4 || W0[k] === 6) for (let j = Math.max(0, k - 2); j <= Math.min(n - 1, k + 2); j++) if (j !== k && !Q[j].mg && B0[k] < bnd[sd][j] && !(W0[j] === W0[k] && inA[j] && inA[k])) { /* (round 58: in a pit stop area, along one wall each point is as far as that wall there - the wall runs off the lane's line) */")
    rep("for (let k = 0; k < n; k++) { for (let sd = 0; sd < 2; sd++) { if (!(bnd[sd][k] <= RW_PIT_REACH) || !why[sd][k]) { bnd[sd][k] = RW_PIT_HW0; why[sd][k] = 0; } bnd[sd][k] = clamp(bnd[sd][k], -RW_PIT_REACH, RW_PIT_REACH); }",
        "for (let k = 0; k < n; k++) { for (let sd = 0; sd < 2; sd++) { const rch = why[sd][k] === 7 ? RW_PIT_REACH + 8 : RW_PIT_REACH; /* (round 58: a pit stop area as far as its far side - see rwAprRay) */ if (!(bnd[sd][k] <= rch) || !why[sd][k]) { bnd[sd][k] = RW_PIT_HW0; why[sd][k] = 0; } bnd[sd][k] = clamp(bnd[sd][k], -rch, rch); }")
    rep("  const pads = [];\n",
        "  const pads = [];\n"
        "  // (round 58: a pit stop area's corners the lane through it does not reach: the land laid level to its measured surface)\n"
        "  for (const A of APR) { const b = A.bb; for (let x = b[0] + 1.5; x < b[1]; x += 3) for (let z = b[2] + 1.5; z < b[3]; z += 3) { if (!rwAprIn(A, x, z) || lanes.some(J => laneAt(J, x, z, 0.5))) continue; const y = rwAprY(A, x, z); if (y == null) continue;\n"
        "      pads.push({ x, z, h: 0, w: 4.6, y, sh: 0.3, shS: 0.02, dd: 0, dw: 0.6, kc: 0.5, kf: 0.5, bh: 0, nb: 0, i: -1, spur: true, pad: 1 }); } }\n")
    rep("  return { lanes, boxes, bl, tmp, pads };\n",
        "  rwAprBoxes(K, boxes); // (round 58: the building, the cabin, the pumps, the chargers, the footbridge's towers)\n  return { lanes, boxes, bl, tmp, pads };\n")
    # ---- a pit lane's surface falls across it as measured (laneAt; the land laid to its edges) ----
    rep("y: A.y + (C.y - A.y) * r.t + (J.pit ? 0 : 0.04 * (1 - xr * xr)) + 0.01,",
        "y: A.y + (C.y - A.y) * r.t + (J.pit ? ((A.cs || 0) + ((C.cs || 0) - (A.cs || 0)) * r.t) * lat : 0.04 * (1 - xr * xr)) + 0.01,")
    rep("for (const J of T.pitL || []) for (const q of J.pts) { q.eL = q.eR = q.y; all.push(q); }",
        "for (const J of T.pitL || []) for (const q of J.pts) { q.eL = q.y + (q.cs || 0) * (q.wl != null ? q.wl : q.w / 2); q.eR = q.y - (q.cs || 0) * (q.wr != null ? q.wr : q.w / 2); q.pl = 1; all.push(q); }")
    # (under a pit lane the land is laid to the lane's own surface there - its fall across included, and never over what is
    # drawn, the lane eased into the track's edge beside it: jkSurf - not to the level of its middle line)
    rep("const ADT = new Uint8Array(NA); for (let k = 0; k < NA; k++) ADT[k] = all[k].dt || 0;",
        "const ADT = new Uint8Array(NA); for (let k = 0; k < NA; k++) ADT[k] = all[k].dt || 0;\n"
        "  const ACS = new Float64Array(NA), APT = new Uint8Array(NA), AHL = new Float64Array(NA), AHR = new Float64Array(NA); for (let k = 0; k < NA; k++) if (all[k].pl) { const q = all[k]; ACS[k] = q.cs || 0; APT[k] = 1; AHL[k] = q.wl != null ? q.wl : q.w / 2; AHR[k] = q.wr != null ? q.wr : q.w / 2; } // (round 58: a pit lane's points, their surface's fall across, each side's own half - its line is not always its middle)")
    rep("        const fl = AF[k]; if (fl & 2) continue;\n        const u = Math.sqrt(d2) - AHW[k];",
        "        const fl = AF[k]; if (fl & 2) continue;\n        const u = Math.sqrt(d2) - (APT[k] ? (dx * ALX[k] + dz * ALZ[k] >= 0 ? AHL[k] : AHR[k]) : AHW[k]); // (round 58: a pit lane's each side its own)")
    rep("spurY = null, spW = 0, spS = 0,", "spurY = null, spW = 0, spS = 0, spPit = 0,")
    rep("if (u < 0) { if (fl & 1) { const wq = 1 / (Math.sqrt(d2) + 0.05); spW += wq; spS += wq * AY[k]; spurY = 1; } else {",
        "if (u < 0) { if (fl & 1) { const wq = 1 / (Math.sqrt(d2) + 0.05); spW += wq; spS += wq * (AY[k] + ACS[k] * (dx * ALX[k] + dz * ALZ[k])); spurY = 1; if (APT[k]) spPit = 1; } else {")
    rep("    if (spurY !== null) h = Math.min(spS / spW - 0.06, HIr);",
        "    if (spurY !== null) { h = Math.min(spS / spW - 0.06, HIr); if (spPit) { const sv = jkSurf(T, x, z, null, 0); if (sv) h = Math.min(h, sv.y - 0.06); } } // (round 58: under a pit lane, under its surface as drawn)")
    # ---- a course's white lines where it is measured: the measured width, off its middle where its verges differ ----
    rep("...rwPtClass(t, narrow, Ws[m], Wl[m]) }; };",
        "...rwPtClass(t, narrow, Ws[m], Wl[m]), ...(CL.flo && CL.fk[m] > 0 ? { rwlo: CL.flo[m], rwvb: [rwVB() + (CL.fvl[m] - rwVB()) * CL.fk[m], rwVB() + (CL.fvr[m] - rwVB()) * CL.fk[m]] } : {}) }; }; // (round 58: rwlo, its white lines' middle across from its own; rwvb, its verges left and right where measured - see rwFixLine)")
    rep("put(sd > 0 ? 'EL' : 'ER', i, sd * (hw - 0.065), 's', 0, 0.13)",
        "put(sd > 0 ? 'EL' : 'ER', i, sd * (hw - 0.065) + (p.rwlo || 0), 's', 0, 0.13)")
    rep("if (hw0 === 'raceway' && w > 2 * RW_VB + 3) { const e = RW_VB + 0.065; lines.push([-1, e, 's', 0], [1, -e, 's', 0]); }",
        "if (hw0 === 'raceway' && L.vbL != null && w > L.vbL + L.vbR + 3) lines.push([-1, L.vbR + 0.065, 's', 0], [1, -(L.vbL + 0.065), 's', 0]); /* (round 58: its own verges, where measured - see rwFixNet) */ else if (hw0 === 'raceway' && w > 2 * RW_VB + 3) { const e = RW_VB + 0.065; lines.push([-1, e, 's', 0], [1, -e, 's', 0]); }")
    # ---- the drawing ----
    rep("const r = jkAt(T, x, z, 2.5); if (!r || !r.ln.pit) continue; seen.add(i * 2 + s); }",
        "const r = jkAt(T, x, z, 2.5); if (!r || !r.ln.pit || (r.ln.apr && r.ln.apr.a.nf)) continue; seen.add(i * 2 + s); } // (round 58: none on a pit stop area's pit wall that has none)")
    # ---- the map's own walls that bound a pit stop area's lane (T13's pit wall where the course is not beside it - the 24
    # Hours layout leaves that part of the straight): drawn, and solid ----
    rep("const clear = (x, z, r) => { const g = T.fieldAt(x, z); if (g && g.np && g.nd < g.np.w / 2 + (r || 1.2)) return false; return !rwInTube(C, x, z, gY(x, z), (r || 1.2) + 2.5); };",
        "const clear = (x, z, r, wl) => { const g = T.fieldAt(x, z); if (g && g.np) { const p = g.np; if (wl && p.pa && p.wl != null) { const lat = (x - p.x) * Math.cos(p.h) - (z - p.z) * Math.sin(p.h); if (Math.abs(lat) < (lat >= 0 ? p.wl : p.wr) - 0.05) return false; } /* (round 58: by a pit stop area's lane, a wall is clear of it unless on its surface - its pit wall stands at its edge) */ else if (g.nd < p.w / 2 + (r || 1.2)) return false; } return !rwInTube(C, x, z, gY(x, z), (r || 1.2) + 2.5); };")
    rep("const runs = (X, Z, step, r) => { const out = []; let cur = [];", "const runs = (X, Z, step, r, wl) => { const out = []; let cur = [];")
    rep("if (clear(x, z, r)) cur.push({ x, z }); else if (cur.length)", "if (clear(x, z, r, wl)) cur.push({ x, z }); else if (cur.length)")
    rep("const k = X.length - 1; if (clear(X[k], Z[k], r)) cur.push({ x: X[k], z: Z[k] });", "const k = X.length - 1; if (clear(X[k], Z[k], r, wl)) cur.push({ x: X[k], z: Z[k] });")
    rep("for (const run of runs(w.x, w.z, 3, 0.8)) { H.lineAlong(run, 'wall',", "for (const run of runs(w.x, w.z, 3, 0.8, 1)) { H.lineAlong(run, 'wall',")
    rep("else if (w.k in RW_MB_KIND) { for (const run of runs(w.x, w.z, 2, 0.6)) {", "else if (w.k in RW_MB_KIND) { for (const run of runs(w.x, w.z, 2, 0.6, 1)) {")
    rep("if (RWL) rwBoxes({ pack: RWP.pack, pts, grid, cN: RWL.cN, boxes, nat: (x, z) => natAt(TL, x, z) });",
        "if (RWL) rwBoxes({ pack: RWP.pack, pts, grid, cN: RWL.cN, boxes, nat: (x, z) => natAt(TL, x, z), lanes: PIT ? PIT.lanes : null });")
    rep("for (let k = 0; k + 1 < w.x.length; k++) cut(w.x[k], w.z[k], w.x[k + 1], w.z[k + 1], 4, (ax, az, bx, bz) => { const [i, d] = nearI((ax + bx) / 2, (az + bz) / 2, 14); if (i < 0 || d > 12) return; piece(ax, az, bx, bz, th, (x, z) => K.nat(x, z) + H, kind); }); }",
        "for (let k = 0; k + 1 < w.x.length; k++) cut(w.x[k], w.z[k], w.x[k + 1], w.z[k + 1], 4, (ax, az, bx, bz) => { const [i, d] = nearI((ax + bx) / 2, (az + bz) / 2, 14); if (i < 0 || d > 12) { rwAprWallBox(K, w, ax, az, bx, bz, th, H, kind); return; } piece(ax, az, bx, bz, th, (x, z) => K.nat(x, z) + H, kind); }); }")
    # (the map's roads by a pit stop area: left out only where on its lane's surface or its paved corners - not as far out as
    # its lane's line is from its far side: T13's straight, where the 24 Hours layout leaves it, runs on beside the lane)
    rep("const nearRoad = pad => (x, z) => { const g = T.fieldAt(x, z); if (!(g && g.np && g.nd < g.np.w / 2 + pad)) return false; return !(g.np.nb && g.np.y - gY(x, z) > 3); };",
        "const nearRoad = pad => (x, z) => { const g = T.fieldAt(x, z); if (!(g && g.np)) return false; const p = g.np; if (p.pa && p.wl != null) { const lat = (x - p.x) * Math.cos(p.h) - (z - p.z) * Math.sin(p.h); if (Math.abs(lat) >= (lat >= 0 ? p.wl : p.wr) + 0.1) return false; } else if (p.pad) { if (g.nd >= p.w / 2) return false; } else if (!(g.nd < p.w / 2 + pad)) return false; return !(p.nb && p.y - gY(x, z) > 3); }; // (round 58: by a pit stop area's lane, only on it - see rwAprOf)")
    # (a pit lane beside the track with nothing between them keeps off its verge - the verge as wide as it is there)
    rep("q.ce = mi >= 0 ? Math.sqrt(md) - P[mi].w / 2 : 1e9; if (q.ce < 1) { q.mg = 1; if (!q.mgB) { const p = P[mi]; q.mgB = [(p.x - q.x) * lx + (p.z - q.z) * lz > 0 ? 0 : 1, q.ce - rwVB() - 0.3]; } }",
        "q.ce = mi >= 0 ? Math.sqrt(md) - P[mi].w / 2 : 1e9; if (q.ce < 1) { q.mg = 1; if (!q.mgB) { const p = P[mi]; q.mgB = [(p.x - q.x) * lx + (p.z - q.z) * lz > 0 ? 0 : 1, q.ce - (p.rwvb ? p.rwvb[side(p, q.x, q.z) >= 0 ? 0 : 1] : rwVB()) - 0.3]; } }")
    rep("else if (ce < 1) { q.mg = 1; q.mgB = [sd, ce - rwVB() - 0.3]; if (m) farC[1 - sd] = Math.min(farC[1 - sd], face - 0.05); }",
        "else if (ce < 1) { q.mg = 1; q.mgB = [sd, ce - (p.rwvb ? p.rwvb[ms] : rwVB()) - 0.3]; if (m) farC[1 - sd] = Math.min(farC[1 - sd], face - 0.05); }")
    rep("else { b = ce - rwVB() - 0.3; w = 1; if (m) farC[1 - sd] = Math.min(farC[1 - sd], face - 0.05); } } }",
        "else { b = ce - (p.rwvb ? p.rwvb[ms] : rwVB()) - 0.3; w = 1; if (m) farC[1 - sd] = Math.min(farC[1 - sd], face - 0.05); } } } // (round 58: its verge as measured - see rwFixLine)")
    # (in a pit stop area the lane keeps to the map's line - its middle is not drawn out into the open stop area, whose
    # surface reaches its far side all the same: a car following it goes as the map's lane goes, to the exit)
    rep("const O = new Float64Array(n), Wd = new Float64Array(n); for (let k = 0; k < n; k++) O[k] = (bnd[0][k] - bnd[1][k]) / 2;",
        "const O = new Float64Array(n), Wd = new Float64Array(n); for (let k = 0; k < n; k++) O[k] = inA[k] && (why[0][k] === 7 || why[1][k] === 7) ? 0 : (bnd[0][k] - bnd[1][k]) / 2; // (round 58: see rwAprOf)")
    # (in a pit stop area: a bridge's parapet is left out wherever the lane runs on beside the track on its deck - T13's exit
    # over the north-west bridge, one deck with only the track's white line between - and the course's barrier counts as
    # the lane's pit wall only where the lane is behind it: the course's barrier beyond the lane - the exit's outer wall,
    # which the track takes as its own once the pit wall has ended - is that lane's far side, not its pit wall)
    rep("const bit = side(p, q.x, q.z) >= 0 ? 1 : 2; if (p.wall && p.tag === 'bridge' && ce < 2.5) p.parOff = (p.parOff | 0) | bit;",
        "const bit = side(p, q.x, q.z) >= 0 ? 1 : 2, inAq = APR.length && APR.some(A => rwAprIn(A, q.x, q.z)); if (p.wall && p.tag === 'bridge' && (ce < 2.5 || inAq)) p.parOff = (p.parOff | 0) | bit; // (round 58: inAq - see rwAprOf)")
    rep("if (m && (back > 0 || (ce >= 1 && back > -2))) { b = back - 0.05; w = 2; wk[sd][k] = c.i * 2 + ms; }",
        "if (m && (back > 0 || (ce >= 1 && back > -2 && !inAq))) { b = back - 0.05; w = 2; wk[sd][k] = c.i * 2 + ms; }")
    rep("  B.build(G, stageChunks, true);\n  return { lanes: n, buildings: nb };",
        "  const apd = rwAprDraw(ctx, H, B); // (round 58: a pit stop area's lines and what stands there, the building - see rwAprDraw)\n  B.build(G, stageChunks, true);\n  return { lanes: n, buildings: nb, apron: apd };")

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    page(st, rep)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
