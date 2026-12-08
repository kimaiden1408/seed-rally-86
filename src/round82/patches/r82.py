# Round 82: the map's plants and signs as OpenStreetMap records them, on every real course - the game's own and every one
# the map editor makes (notes/r82-analysis.md; claude/real-trees-and-signs-2026-12.md).
#  - The pack builder (rwBuildPack) keeps what the map says grows and what stands by the roads: its woods' leaf types,
#    cycles and species, its trees with theirs, its rows of trees, its orchards' fruit, its vineyards; every sign it hangs
#    on a point or a way, its level crossings, traffic calming, hazards, milestones, guideposts, passes and places; every
#    road's tags that put signs along it (rw82Extras). The game's own courses get the same through the same code.
#  - The game plants them: each tree where the map has it, of its species, as tall and wide as it says; rows along their
#    lines; orchards and vineyards in rows the way their plots run; woods filled out to the far woods (they stopped some
#    32 m from the road) with the kinds their tags say (rw82MapPlants, plantStage).
#  - Signs: see sign82main.js.
# Applied to round 81's builds (artifact FB38, website 45FE). Each replacement must match exactly once. The game's own
# stages (not real courses) are left exactly as they were.
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
OSM_MAIN, VEG_MAIN, SIGN_MAIN = rd('osm82main.js'), rd('veg82main.js'), rd('sign82main.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def patch(st, rep):
    # ---- the code: what the pack keeps (before round 59's extras), the plants (before the planting), the signs ----
    rep("\n// ---- the map's extra things (the pack builder's", "\n" + OSM_MAIN + "\n// ---- the map's extra things (the pack builder's")
    rep("\n// ---------- planting ----------\n", "\n" + VEG_MAIN + "\n" + SIGN_MAIN + "\n// ---------- planting ----------\n")
    # ---- the pack builder: the map's plants and signs asked for with everything else, and kept ----
    rep("node[leisure=picnic_table](${bb});node[public_transport=platform][bus=yes](${bb}););out body geom qt;",
        "node[leisure=picnic_table](${bb});node[public_transport=platform][bus=yes](${bb});${RW82_BOXQ(bb)});out body geom qt;")
    rep("  const R59 = rw59Extras(els, F, (x, z) => nearLine(x, z, RW_COR + 320), RW_COR, bld, look);",
        "  const R59 = rw59Extras(els, F, (x, z) => nearLine(x, z, RW_COR + 320), RW_COR, bld, look);\n"
        "  const R82 = rw82Extras(els, F, (x, z) => nearLine(x, z, RW_COR + 320), RW_COR, new Set(ways.map(w => +w.id).concat(net.map(n => +n.id))), (x, z) => nearLine(x, z, 3400)); // (round 82: the map's plants and signs)")
    rep("wt: R59.wt, lm: R59.lm, r59: 1,", "wt: R59.wt, lm: R59.lm, r59: 1, ...R82,")
    # ---- the planting on a real course: out past where the field looks for the nearest road point, and of the kinds
    # the map tags its woods with ----
    rep("  const clearOf = (x, z, min) => {\n    if (T.arena && x > T.arena.x0 && x < T.arena.x1 && z > T.arena.z0 && z < T.arena.z1) return null; // (an arena: nothing grows on it but grass)\n    const r = terrainFn(x, z); if (!r.np) { if (r.nd < 1e8) return null; }",
        "  const clearOf = (x, z, min, far) => {\n    if (T.arena && x > T.arena.x0 && x < T.arena.x1 && z > T.arena.z0 && z < T.arena.z1) return null; // (an arena: nothing grows on it but grass)\n    const r = terrainFn(x, z); if (!r.np) { if (r.nd < 1e8 && !(far && r.nd > 24)) return null; } // (round 82: on a real course, past the field's search for the nearest road point too)")
    rep("    const r = clearOf(x, z, min); if (!r) return;\n    const sp = pickW(c > 0.5 ? F.forest : F.open, R); if (!sp || !SPECIES[sp]) return; const y = gY(x, z), Ht = rr(7, 17);",
        "    const r = clearOf(x, z, min, !!T.real); if (!r) return; if (T.real && r.nd > 32 && R() > rw82Thin(r.nd)) return; // (round 82: the woods out past 32 m, thinner further out and on a modest chip)\n    const sp = (T.real && rw82Kind(F, rw82VgAt(T.real, x, z), 0, c > 0.5, R())) || pickW(c > 0.5 ? F.forest : F.open, R); if (!sp || !SPECIES[sp]) return; const y = gY(x, z), Ht = rr(7, 17); // (round 82: of the kind the map's wood is)")
    # (an orchard's trees are its rows now, not the woods' scatter)
    rep("const RWLC_TC = [0, 0.95, 0.42, 0.06, -1, -1, 0.6, -1, 0.12, -1, -1, -1, 0.05, -1, -1, -1, 0.35, 0.1, -1, -1];",
        "const RWLC_TC = [0, 0.95, 0.42, 0.06, -1, -1, -1, -1, 0.12, -1, -1, -1, 0.05, -1, -1, -1, 0.35, 0.1, -1, -1]; // (round 82: an orchard's trees in its rows - rw82MapPlants)")
    # ---- the map's own trees, rows, orchards and vineyards (rw82MapPlants, in place of round 46's rows and lone trees) ----
    rep("    else if (w.k === 'trees') { for (const run of runs(w.x, w.z, 7.5, 2.5))", "    else if (w.k === 'trees' && !RW82_PLANTS) { for (const run of runs(w.x, w.z, 7.5, 2.5))")
    rep("  for (const q of C.pt || []) { if (q.k !== 'tree' || !clear(q.x, q.z, 1.6)) continue;", "  for (const q of RW82_PLANTS ? [] : C.pt || []) { if (q.k !== 'tree' || !clear(q.x, q.z, 1.6)) continue;")
    rep("  // (round 59: the street lamps and power lines as the map has them: see rwScenery59)\n  return st;",
        "  // (round 59: the street lamps and power lines as the map has them: see rwScenery59)\n  if (RW82_PLANTS) { const t0 = performance.now(); st.r82 = rw82MapPlants(ctx, H, clear); st.r82.ms = Math.round(performance.now() - t0); } // (round 82)\n  return st;")
    # ---- the far woods: on a real course, stands of the trees that keep their leaves where the map's wood is evergreen or
    # needleleaved, of those that drop them where it is deciduous or broadleaved (bare in winter), the country's own mix
    # elsewhere ----
    rep("  const makeStands = snow => { if (!woods.length) return [];\n    const kinds = woods.map(e => FAR_TREE[e[0]][0])",
        "  const makeStands = (snow, W0) => { const woods = W0 || woods0; if (!woods.length) return [];\n    const kinds = woods.map(e => FAR_TREE[e[0]][0])")
    rep("  const woods = usable(F.forest), open = usable(F.open)", "  const woods = usable(F.forest), woods0 = woods, open = usable(F.open)")
    rep("  const shapes = { stand: [makeStands(!!E.snowy), snowLand ? makeStands(true) : null], lone: [makeLone(!!E.snowy), snowLand ? makeLone(true) : null] };",
        "  const shapes = { stand: [makeStands(!!E.snowy), snowLand ? makeStands(true) : null], lone: [makeLone(!!E.snowy), snowLand ? makeLone(true) : null] };\n"
        "  const VG82 = T.real && T.real.vg && T.real.vg.length ? T.real : null; // (round 82: the map's woods' leaves)\n"
        "  if (VG82) { const allF = usable(F.forest.concat(F.open)), ev = allF.filter(e => /^[NE]$/.test(RW82_LEAF[e[0]] || '')), dc = allF.filter(e => /^[BL]$/.test(RW82_LEAF[e[0]] || ''));\n"
        "    if (ev.length && dc.length) { shapes.standE = [makeStands(!!E.snowy, ev), snowLand ? makeStands(true, ev) : null]; shapes.standD = [makeStands(!!E.snowy, dc), snowLand ? makeStands(true, dc) : null]; } }")
    rep("    const y = ground(x, z); if (y == null) continue; const sw = snowAt(x, y, z) > 0.4 && snowLand ? 1 : 0, set = shapes[stand ? 'stand' : 'lone'][sw] || shapes[stand ? 'stand' : 'lone'][0]; if (!set || !set.length) continue;",
        "    const y = ground(x, z); if (y == null) continue; const vgA = stand && shapes.standE ? rw82VgAt(VG82, x, z) : null, dcd = vgA ? (vgA.cy === 'd' || (!vgA.cy && vgA.lt === 'b') ? 1 : vgA.cy === 'e' || (!vgA.cy && vgA.lt === 'n') ? 0 : 0.5) : -1;\n"
        "    const sk = dcd >= 0 ? (R() < dcd ? 'standD' : 'standE') : stand ? 'stand' : 'lone', sw = snowAt(x, y, z) > 0.4 && snowLand ? 1 : 0, set = shapes[sk][sw] || shapes[sk][0]; if (!set || !set.length) continue;")
    rep("  const D0 = 115, D1 = ", "  const D0 = T.real ? 85 : 115, D1 = ") # (round 82: on a real course its woods reach out to the far woods)
    rep("    const ramp = smooth(D0, 190, d), c = coverAt(x, z);", "    const ramp = smooth(D0, T.real ? 150 : 190, d), c = coverAt(x, z);")
    patch_signs(st, rep)

def patch_signs(st, rep):
    # ---- a real course's signs: every one the map records and the ones its road tags put along the course, each in its
    # country's design (rw82Signs, in place of round 59's three catalogues) ----
    rep("const SB = signBuilder(T, inst); if (T.real) T.rwSigns59 = rw59Signs(T, SB);", "const SB = signBuilder(T, inst); if (T.real) T.rwSigns59 = rw82Signs(T, SB);")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
