# Round 84: famous highways (notes/r84-analysis.md; claude/famous-highways-2026-12.md).
#  - The route planner snaps each waypoint to a one-way road that runs the course's way there, so a course laid along a
#    divided highway keeps to its own carriageway (the builder and the map editor alike).
#  - (more parts follow: the network's heights, decks, highway props, the courses)
# Applied to round 83's builds (artifact 4B0F, website F4CB). Each replacement must match exactly once.
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import hw84menu

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
ELEV, DECK, FAR, PROPS = rd('hw84elev.js'), rd('hw84deck.js'), rd('hw84far.js'), rd('hw84props.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def route(st, rep):
    # (a waypoint snapped to a one-way road only where it runs within 100 degrees of the course's way there - from the
    # waypoint before to the one after; none such near, the nearest road as before)
    rep("  snap(la, lo, max) { const i = Math.floor(la / RW_CELL), j = Math.floor(lo / RW_CELL), c = Math.cos(la * D2R), seen = new Set(); let best = null;",
        "  snap(la, lo, max, brg) { const i = Math.floor(la / RW_CELL), j = Math.floor(lo / RW_CELL), c = Math.cos(la * D2R), seen = new Set(); let best = null; /* (round 84: brg, the course's way there) */")
    rep("d = Math.hypot(ax + ex * t, az + ez * t) * (W.f > 2 ? 1.6 : 1);\n        if (!best || d < best.d) best =",
        "d = Math.hypot(ax + ex * t, az + ez * t) * (W.f > 2 ? 1.6 : 1);\n        if (brg != null && W.ow) { const hb = Math.atan2(ex, ez) + (W.ow < 0 ? Math.PI : 0), df = Math.abs(((hb - brg) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); if (df > 1.75) continue; }\n        if (!best || d < best.d) best =")
    rep("    return best && best.d <= (max || RW_SNAP) ? best : null; },",
        "    if (!best && brg != null) return this.snap(la, lo, max);\n    return best && best.d <= (max || RW_SNAP) ? best : null; },")
    rep("    const snapAll = async () => { const out = []; for (const p of P) { let s = this.snap(p[0], p[1], RW_SNAP); if ((!s || s.d > 6) && guided) { await this.along(p, p, 1); s = this.snap(p[0], p[1], RW_SNAP); }",
        "    const brgAt = k => { const N = P.length, a = P[k - 1] || (kind === 'loop' ? P[N - 1] : P[k]), b = P[k + 1] || (kind === 'loop' ? P[0] : P[k]); if (a === b) return null; const c = Math.cos(P[k][0] * D2R), ex = (b[1] - a[1]) * c * 111320, ez = (b[0] - a[0]) * 110574; return ex * ex + ez * ez > 4 && ex * ex + ez * ez < 9e6 ? Math.atan2(ex, ez) : null; }; // (round 84: the course's way at each waypoint, from the one before to the one after, when they are under 3 km apart)\n"
        "    const snapAll = async () => { const out = []; for (const p of P) { const bg = brgAt(P.indexOf(p)); let s = this.snap(p[0], p[1], RW_SNAP, bg); if ((!s || s.d > 6) && guided) { await this.along(p, p, 1); s = this.snap(p[0], p[1], RW_SNAP, bg); }")
    # (a course laid on the map's own ways - the game's courses, from hw84_lay.py - gives them: a waypoint snaps to one of
    # them before any other road at the same spot, so stacked tunnels and ramps that lie over each other on the map keep
    # apart; the path between waypoints keeps to them too, any other road costing three times its length)
    rep("        if (!best || d < best.d) best = { W, k, t, d, la: W.la[k] + (W.la[k + 1] - W.la[k]) * t, lo: W.lo[k] + (W.lo[k + 1] - W.lo[k]) * t }; } }",
        "        const dd = d + (this.prefer && !this.prefer.has(+W.id) ? 30 : 0); if (!best || dd < best.dd) best = { W, k, t, d, dd, la: W.la[k] + (W.la[k + 1] - W.la[k]) * t, lo: W.lo[k] + (W.lo[k + 1] - W.lo[k]) * t }; } }")
    rep("const c = gu + this.segLen(W, sk) * W.f * bk(W, d);",
        "const c = gu + this.segLen(W, sk) * W.f * bk(W, d) * (this.prefer && !this.prefer.has(+W.id) ? 3 : 1);")
    rep("say('route', 0); RWRoute.live = null; const R = await RWRoute.plan(spec.wp, spec.kind, f => say('route', f));",
        "say('route', 0); RWRoute.live = null; RWRoute.prefer = spec.ways && spec.ways.length ? new Set(spec.ways.map(Number)) : null; let R; try { R = await RWRoute.plan(spec.wp, spec.kind, f => say('route', f)); } finally { RWRoute.prefer = null; } // (round 84: spec.ways, see RWRoute.snap)")

def elev(st, rep):
    rep("\nasync function rwBuildPack(", "\n" + ELEV + DECK + "\nasync function rwBuildPack(")
    # (the builder: every road and railway on a structure round the course laid at its height; the course's line given
    # them where it is on one - see rw84Solve)
    rep("  // (the place's name: the map's for where the course's middle is, unless the course has its own)",
        "  // (round 84: the heights of every road and railway round the course that is on a structure - see rw84Solve)\n"
        "  let S84 = null, yo84 = null; try { S84 = rw84Solve(els, F, y0, hAt, (x, z) => nearLine(x, z, RW_COR + 320) <= RW_COR + 320, spec.obs); if (S84) { rw84AssignNet(net, S84); rw84AssignNet(rail, S84); yo84 = rw84CourseY(S84, RX, RZ, segW, ways, pds, prof.length); } } catch (e) { console.warn('rw84Solve', e); S84 = null; yo84 = null; }\n"
        "  // (the place's name: the map's for where the course's middle is, unless the course has its own)")
    rep("prof: new Float32Array(prof.map(h => h - y0)), pds, y0, dn, df,",
        "prof: new Float32Array(prof.map(h => h - y0)), pds, y0, ...(yo84 ? { yo: yo84, r84: 1 } : {}), dn, df,")
    # (the buildings: a measured height where a survey gives one - see rw84BhIn)
    rep("  rwUseRules({ cc, o });", "  rwUseRules({ cc, o }); const BH84 = spec.bh && spec.bh.length ? rw84BhIndex(spec.bh, F) : null; // (round 84: measured buildings - see rw84BhIn)")
    rep("const B = rwBuilding(t, A, look);", "const mh84 = BH84 ? rw84BhIn(BH84, X, Z) : null, B = rwBuilding(mh84 ? rw84BhTags(t, mh84) : t, A, look);")
    # (the railways: their own id and layer kept, so a railway on a structure is laid at its height too)
    rep("rail.push({ k: t.railway, x: X, z: Z, br: rwYes(t.bridge) ? 1 : 0, tu: rwYes(t.tunnel) ? 1 : 0 });", "rail.push({ id: el.id, k: t.railway, x: X, z: Z, br: rwYes(t.bridge) ? 1 : 0, tu: rwYes(t.tunnel) ? 1 : 0, ly: parseInt(t.layer, 10) || 0 });")
    # (a bridge of the map's that crosses the course where the course is on a structure itself, 4 m and more over the
    # ground: it passes under it, not over it)
    rep("const add = Math.max(0, P[c.ic].y + (c.tu ? (P[c.ic].rwTop || 6.8) + 0.9 : 5.6) - lin(c.s));", "const add = !c.tu && P[c.ic].y - gY(c.x, c.z) > 4 ? 0 : Math.max(0, P[c.ic].y + (c.tu ? (P[c.ic].rwTop || 6.8) + 0.9 : 5.6) - lin(c.s)); /* (round 84: the course on a structure there: under it) */")
    # (the course's line: on a structure, the height laid for it, as sure as a survey's)
    rep("    if (CL.fk && CL.fk[m] > 0 && CL.fy[m] === CL.fy[m]) {",
        "    if (C.yo && T0[m]) { const yv = rw84Yo(C, al75 ? al75[m] : along(m)); if (yv === yv) { D0[m] = yv; S0[m] = 0.3; T0[m] = 0; Y84[m] = 1; } } // (round 84: on a structure, the height laid for it - see rw84Solve)\n    if (CL.fk && CL.fk[m] > 0 && CL.fy[m] === CL.fy[m]) {")
    # (those heights kept: not spanned over as a gap in the survey, nor in a crossing's zone, nor dropped as standing off the line)
    rep("const D0 = new Float64Array(n0), S0 = new Float64Array(n0), T0 = new Uint8Array(n0), V0 = [],",
        "const D0 = new Float64Array(n0), S0 = new Float64Array(n0), T0 = new Uint8Array(n0), Y84 = new Uint8Array(n0), V0 = [],")
    rep("{ const Zf = r72CrossZone(C, CL, loop, !rwCoarse(C)); if (Zf) for (let j = 0; j < n; j++) if (Zf[src(j)]) w0[j] = 0; }",
        "{ const Zf = r72CrossZone(C, CL, loop, !rwCoarse(C)); if (Zf) for (let j = 0; j < n; j++) if (Zf[src(j)] && !Y84[src(j)]) w0[j] = 0; }")
    rep("const G75 = nF75 ? r75Tie(D0, P75, F75, T0, n0) : null;",
        "const G75 = nF75 ? r75Tie(D0, P75, F75.map((v, m) => v || Y84[m]), T0.map((v, m) => v || Y84[m]), n0) : null; /* (round 84: a stretch laid on a structure is left as laid, not tied to the survey's ground) */")
    rep("if (G75) for (let j = 0; j < n; j++) if (G75[src(j)]) w0[j] = 0;",
        "if (G75) for (let j = 0; j < n; j++) if (G75[src(j)] && !Y84[src(j)]) w0[j] = 0;")
    rep("for (let it = 0; it < 3; it++) { for (let j = 0; j < n; j++) { if (!w0[j]) continue; const r = d[j] - y[j]",
        "for (let it = 0; it < 3; it++) { for (let j = 0; j < n; j++) { if (!w0[j]) continue; if (Y84[src(j)]) { w[j] = w0[j]; continue; } const r = d[j] - y[j]")
    # (a deck of the map's other roads: at its own laid heights, still clear of the course where it crosses over it)
    rep("    const top = s => { let y = lin(s); for (const b of bumps) y += b.add * Math.max(0, 1 - ((s - b.s) / b.D) ** 2); return y; };",
        "    const bumpsY = o.L.y ? o.xs.map(c => { const base = rw84Ys(o.L, o.cum, c.s); return { s: c.s, add: base > P[c.ic].y ? Math.max(0, P[c.ic].y + (c.tu ? (P[c.ic].rwTop || 6.8) + 0.9 : 5.6) - base) : 0, D: Math.max(12, Math.min(c.s, len - c.s, 60)) }; }) : []; // (round 84: one laid over the course kept 5.6 m clear of it; one laid under it left)\n"
        "    const top = s => { const yl = o.L.y ? rw84Ys(o.L, o.cum, s) : null; let y = yl !== null ? yl : lin(s); for (const b of (yl !== null ? bumpsY : bumps)) y += b.add * Math.max(0, 1 - ((s - b.s) / b.D) ** 2); return y; }; // (round 84: a deck at its laid heights - see rw84Solve)")
    rep("pier = (s, d) => { const [x, z, h] = at(s), y = top(s), g = gY(x, z); if (!(g > -1e8) || y - 1.0 - g < 0.6) return; B.box(x, y - 1.0, z, bw - 0.2, d, -(y - 1.0 - g) - 0.6, h, conc, false, g - 0.6); };",
        "pier = (s, d) => { const [x, z, h] = at(s), y = top(s), g = gY(x, z); if (!(g > -1e8) || y - 1.0 - g < 0.6) return; if (o.L.y && y - g > 6 && bw > 6) { B.box(x, y - 1.0, z, bw - 0.4, 2.0, -1.6, h, conc, false, y - 2.6); B.box(x, y - 2.6, z, Math.min(2.4, bw * 0.3), 2.2, -(y - 2.6 - g) - 0.6, h, conc, false, g - 0.6); return; } /* (round 84: an urban viaduct's pier, a column under a cap) */ B.box(x, y - 1.0, z, bw - 0.2, d, -(y - 1.0 - g) - 0.6, h, conc, false, g - 0.6); };")
    rep("    for (let s = 12; s < len - 6; s += 24) { const [x, z] = at(s); if (top(s) - gY(x, z) > 4 && !near(x, z) && !rwOverPiers(o).some(pr => Math.abs(pr.s - s) < 8)) pier(s, 1.2); }",
        "    if (o.L.y) { for (let s = 16; s < len - 6; s += 32) for (const ds of [0, 4, -4, 8, -8, 12, -12]) { const s2 = clamp(s + ds, 2, len - 2), [x, z] = at(s2); if (top(s2) - gY(x, z) > 4 && !near(x, z) && !rw84OnGrade(T, x, z, 1.4) && !rwOverPiers(o).some(pr => Math.abs(pr.s - s2) < 8)) { pier(s2, 1.2); break; } } } else /* (round 84: a viaduct's piers every 32 m, each moved up to 12 m to stand clear of the streets under it) */\n"
        "    for (let s = 12; s < len - 6; s += 24) { const [x, z] = at(s); if (top(s) - gY(x, z) > 4 && !near(x, z) && !rwOverPiers(o).some(pr => Math.abs(pr.s - s) < 8)) pier(s, 1.2); }")
    # (the map's walls, noise barriers and rails along a deck: on its top)
    rep("path.push({ x: pts[k].x, z: pts[k].z, y: gY(pts[k].x, pts[k].z), s }); } bakeLine(",
        "path.push({ x: pts[k].x, z: pts[k].z, y: pts[k].y != null ? pts[k].y : gY(pts[k].x, pts[k].z), s }); } bakeLine(")
    rep("    if (w.k === 'wall' || w.k === 'retain' || w.k === 'noise') { const nz = w.k === 'noise'; for (const run of runs(w.x, w.z, 3, 0.8, 1)) { H.lineAlong(run,",
        "    if (w.k === 'wall' || w.k === 'retain' || w.k === 'noise') { const nz = w.k === 'noise'; for (const run of runs(w.x, w.z, 3, 0.8, 1)) { rw84Lift(T, run, gY); H.lineAlong(run,")
    rep("    else if (w.k in RW_MB_KIND) { for (const run of runs(w.x, w.z, 2, 0.6, 1)) { rwMbSweep(Bk, Bk, w, rwMbDim(w.k, w.wt, w.h, false), rwMbLinePath(run.map(p => p.x), run.map(p => p.z), gY, 2), mo); st.fences++; } }",
        "    else if (w.k in RW_MB_KIND) { const gL = (x, z) => { const y = rw84DeckAt(T, x, z, gY); return y !== null ? y : gY(x, z); }; for (const run of runs(w.x, w.z, 2, 0.6, 1)) { rwMbSweep(Bk, Bk, w, rwMbDim(w.k, w.wt, w.h, false), rwMbLinePath(run.map(p => p.x), run.map(p => p.z), gL, 2), mo); st.fences++; } } // (round 84: along a deck, on its top)")

def far(st, rep):
    # the real far country (see hw84far.js): its code with the builder's; the builder keeps the land out to 130 km; the
    # sky asks for it first, and sees it again as the car goes on
    rep("\nasync function rwBuildPack(", "\n" + FAR + "\nasync function rwBuildPack(")
    rep("seaR.push(rect.map(Math.round)); if (!coast.length) continue;",
        "seaR.push(rect.map(Math.round)); if (!coast.length) { rw84Open.push(rect); continue; } /* (round 84: a box with no coastline in it: open sea, or land - see below) */")
    rep("  const seaR = []; { const cm = 1000,", "  const seaR = [], rw84Open = []; { const cm = 1000,")
    rep("  if (!pieces.length) { if (!route.length || !isles.some(r => inside([r], route[0][0], route[0][1]))) return []; polys = [corner.slice()]; }",
        "  if (!pieces.length) { if (!route.length || !isles.some(r => inside([r], route[0][0], route[0][1]))) return Object.assign([], { isles84: isles }); polys = [corner.slice()]; } // (round 84: a box with only islands in it, the course not on one: the far heights decide - see rw84Open)")
    rep("      const S = rwSeaOf(coast, rect, F, RX, RZ); if (S) for (const A of S) wat.push({ k: 'water', o: A.o, in: A.in, wt: 'sea' }); } }",
        "      const S = rwSeaOf(coast, rect, F, RX, RZ); if (S) for (const A of S) wat.push({ k: 'water', o: A.o, in: A.in, wt: 'sea' }); if (S && !S.length && S.isles84) rw84Open.push(Object.assign(rect.slice(), { isles: S.isles84 })); } } // (round 84: open sea round islands)")
    rep("  // (the open sea as the far heights have it - their level 0, where the models end at the coast: how much of it lies",
        "  for (const q of rw84Open) { let n = 0, ns = 0; for (let j = 0; j < fnz; j++) for (let i = 0; i < fnx; i++) { const x = fx0 + i * fc, z = fz0 + j * fc; if (x < q[0] || x > q[2] || z < q[1] || z > q[3]) continue; n++; const h = FH[j * fnx + i]; if (!(h === h) || h <= 0.5) ns++; }\n"
        "    if (n >= 12 && ns >= 0.85 * n) wat.push({ k: 'water', o: [[[q[0], q[2], q[2], q[0], q[0]].map(Math.round), [q[1], q[1], q[3], q[3], q[1]].map(Math.round)]], in: (q.isles || []).map(r => [r.map(p => rwR(p[0])).concat([rwR(r[0][0])]), r.map(p => rwR(p[1])).concat([rwR(r[0][1])])]), wt: 'sea' }); } // (round 84: a box with no coastline, or only islands' coastlines, whose land is the sea's level or none at all is open sea - the middle of Tokyo Bay - its islands holes in it)\n"
        "  // (the open sea as the far heights have it - their level 0, where the models end at the coast: how much of it lies",)
    rep("  // (the open sea as the far heights have it - their level 0, where the models end at the coast: how much of it lies",
        "  let hzc84 = null; try { hzc84 = await rw84FarGrid(F, x0, z0, x1, z1); } catch (e) { hzc84 = null; } // (round 84: the land out to 130 km, for the far country - see rw84FarLand)\n  // (the open sea as the far heights have it - their level 0, where the models end at the coast: how much of it lies")
    rep("    sv: SVS ? { s: SVS.src, km: SVS.km, kmW: SVS.kmW, ah: SVS.ah } : undefined,",
        "    sv: SVS ? { s: SVS.src, km: SVS.km, kmW: SVS.kmW, ah: SVS.ah } : undefined, hzc: hzc84 || undefined,")
    rep("function farLandOf(T) {\n  if (T.farLand) return T.farLand;",
        "function farLandOf(T) {\n  if (T.farLand) return T.farLand;\n  { const R84 = typeof rw84FarLand === 'function' ? rw84FarLand(T) : null; if (R84) return T.farLand = R84; } // (round 84: the real far country, where the course has the land round it)")
    rep("    this.dome.position.copy(camera.position);\n",
        "    this.dome.position.copy(camera.position); if (this.FL && this.FL.rt) rw84FarTick(this, camera.position); // (round 84: the real far country seen again as the car goes on)\n")

def props(st, rep):
    # a highway's own things (see hw84props.js): the map's junctions, toll booths and gantries and emergency phones kept
    # in the pack with the slip roads' destinations; a pack whose own road is a motorway or a trunk road marked hw84;
    # drawn with the rest of a real course's props; its lamps alight after dark
    rep("\nasync function rwBuildPack(", "\n" + PROPS + "\nasync function rwBuildPack(")
    rep("const RW82_BOXQ = (bb) => `way[traffic_sign](${bb});",
        "const RW82_BOXQ = (bb) => `way[traffic_sign](${bb});node[highway~\"^(motorway_junction|toll_gantry)$\"](${bb});node[barrier=toll_booth](${bb});node[emergency=phone](${bb});way[man_made=bridge][\"bridge:structure\"~\"^(suspension|cable-stayed)$\"](${bb});relation[man_made=bridge][\"bridge:structure\"~\"^(suspension|cable-stayed)$\"](${bb});")
    rep("      if (t.place && t.name && (nearFar ? nearFar(q[0], q[1]) : d) <= R + 3000) { sg.push({ k: 'place'",
        "      if (t.highway === 'motorway_junction' && d <= R) { sg.push({ k: 'mj', x: q[0], z: q[1], rf: t.ref ? String(t.ref).slice(0, 12) : undefined, nm: t.name ? String(t.name).slice(0, 40) : undefined }); continue; } // (round 84: a highway's junctions, toll booths and gantries, emergency phones - see rw84HwProps)\n"
        "      if ((t.barrier === 'toll_booth' || t.highway === 'toll_gantry') && d <= R) { sg.push({ k: t.barrier === 'toll_booth' ? 'toll' : 'tgan', x: q[0], z: q[1], nm: t.name ? String(t.name).slice(0, 40) : undefined }); continue; }\n"
        "      if (t.emergency === 'phone' && d <= R) { sg.push({ k: 'sos', x: q[0], z: q[1] }); continue; }\n"
        "      if (t.place && t.name && (nearFar ? nearFar(q[0], q[1]) : d) <= R + 3000) { sg.push({ k: 'place'")
    rep("    // (a road: its tags that tell of its signs, by its id - kept for the roads the pack has)",
        "    // (round 84: a great bridge's outline - suspension or cable-stayed - its points' hull, its kind and name: see rw84HwProps)\n"
        "    if ((el.type === 'way' || el.type === 'relation') && t.man_made === 'bridge' && /^(suspension|cable-stayed)$/.test(t['bridge:structure'] || '')) { const g = el.type === 'way' ? (el.geometry || []) : [].concat(...(el.members || []).map(m => m.geometry || [])), P2 = []; for (const q of g) if (q && q.lat != null) P2.push(xz(q.lat, q.lon));\n"
        "      if (P2.length >= 3) { const H2 = rw84Hull(P2); if (H2.length >= 3 && nearAny(H2.map(q => q[0]), H2.map(q => q[1]), R)) sg.push({ k: 'gbr', st: /^(Rainbow Bridge)$/.test(t['name:en'] || '') ? 'suspension' : t['bridge:structure'], nm: String(t.name || t['name:en'] || '').slice(0, 40) || undefined, x: rwR(H2.reduce((a, q) => a + q[0], 0) / H2.length), z: rwR(H2.reduce((a, q) => a + q[1], 0) / H2.length), X: H2.map(q => q[0]), Z: H2.map(q => q[1]) }); } continue; }\n"
        "    // (a road: its tags that tell of its signs, by its id - kept for the roads the pack has)")
    rep("      put('ts', t.traffic_sign && String(t.traffic_sign).slice(0, 60));",
        "      put('ds', t.destination && String(t.destination).slice(0, 90)); put('dr', t['destination:ref'] && String(t['destination:ref']).slice(0, 40)); // (round 84: where a slip road and a motorway go - see rw84HwProps)\n"
        "      put('ts', t.traffic_sign && String(t.traffic_sign).slice(0, 60));")
    rep("'raceway', 'sport', 'est_width'], RW_TAGS50)", "'raceway', 'sport', 'est_width', 'bridge:structure', 'bridge:name'], RW_TAGS50) /* (round 84: a great bridge's kind) */")
    rep("    sv: SVS ? { s: SVS.src, km: SVS.km, kmW: SVS.kmW, ah: SVS.ah } : undefined, hzc: hzc84 || undefined,",
        "    sv: SVS ? { s: SVS.src, km: SVS.km, kmW: SVS.kmW, ah: SVS.ah } : undefined, hzc: hzc84 || undefined, hw84: (ways || []).some(w => /^(motorway|trunk)/.test(((w && w.t) || {}).highway || '')) ? 1 : undefined,")
    rep("sc = rwScenery59(ctx, H), /* (round 59) */ s = rwSurfaces(ctx, H), br = rwBridges(ctx, H), pits = rwPitDraw(ctx, H);",
        "sc = rwScenery59(ctx, H), /* (round 59) */ s = rwSurfaces(ctx, H), br = rwBridges(ctx, H), pits = rwPitDraw(ctx, H), hw84 = rw84HwProps(ctx, H); // (round 84: a highway's own things)")
    rep("bld59: ctx.T.rwBld59, signs59: ctx.T.rwSigns59, ms: Math.round(performance.now() - t0) };",
        "bld59: ctx.T.rwBld59, signs59: ctx.T.rwSigns59, hw84, ms: Math.round(performance.now() - t0) };")
    rep("function rw59LmMerge(T, G, out) {\n  if (!T.rwSpin || !T.rwSpin.length) return out;",
        "function rw59LmMerge(T, G, out) {\n  rw84LampGlow(T, G, out); // (round 84: a highway's lamps alight after dark)\n  if (!T.rwSpin || !T.rwSpin.length) return out;")
    rep("if (LM.glowRed) { LM.glowRed.material.opacity = on * bl; LM.glowRed.visible = on * bl > 0.02; }",
        "if (LM.glowRed) { LM.glowRed.material.opacity = on * bl; LM.glowRed.visible = on * bl > 0.02; } if (LM.glowStreet) { LM.glowStreet.material.opacity = on * 0.9; LM.glowStreet.visible = on > 0.02; } // (round 84)")

KMS = json.load(open(os.path.join(HERE, '../notes/r84-km.json'))) if os.path.exists(os.path.join(HERE, '../notes/r84-km.json')) else {}

def look(st, rep):
    # the Alpine foreland (Bavaria's and Upper Austria's, the Swiss plateau): green farmland and spruce woods below 900 m,
    # not the high heath the rest of central Europe's high ground is given (the A8 over the Irschenberg)
    rep("  if (N && lat > 45 && lat < 56 && lon > -5 && lon < 30) return alt > 450 ? 'range' : 'lanes';",
        "  if (N && lat > 47.2 && lat < 48.4 && lon > 7 && lon < 13.3 && alt < 900) return 'lanes'; // (round 84: the Alpine foreland - green farmland and spruce, not the high heath)\n  if (N && lat > 45 && lat < 56 && lon > -5 && lon < 30) return alt > 450 ? 'range' : 'lanes';")

def water(st, rep):
    # no water in a real tunnel's tube; the sea only where the map has the sea (see rw84SeaHere)
    rep("function waterLevelAt(T, x, z) {\n  let lv = wcLevelAt(T, x, z, 0.3, 5);",
        "function waterLevelAt(T, x, z) {\n  if (T.real && T.real.hzc && T.rwTun && !_rwTunOff && rwTunFloor(T, x, z) !== null) return null; // (round 84: in a real tunnel's tube, under a river or the sea: dry)\n  let lv = wcLevelAt(T, x, z, 0.3, 5);")
    rep("if (lv === null && T.land.sea && c.y < T.land.sea.y + 3) lv = T.land.sea.y; }",
        "if (lv === null && T.land.sea && c.y < T.land.sea.y + 3 && rw84SeaHere(T, c.x, c.z)) lv = T.land.sea.y; } /* (round 84: where the map has the sea) */")
    rep("    if (T.land.sea) for (const wh of W) { if (wh.g === undefined) continue; const depth = T.land.sea.y - Math.max(wh.g, wh.yw - R0);",
        "    if (T.land.sea) for (const wh of W) { if (wh.g === undefined || !rw84SeaHere(T, wh.x, wh.z)) continue; const depth = T.land.sea.y - Math.max(wh.g, wh.yw - R0); /* (round 84: where the map has the sea) */")
    rep("function riverAt(T, x, z) { const lv = wcLevelAt(T, x, z, 0.3, 4); return lv !== null ? lv : T.land && T.land.sea ? T.land.sea.y : null; }",
        "function riverAt(T, x, z) { const lv = wcLevelAt(T, x, z, 0.3, 4); return lv !== null ? lv : T.land && T.land.sea && rw84SeaHere(T, x, z) ? T.land.sea.y : null; } // (round 84: where the map has the sea)")
    rep("function inLake(T, lakes, x, z) { if (T.land && T.land.sea) { const y = groundAt(T, x, z); if (y != null && y < T.land.sea.y + 0.8) return true; }",
        "function inLake(T, lakes, x, z) { if (T.land && T.land.sea && rw84SeaHere(T, x, z)) { const y = groundAt(T, x, z); if (y != null && y < T.land.sea.y + 0.8) return true; } /* (round 84: where the map has the sea) */")
    rep("    if (T.land.sea) { const sea = new THREE.Mesh(new THREE.CircleGeometry(9000, 72)",
        "    if (T.land.sea && !(T.real && T.real.hzc)) { const sea = new THREE.Mesh(new THREE.CircleGeometry(9000, 72)") # (round 84: a course built from now on has its sea drawn as the map's - see rw84SeaSheets)
    rep("  const { T, E, G, gY } = ctx, C = T.real, out = { water: 0, net: 0, rail: 0 };\n  const wmat = ",
        "  const { T, E, G, gY } = ctx, C = T.real, out = { water: 0, net: 0, rail: 0, sea84: rw84SeaSheets(ctx) }; // (round 84: its sea as the map has it)\n  const wmat = ")
    rep("  if (T.land.sea) lv = lv === null ? T.land.sea.y : Math.max(lv, T.land.sea.y);\n  return lv;",
        "  if (T.land.sea && (!T.real || rw84SeaHere(T, x, z))) lv = lv === null ? T.land.sea.y : Math.max(lv, T.land.sea.y); // (round 84: on a real course, where the map has the sea)\n  return lv;")

def crowd(st, rep):
    # no spectators along a motorway: a course whose own road is a motorway or trunk road (hw84) keeps its marshals and its
    # start, but no crowds by the road
    rep("  const S = K.sea; if (S && S.on && T.land) T.land.sea = { y: -(K.y0 || 0), nx: S.d[0], nz: S.d[1], w: S.w, T: 0, Hc: 1, c0: 0 };\n  return T;\n}",
        "  const S = K.sea; if (S && S.on && T.land) T.land.sea = { y: -(K.y0 || 0), nx: S.d[0], nz: S.d[1], w: S.w, T: 0, Hc: 1, c0: 0 };\n  if (K.hw84 && T.props) T.props = T.props.filter(p => p.kind !== 'crowd'); // (round 84: no crowds along a motorway)\n  return T;\n}")

def winter(st, rep):
    # a motorway in winter is ploughed and salted: the snow on the country beside it, its lanes clear and wet (a fifth of
    # the country's snow reaches them: some along the edges, ice only where it is coldest), save while it snows
    rep("const ls = new Float32Array(N); if (Wn) for (let i = 0; i < N; i++) ls[i] = P[i].rwtu ? 0 : snowCover(T, P[i].x, P[i].y, P[i].z) * (0.75 + 0.5 * shade[i]);",
        "const ls = new Float32Array(N), plough84 = T.real && T.real.hw84 ? 0.2 : 1; if (Wn) for (let i = 0; i < N; i++) ls[i] = P[i].rwtu ? 0 : snowCover(T, P[i].x, P[i].y, P[i].z) * (0.75 + 0.5 * shade[i]) * plough84; // (round 84: a motorway ploughed and salted)")

def sky(st, rep):
    # the skyline's towers within 3 km (see rw84SkyOf): the wide query asks for buildings 100 m tall and more; drawn with
    # the other landmarks
    rep("node[man_made~\"^(mast|tower|chimney|water_tower)$\"][height](${bb});way[man_made~\"^(chimney|water_tower|tower)$\"][height](${bb}););out body geom qt;`;",
        "node[man_made~\"^(mast|tower|chimney|water_tower)$\"][height](${bb});way[man_made~\"^(chimney|water_tower|tower)$\"][height](${bb});way[building][height~\"^[1-9][0-9][0-9]\"](${bb});relation[building][height~\"^[1-9][0-9][0-9]\"](${bb});way[\"building:part\"][height~\"^[1-9][0-9][0-9]\"](${bb});way[building][\"building:levels\"~\"^([4-9][0-9]|[1-9][0-9][0-9])$\"](${bb}););out body geom qt;`; /* (round 84: and the skyline's towers - see rw84SkyOf) */")
    rep("if (el.type === 'way' && el.geometry && el.geometry.length) { la = 0; lo = 0; let n = 0; for (const p of el.geometry) { if (!p) continue; la += p.lat; lo += p.lon; n++; } if (!n) continue; la /= n; lo /= n; }",
        "if (el.type === 'way' && el.geometry && el.geometry.length) { la = 0; lo = 0; let n = 0; for (const p of el.geometry) { if (!p) continue; la += p.lat; lo += p.lon; n++; } if (!n) continue; la /= n; lo /= n; } else if (el.type === 'relation' && el.members) { la = 0; lo = 0; let n = 0; for (const m of el.members) for (const p of m.geometry || []) { if (!p) continue; la += p.lat; lo += p.lon; n++; } if (!n) continue; la /= n; lo /= n; } /* (round 84: a multipolygon's middle too) */")
    rep("    const mm = t.man_made || '', h = rwNum(t.height); if (!(h > 25)) continue; // (only those the map gives a height: none drawn as tall as a guess)",
        "    const mm = t.man_made || '', h = rwNum(t.height) || (t.building && !t.man_made && rwNum(t['building:levels']) >= 40 ? Math.round(rwNum(t['building:levels']) * 3.4) : 0); if (!(h > 25)) continue; // (only those the map gives a height: none drawn as tall as a guess; round 84: a tower of 40 storeys or more without one, 3.4 m a storey)\n"
        "    if ((t.building || t['building:part']) && !mm) { const S84 = rw84SkyOf(el, t, F, 3000, d, h); if (S84) lm.push(S84); continue; } // (round 84: a skyline tower, or a tower's part)")
    rep("for (const m of C.lm || []) { const y = rw59FarY(T, m.x, m.z, gY); if (!(y > -1e8)) continue; const h = m.h || 60;",
        "for (const m of C.lm || []) { const y = rw59FarY(T, m.x, m.z, gY); if (!(y > -1e8)) continue; const h = m.h || 60; if (m.k === 'sky') { if (m.X && m.X.length > 2) { rw84Sky(B, m, y); st.landmarks++; } continue; } // (round 84: a skyline tower)")

def memory(st, rep):
    # (a car's shade kept the stage it was last laid on - its place on that stage's road, found again from there each
    # frame - until 300 frames had gone by without it; in the menu no frame goes by, so every course opened there stayed
    # in memory while another was opened after it: after a dozen of the large highways the page ran out. A new stage now
    # lets the shades forget the last one; they find their place on the new road the next time they are drawn)
    rep("function buildStage(T) {\n  Duel.drop(); gameState().rxScreen = null; if (stageGroup) { scene.remove(stageGroup); disposeGroup(stageGroup); }",
        "function buildStage(T) {\n  Duel.drop(); gameState().rxScreen = null; if (stageGroup) { scene.remove(stageGroup); disposeGroup(stageGroup); }\n  // (round 84: the cars' shades let the last stage go - each kept the stage it was last laid on until 300 frames had gone\n  // by without it, and in the menu none go by, so every course opened there stayed in memory)\n  for (const s of CarShade.L) { s.T = null; s.info = null; s.hint = null; s.q = { wi: {}, x: 0, z: 0 }; s.sc = { a: -1, b: 0, c: 0, S: null }; }")

def patch(st, rep):
    memory(st, rep)
    route(st, rep)
    elev(st, rep)
    far(st, rep)
    props(st, rep)
    hw84menu.menu(st, rep, KMS)
    look(st, rep)
    water(st, rep)
    crowd(st, rep)
    winter(st, rep)
    sky(st, rep)

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
