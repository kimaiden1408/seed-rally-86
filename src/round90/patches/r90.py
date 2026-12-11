# Round 90: BeamNG.Earth read closely (notes/r90-bne-study.md) - its roads' parts, roadside and buildings as it makes
# them, in the Earth's worker (e89w.js, changed in place); and Race Friends on the Earth (claude/earth-friends-2026-12.md):
#  - e90course.js: a course on the Earth (EARTH.setCourse - a race's route, or a cruise's start road - points every
#    STEP m as the game's courses have them, so the clock, progress, cut rule, splits, finish and grid work as on any
#    course; EARTH.routeInfo, where locate finds a place on it; its gates, the line along the road ahead, the route on
#    the map), routes along the real roads (OSRM on OpenStreetMap, as BeamNG.Earth's GPS plans them), and the Earth's
#    map picking a start and a finish for Race Friends;
#  - e90mp.js: EarthMP - the host's choice in the race room's settings as a real course's (co 'rw', rw.e), every page
#    building the Earth round the start (its frame the same on every page, never set again in the race), a race's route
#    sent from the host's page as a real course's pieces are; the room's Earth row;
#  - e90w.js (in the Earth's worker): the roads' parts as BeamNG.Earth makes and places them - country lines and passing
#    zones, rounded corners and curb returns, sidewalks with curbs, crossings, stop lines, signals and signs, lamps,
#    poles and wires, delineators, guard rails, the map's walls and furniture, pitched roofs, street trees
#    (claude/earth-roads-2026-12.md); e90parts.js (the page): their atlas, materials, wires and the signals' clock.
# Applied after patches/r89.py (stamp D89A -> D90A). Each replacement must match exactly once.
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
COURSE = rd('e90course.js')
FRIENDS = rd('e90mp.js')
WORKER90 = rd('e90w.js')
PARTS = rd('e90parts.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def modules(st, rep):
    if any('</script>' in x for x in (COURSE, FRIENDS, WORKER90, PARTS)): raise SystemExit('a closing script tag inside the round 90 code')
    rep("// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====", COURSE + PARTS + "// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====")
    rep("// ==== ROUND 47: A CIRCUIT'S LAPS, TIMED AS RACING SIMS TIME THEM ====", FRIENDS + "// ==== ROUND 47: A CIRCUIT'S LAPS, TIMED AS RACING SIMS TIME THEM ====")

def course(st, rep):
    rep("  if (T.earth) return EARTH.info(x, z); // (round 89: no course on the Earth - always far off one)",
        "  if (T.earth) return T.route ? EARTH.routeInfo(x, z, hint) : EARTH.info(x, z); // (round 89: no course on the Earth - always far off one; round 90: a race's or a cruise's course on it, see EARTH.setCourse)")

def room(st, rep):
    rep('<button id="mp_co2" type="button">Real road</button></div></div>',
        '<button id="mp_co2" type="button">Real road</button><button id="mp_co3" type="button">Earth</button></div></div>')
    rep('<div class="mpopt" id="mpRwRow" hidden><span>Real course</span><select id="mpRw" aria-label="Real course"></select></div>',
        '<div class="mpopt" id="mpRwRow" hidden><span>Real course</span><select id="mpRw" aria-label="Real course"></select></div>\n'
        '        <div class="mpopt" id="mpEaRow" hidden><span>Earth</span><div class="assist"><button id="mp_ea_race" type="button">Race</button><button id="mp_ea_cruise" type="button">Cruise</button><button id="mp_ea_pick" class="ghostbtn" type="button">Pick on the map</button></div></div>\n'
        '        <p id="mpEaNote" class="small" hidden></p>')
    rep("    on('#mp_co2', 'click', () => { const e = $('#mpRw'); MPRW.pick(this, e && e.value ? e.value : 'p:' + RW_PRESETS[0].id); }); on('#mpRw', 'change', e => MPRW.pick(this, e.target.value));",
        "    on('#mp_co2', 'click', () => { const e = $('#mpRw'); MPRW.pick(this, e && e.value ? e.value : 'p:' + RW_PRESETS[0].id); }); on('#mpRw', 'change', e => MPRW.pick(this, e.target.value));\n"
        "    on('#mp_co3', 'click', () => EarthMP.choose(this)); on('#mp_ea_pick', 'click', () => EarthMP.choose(this)); on('#mp_ea_race', 'click', () => { if (this.host) EarthMP.pick(this, 'race'); }); on('#mp_ea_cruise', 'click', () => { if (this.host) EarthMP.pick(this, 'cruise'); }); // (round 90: the Earth)")
    rep("        for (const [id, show] of [['#mpLapRow', rx || (rwc && MPRW.kindOf(c.rw) === 'loop')], ['#mpRoadRow', !rx && !rwc], ['#mpFmRow', !rx]]) { const e = $(id); if (e) e.hidden = !show; } }",
        "        for (const [id, show] of [['#mpLapRow', rx || (rwc && MPRW.kindOf(c.rw) === 'loop')], ['#mpRoadRow', !rx && !rwc], ['#mpFmRow', !rx]]) { const e = $(id); if (e) e.hidden = !show; } EarthMP.renderRoom(this, c); } // (round 90: the Earth's row, and what it has none of)")
    rep("          $('#mpFacts').textContent = [T.real ?",
        "          $('#mpFacts').textContent = T.earth && EarthMP.is(c) ? EarthMP.facts(T, c, cond) : [T.real ?")
    # (a cruise ends with no places: everyone back in the room)
    rep("  endRace() {\n    const c = this.cfg; if (!this.host || !c) return;",
        "  endRace() {\n    const c = this.cfg; if (!this.host || !c) return;\n    if (c.ph === 'race' && EarthMP.is(c) && c.rw.e.md !== 'race') { this.setCfg({ ph: 'lobby', go: 0 }); return; } // (round 90: a cruise on the Earth: no places, no points)")

def friends(st, rep):
    # (the results' line: the Earth's race by its route, not the host stage's name)
    rep("    $('#mpResSub').textContent = [G.T.type ? G.T.type.name : 'Stage', `Stage ${G.T.seed}`,",
        "    $('#mpResSub').textContent = [G.T.earth ? I18N.say('The Earth') : G.T.type ? G.T.type.name : 'Stage', G.T.earth ? G.T.label || '' : `Stage ${G.T.seed}`,")
    # (on a narrow road of the Earth's - under 7 m - the grid in single file, each car a row behind the one before)
    rep("const T = G.T, rl = this.rc && this.rc.fm === 'rally', row = rl ? 0 : Math.floor(this.slot / 2), col = this.slot % 2,",
        "const T = G.T, rl = this.rc && this.rc.fm === 'rally', one = !!(T.earth && T.pts[clamp(T.startIdx - 1, 0, T.pts.length - 1)].w < 7), row = rl ? 0 : one ? this.slot : Math.floor(this.slot / 2), col = one ? 0 : this.slot % 2,")
    rep("lat = rl ? 0 : (col ? -1 : 1) * Math.min(2.7, p.w / 4);", "lat = rl || one ? 0 : (col ? -1 : 1) * Math.min(2.7, p.w / 4);")

def credits(st, rep):
    rep("Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 &amp; 2017), CC BY 4.0.</p>\n",
        "Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 &amp; 2017), CC BY 4.0. Race routes on the Earth: OSRM, routing.openstreetmap.de by FOSSGIS e.V., data © OpenStreetMap contributors (ODbL).</p>\n")

def worker(st, rep):
    # (the Earth's worker: the roads' own parts - e90w.js, before its squares' meshes)
    rep("// ---- a square's meshes and the physics' data for it ----", WORKER90 + "\n// ---- a square's meshes and the physics' data for it ----")
    rep("if (g >= 2 && C.n >= 3) { C.R = C.hw + 1.2; jun.push(C); }", "if (g >= 2 && (C.n >= 3 || r90Bend(roads, C))) { C.R = C.hw + 1.2; jun.push(C); } /* (round 90: a bend between two roads' ends too) */")
    rep("  structHeights(M);\n  return M;", "  structHeights(M);\n  try { await r90Prep(M); } catch (e) { M.r90 = false; console.warn('r90', e && e.message); } // (round 90: its own parts - see e90w.js)\n  return M;")
    # (its square: yellow paint, the props, the signals' lamps, the wires; the lines by r90Paint; the sidewalks; the
    # junctions' corners and crossings, the props, the lamps among them)
    rep("glow = [], lamps = [];\n", "glow = [], lamps = [], mky = new CM({}, W), pr = new CM({ uv: true, col: true }, W), sgl = new CM({ wn: true }, W), wires = new FBuf(4096), wk = new CM({ uv: true, col: true }, W);\n")
    rep("    if (R.surf === 0 && R.cls !== 'service' && R.cls !== 'track' && R.cls !== 'pedestrian') {", "    if (M.r90) { try { r90Paint(M, R, nx, nz, mark, mky, inSq); } catch (e) { r90Err(e); } } else if (R.surf === 0 && R.cls !== 'service' && R.cls !== 'track' && R.cls !== 'pedestrian') {")
    rep("    // (street lamps along a road through a town - see lampsOf)", "    if (M.r90) try { r90Walks(M, R, nx, nz, wk, physTri, inSq, jmb); } catch (e) { r90Err(e); } // (round 90: its sidewalks, or a lane's paving to its houses)\n    // (street lamps along a road through a town - see lampsOf; round 90: with the other props - see r90Props)")
    rep("    if (opt.lamps && (town ? R.rank <= 6.5 : R.rank <= 1) && !R.kd.every(k => k === 2)) {", "    if (!M.r90 && opt.lamps && (town ? R.rank <= 6.5 : R.rank <= 1) && !R.kd.every(k => k === 2)) {")
    rep("  // (the buildings, the water, the trees)\n  const WA = await waterP(M)", "  if (M.r90) { try { r90Junctions(M, keepTri, mark, mky, wk, physTri, inSq); } catch (e) { r90Err(e); } if (opt.props !== false) try { r90Props(M, { pr, sgl, wires, lamps, wall, inSq, opt, town }); } catch (e) { r90Err(e); } } // (round 90)\n  // (the buildings, the water, the trees)\n  const WA = await waterP(M)")
    rep("mark: mark.out(), st: st.out(),", "mark: mark.out(), mky: mky.out(), walk: wk.out(), props: pr.out(), sigl: sgl.out(), wires: wires.n ? wires.out() : null, r90: r90Stats(M), st: st.out(),")
    rep("for (const k of ['road', 'jun', 'mark', 'st', 'tun', 'bld', 'roof', 'water']) bufsOf(r[k], L);", "for (const k of ['road', 'jun', 'mark', 'mky', 'walk', 'props', 'sigl', 'st', 'tun', 'bld', 'roof', 'water']) bufsOf(r[k], L);")
    rep("'trees', 'lamps', 'glow']) if (r[k]", "'trees', 'lamps', 'glow', 'wires']) if (r[k]")
    # (the land: a sidewalk's width more laid flat beside a street; the ground under a junction's corners)
    rep("hr = roadY(M, R, k, t, exx, ezz), Fz = R.hw + flat;", "hr = roadY(M, R, k, t, exx, ezz), Fz = R.hw + flat + (M.r90 ? r90Try(() => r90SwSide(R, k, t, lx, lz, Fm.m), 0) : 0);")
    rep("      H[j * N1 + i] = h; }", "      H[j * N1 + i] = M.r90 ? r90Try(() => r90GradeJ(M, lx, lz, h), h) : h; }")
    # (the buildings: a small house's pitched roof, its walls to its eaves)
    rep("const gm = gs / gn, top = gm + H, bot = H0 > 0 ? gm + H0 : gmin - 1.5;", "const gm = gs / gn, PR = H0 > 0 || roofOnly ? null : r90Try(() => r90RoofPlan(p, pp, kind, rings, H, gm, nb, m)), top = PR ? PR.eave : gm + H, bot = H0 > 0 ? gm + H0 : gmin - 1.5;")
    rep("      const tri = earcut(flat, holes, 2), rp = kind === 'house' || kind === 'small' ? RCOL.house : RCOL.flat, rc = rp[Math.floor(hashU(nb, 11, 5) * rp.length) % rp.length], base = rf.nv;\n      for (let i = 0; i < flat.length; i += 2) rf.v(flat[i], top, flat[i + 1], 0, 1, 0, 0, 0, rc);",
        "      const tri = PR ? [] : earcut(flat, holes, 2), rp = kind === 'house' || kind === 'small' || PR ? RCOL.house : RCOL.flat, rc = rp[Math.floor(hashU(nb, 11, 5) * rp.length) % rp.length], base = rf.nv;\n      if (PR) r90RoofMesh(rf, mb, PR, rc, wcol); else for (let i = 0; i < flat.length; i += 2) rf.v(flat[i], top, flat[i + 1], 0, 1, 0, 0, 0, rc);")
    # (the junctions' discs: their asphalt laid as their widest road's - r90JUV)
    rep("ctr = [J.x, M.Sat(J.x, J.z) + 0.035, J.z, 0, 1, 0, 0.5, 0.5], ring = [];", "ctr = [J.x, M.Sat(J.x, J.z) + 0.035, J.z, 0, 1, 0, ...(M.r90 && r90JUV(M, J, J.x, J.z) || [0.5, 0.5])], ring = [];")
    rep("ring.push([x, M.Sat(x, z) + 0.035, z, 0, 1, 0, 0.5 + Math.cos(a) * 0.5, 0.5 + Math.sin(a) * 0.5]); }", "ring.push([x, M.Sat(x, z) + 0.035, z, 0, 1, 0, ...(M.r90 && r90JUV(M, J, x, z) || [0.5 + Math.cos(a) * 0.5, 0.5 + Math.sin(a) * 0.5])]); }")
    rep("  return out.n ? out.out() : null;", "  if (M.r90) try { r90StreetTrees(M, out, cap + 3000); } catch (e) { r90Err(e); } // (round 90: the streets' trees)\n  return out.n ? out.out() : null;")

def parts(st, rep):
    # (the page: the worker's settings, the new meshes drawn, the signals' clock)
    rep("w.postMessage({ k: 'init', cfg: { pack: this.packed() ? 1 : 0 } });", "w.postMessage({ k: 'init', cfg: Object.assign({ pack: this.packed() ? 1 : 0 }, r90Cfg()) });")
    rep("mk(m.road, M.road); mk(m.jun, M.jun); mk(m.mark, M.paint);", "mk(m.road, M.road); mk(m.jun, M.jun); mk(m.mark, M.paint); mk(m.mky, M.paintY); const n0 = g.children.length; mk(m.walk, M.struct, { cast: true }); for (let q = n0; q < g.children.length; q++) g.children[q].userData.p90 = 2; mk(m.props, M.props, { cast: true }); mk(m.sigl, M.sig); if (m.wires) this.wires90(g, m.wires, M); t.r90 = m.r90; for (const me of g.children) if (me.material === M.props || me.material === M.sig) me.userData.p90 = 1;")
    # (the props shown within reach of the camera, by the graphics setting)
    rep("const tR = { high: 650, medium: 450, low: 250, vlow: 0 }[lv] || 450,", "const tR = { high: 650, medium: 450, low: 250, vlow: 0 }[lv] || 450, pR90 = { high: 520, medium: 400, low: 260, vlow: 160 }[lv] || 400,")
    rep("const vb = dc < bR; for (const me of C.bld) me.visible = vb;", "const vb = dc < bR; for (const me of C.bld) me.visible = vb; const vp = dc < pR90, vw = dc < pR90 * 1.8; for (const me of C.all) if (me.userData.p90) me.visible = me.userData.p90 === 2 ? vw : vp;")
    rep("this.night();", "this.night(); this.sig90();")
    rep("const lv = Gfx.level || 'high', opt = { lamps: lv !== 'vlow',", "const lv = Gfx.level || 'high', opt = { props: lv !== 'vlow', lamps: lv !== 'vlow',")

def patch(st, rep):
    modules(st, rep); course(st, rep); room(st, rep); friends(st, rep); credits(st, rep); worker(st, rep); parts(st, rep)

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
