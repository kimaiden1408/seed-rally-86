# Round 59: the buildings as built and what stands by the roads, as the map (and on the Ring the state's survey) has them.
#  - The pack builder (rwBuildPack) fetches with the map's buildings their parts and every tag that shapes them, car parks
#    and their bays, and every point the game now draws; each building given its use, its roof's direction, its parts
#    (rw59Extras); the points kept with the road each stands on and the way it faces; the power lines with their towers
#    and poles, voltages and circuits; and from 12 km round, the skyline's wind turbines and tall towers (rw59Wide).
#  - Drawn (rwProps): the buildings and their parts (rwBuildings59: roofs over any square-cornered outline, mono-pitch,
#    pyramid, dome and onion roofs, a building lifted on its base, walls and windows to its use: shopfronts toward the
#    road, office bands, works' high strips, garage doors, a church's tall windows, a car park's open decks, a glasshouse),
#    grandstands as stands; on the Ring's courses the survey's 3D buildings (rw59L2Draw); the street furniture, signals,
#    lamps as mounted, power lines, car parks' bays, turbines turning and their red lights, masts and chimneys
#    (rwScenery59); the map's signs on breakable posts (rw59Signs).
#  - On a real course the game's own invented signs (bend chevrons, warning signs, a village's name boards and lamp posts)
#    are left out: the map's are drawn where they stand instead.
#  - The buildings near the course solid as the survey measured them where it has them (rw59SolidBld).
# Applied to the round 58 builds (work/site58, work/art58). Each replacement must match exactly once.
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    def cut(start, end, new):
        s = st['s']; a = s.find(start)
        if a < 0 or s.find(start, a + 1) >= 0: raise SystemExit(f'{path}: start {start[:80]!r} not once')
        b = s.find(end, a)
        if b < 0: raise SystemExit(f'{path}: end {end[:80]!r} not after start')
        st['s'] = s[:a] + new + s[b + len(end):]; st['n'] += 1
    return st, rep, cut

def page(st, rep, cut):
    mod = open(os.path.join(HERE, 'r59_scn.js'), encoding='utf-8').read()
    rep("// ==== ROUND 46: REAL ROADS (the menu's tab and its map) ====",
        mod + "\n// ==== ROUND 46: REAL ROADS (the menu's tab and its map) ====")
    # ---- the pack builder: the map's extras (see rw59Query) ----
    rep('node[amenity~"^(bench|post_box|telephone|waste_basket)$"](${bb}););out body geom qt;',
        'node[amenity~"^(bench|post_box|telephone|waste_basket|recycling|vending_machine|charging_station|shelter)$"](${bb});'
        'way["building:part"](${bb});relation["building:part"][type=multipolygon](${bb});way[amenity=parking_space](${bb});relation[amenity=parking][type=multipolygon](${bb});'
        'node[highway=speed_camera](${bb});node[traffic_sign](${bb});node[power=portal](${bb});node[barrier~"^(swing_gate|block|cycle_barrier)$"](${bb});node[emergency=fire_hydrant](${bb});'
        'node[advertising](${bb});node[man_made~"^(flagpole|street_cabinet|cross)$"](${bb});node[historic=wayside_cross](${bb});node[tourism=information](${bb});node[leisure=picnic_table](${bb});'
        'node[public_transport=platform][bus=yes](${bb}););out body geom qt; /* (round 59: and the buildings\' parts, car parks\' bays and everything that stands by the roads - see rw59Query) */')
    rep("  // each road's width from the country's survey and the map's own outlines of road surfaces (see rw_survey)\n",
        "  // (round 59: each building's use and roof, its parts; the car parks; the points with their roads and the way they\n"
        "  // face; the power lines with their supports - rw59Extras; and from 12 km round, the turbines and tall towers - rw59Wide)\n"
        "  const R59 = rw59Extras(els, F, (x, z) => nearLine(x, z, RW_COR + 320), RW_COR, bld, look); pt.splice(0, pt.length, ...R59.pt); pw.splice(0, pw.length, ...R59.pw); R59.wt = []; R59.lm = [];\n"
        "  try { let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const p of R.pl) { a0 = Math.min(a0, p[0]); a1 = Math.max(a1, p[0]); b0 = Math.min(b0, p[1]); b1 = Math.max(b1, p[1]); }\n"
        "    const dla = 12000 / 110574, dlo = 12000 / (111320 * Math.cos(o[0] * D2R)), J = await RWNet.overpass(rw59WideQuery([a0 - dla, b0 - dlo, a1 + dla, b1 + dlo].map(v => v.toFixed(5)).join(',')), 120000), m = new Map();\n"
        "    for (const el of (J && J.elements) || []) m.set(el.type[0] + el.id, el); const W = rw59Wide(m, F, rw59NearFar(RX, RZ), 12000); R59.wt = W.wt; R59.lm = W.lm; } catch (e) { }\n"
        "  // each road's width from the country's survey and the map's own outlines of road surfaces (see rw_survey)\n")
    rep("bld, lc, wat, wl, bar, pt, pw, rail, net, sea: rwSeaSum(",
        "bld, lc, wat, wl, bar, pt, pw, rail, net, bpart: R59.bpart, pk: R59.pk, ps: R59.ps, wt: R59.wt, lm: R59.lm, r59: 1, sea: rwSeaSum(")
    # (a car park drawn as surfaced: a field's grass, gravel - not paved whatever the map says)
    rep("  if (t['area:highway'] || /^(parking|fuel|marketplace)$/.test(t.amenity || '') ||",
        "  if (t.amenity === 'parking' && t.surface && rw59ParkLc(t.surface) !== 'paved') return rw59ParkLc(t.surface); // (round 59)\n  if (t['area:highway'] || /^(parking|fuel|marketplace)$/.test(t.amenity || '') ||")
    # ---- drawn ----
    rep("b = rwBuildings(ctx, H), l = rwLines(ctx, H),", "b = rwBuildings59(ctx, H), l = rwLines(ctx, H), sc = rwScenery59(ctx, H), /* (round 59) */")
    rep("{ buildings: b, tunnels: tu, bridges: br, pits, ...l, ...s, ms:", "{ buildings: b, tunnels: tu, bridges: br, pits, ...l, ...s, scn: sc, bld59: ctx.T.rwBld59, signs59: ctx.T.rwSigns59, ms:")
    cut("  // (street lamps: a pole and its lantern out over the road; poles of a power line, their wires sagging between them)\n",
        "      last = { x, y: y + h - 0.6, z }; st.poles++; } }\n",
        "  // (round 59: the street lamps and power lines as the map has them: see rwScenery59)\n")
    rep("'#include <color_fragment>' + RW_WIN_GLSL); };", "'#include <color_fragment>' + RW59_WIN_GLSL); }; // (round 59: a window style a use - see RW59_WIN_GLSL)")
    rep("  for (const b of C.bld || []) { if (b._pf || nearI(b.cx, b.cz, Math.sqrt(b.a) / 2 + 26)[0] < 0) continue; /* (round 57: a pit building's walls: see rwPits) */",
        "  for (const b of rw59SolidBld(C)) { if (b._pf || nearI(b.cx, b.cz, Math.sqrt(b.a) / 2 + 26)[0] < 0) continue; /* (round 57: a pit building's walls: see rwPits; round 59: the survey's outlines where it has them - see rw59SolidBld) */")
    # (the turbines turning as the landmarks' own do, each as big as it is; their red lights after dark)
    rep("LMK = T.landmarks = landmarks(pctx);", "LMK = T.landmarks = rw59LmMerge(T, G, landmarks(pctx)); // (round 59: a real course's turbines - see rwScenery59)")
    rep("r.ph += dt * r.w * clamp(0.25 + wind / 9, 0.2, 1.6); _lmP.set(r.x, r.y, r.z);",
        "r.ph += dt * r.w * clamp(0.25 + wind / 9, 0.2, 1.6); _lmP.set(r.x, r.y, r.z); _lmS.setScalar(r.s || 1); // (round 59: each its own size)")
    # (a real course's signs the map's, where they stand; not the game's own by rule)
    rep("const SB = signBuilder(T, inst); chevronSigns(T, SB); if (!T.sss && !T.loop) warningSigns(T, SB);",
        "const SB = signBuilder(T, inst); if (T.real) T.rwSigns59 = rw59Signs(T, SB); else { chevronSigns(T, SB); if (!T.sss && !T.loop) warningSigns(T, SB); } // (round 59: a real course's own signs, as the map has them - see rw59Signs)")
    rep("for (let i = Math.max(T.startIdx + 8, z.a + 5); i < Math.min(T.finishIdx - 8, z.b - 4); i += 12 + Math.floor(RV() * 6)) { const p = P[i]; if (!p.kerb || p.tag || p.rwhide) continue;",
        "for (let i = Math.max(T.startIdx + 8, z.a + 5); i < (T.real ? -1 : Math.min(T.finishIdx - 8, z.b - 4)); i += 12 + Math.floor(RV() * 6)) { const p = P[i]; if (!p.kerb || p.tag || p.rwhide) continue; /* (round 59: a real course's lamps the map's - see rwScenery59) */")
    rep("for (const [i, fw] of [[z.a + 2, 1], [z.b - 2, -1]]) { if (i < T.startIdx + 8 || i > T.finishIdx - 8) continue;",
        "for (const [i, fw] of T.real ? [] : [[z.a + 2, 1], [z.b - 2, -1]]) { if (i < T.startIdx + 8 || i > T.finishIdx - 8) continue; /* (round 59: a real course's place-name signs the map's) */")
    # (a crossing the map has unmarked: no zebra painted on the course there)
    rep("  for (const q of C.pt || []) { if (q.k !== 'crossing') continue; let bi = -1, bd = 9;",
        "  for (const q of C.pt || []) { if (q.k !== 'crossing' || /^(unmarked|no|informal)$/.test(q.cr || '')) continue; let bi = -1, bd = 9; // (round 59: the map's unmarked crossings unpainted)")
    # ---- the survey's credit: its 3D buildings on the Ring's courses ----
    rep("Nordschleife T13: ©GeoBasis-DE / LVermGeoRP 2026", "Nürburgring 3D buildings (LoD2) and their roofs' colours (aerial photo), Nordschleife T13: ©GeoBasis-DE / LVermGeoRP 2026")

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep, cut = mk(s, path)
    page(st, rep, cut)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
