# Round 69: the game's 29 real courses inspected point by point, and what was wrong with them fixed. Every change is
# for the real courses only (the seeded stages are laid, dressed and driven exactly as before):
#  - r69_st.js: a hairpin's line spread until no piece of it is tighter than its road allows (rw69Hairpin, after the
#    widths in rwLayout); signs, the time controls' tents and the start and finish arches kept off other parts of the
#    course (rw69OnRoad; an arch reaches over a part of the course beside it, rw69ArchFit); rocks beside the road kept
#    clear of it (rw69RockLat); the dirt dragged out of a cut bend carried along the line, not across the whole road
#    (rw69Dirt).
#  - The roadside strip of one arm of a hairpin no longer reaches over the other arm's road: a point of the course
#    facing the other way counts as another part of the road however near it is along it.
#  - A circuit's track no longer has the mud of a muddy country's tractors on it.
#  - A bridge's width as the map gives it - half as wide again as its road's lanes - is the structure's: the road over
#    it as wide as its lanes, a metre more.
#  - MP_V 20: a page of round 68 lays the courses' hairpins as they were.
# Applied to the round 68 builds (work/site68, work/art68). Each replacement must match exactly once.
# usage: python3 patches/r69.py <index.html> <site|art> <old build> <new build>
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
    mod = open(os.path.join(HERE, 'r69_st.js'), encoding='utf-8').read()
    # ---- the module, before rwCenter ----
    A = "// The road's middle line from the map's: the map draws a road as straight runs between its points; a real road bends\n"
    rep(A, mod + A)
    # ---- a hairpin's line, once the road's widths along it are known ----
    B = "  const n = CL.n, pts = K.pts, Ws = rwEaseW(CL, tagsAt, wAt, closed, WsM), Wl = rwEaseW(CL, tagsAt, v => Math.min(wAt(v), rwLanesOf(tagsAt(v), narrow).W), closed, WlM);\n"
    rep(B, B + "  K.hp69 = C.hp69 = rw69Hairpin(CL, Ws, closed, closed ? [0] : [rw69Near(CL, R, R.a), rw69Near(CL, R, R.b)]); // (round 69: no piece of a hairpin tighter than its road allows - see rw69Hairpin)\n")
    # ---- a bridge's width as the map gives it ----
    rep("  if (w > 2 && w < 30) return clamp(w, 2.6, 24);\n",
        "  if (w > 2 && w < 30) { if (rwYes(t.bridge) && !t['width:carriageway']) { const wl = rwLanesOf(t, narrow).W + 2 * rwClassOf(t).sh; if (w > 1.5 * wl) return clamp(wl + 1, 2.6, 24); } return clamp(w, 2.6, 24); } // (round 69: on a bridge, a width half as wide again as its lanes is the structure's, with its footways)\n")
    # ---- a hairpin's other arm: another part of the road for the roadside strip, however near along the road ----
    rep("dense.query(p.x, p.z, Math.max(40, 2 * EXT0 + 6), o => { if (o.spur || Math.abs(o.i - i) <= 28) return;",
        "dense.query(p.x, p.z, Math.max(40, 2 * EXT0 + 6), o => { if (o.spur || (Math.abs(o.i - i) <= 28 && !(T.real && Math.cos(o.h - p.h) < -0.25))) return; /* (round 69: on a real course a hairpin's other arm, facing the other way, is another part of the road) */")
    # ---- rocks beside a real course's road clear of it ----
    C = "    i = clamp(i, 0, N - 1); if (i < startIdx + 12 || i > finishIdx - 6) return null;\n"
    rep(C, C + "    if (pts[i].rwv != null && !o.p2 && o.cls !== 'loose') lat = rw69RockLat(pts, i, lat, o); // (round 69: its whole foot off the road)\n")
    # ---- a sign not on another part of a real course ----
    D = "    const fy = par ? Math.max(groundY(T, x, z), wt - 0.05) : groundY(T, x, z);\n    return { i, x, z, fy, yb, th, sd };\n"
    rep(D, "    if (T.real && rw69SignOnCourse(T, x, z, ux, uz, o.w)) { if (o.force && tries < 7) { L += 1.6; continue; } return null; } // (round 69: not on another part of the course)\n" + D)
    # ---- a time control's tent, likewise ----
    rep("  const tent = (i, side, col) => { const p = P[i]; const q = posAt(i, side * (p.w / 2 + Math.max(9.5, p.sh + p.dw + 6)));",
        "  const tent = (i, side, col) => { const p = P[i]; const tp = T.real ? rw69TentSpot(T, p, side, Math.max(9.5, p.sh + p.dw + 6)) : null; if (tp === false) return; if (tp) side = tp.sd; const q = posAt(i, side * (p.w / 2 + (tp ? tp.L : Math.max(9.5, p.sh + p.dw + 6)))); /* (round 69: not on another part of the course) */")
    # ---- and an arch: none where a post of it would stand on another part of the course ----
    rep("const arch = (i, text, sub, bg, fg) => { const p0 = P[i], q = beside(i),", "const arch = (i, text, sub, bg, fg) => { let p0 = P[i], q = beside(i),")
    rep("p0.w + 2.4; const g = new THREE.Group(); const pm2 = stdMat(0x222222);",
        "p0.w + 2.4; if (T.real && !q) { let af = rw69ArchFit(T, p, w); for (let k = 1; !af && k <= 6; k++) for (const s2 of [-1, 1]) { const p2 = P[clamp(i + s2 * k, 0, P.length - 1)]; af = rw69ArchFit(T, p2, p2.w + 2.4); if (af) break; } if (!af) return; p = af.p; w = af.w; } /* (round 69: over another part of the course beside it too, or a few metres along where it can stand) */ const g = new THREE.Group(); const pm2 = stdMat(0x222222);")
    # ---- the joker lap's arch: its posts off the course ----
    rep("      if (arch) { const m0 = Math.round(Lq / 2), q = Q[m0], wA = 2 * hw + 2.4,", "      if (arch) { const m0 = T.real ? rw69JokerAt(T, Q, Lq, hw) : Math.round(Lq / 2), q = Q[m0], wA = 2 * hw + 2.4, /* (round 69: where its posts are off the course) */")
    # ---- a marker post, and the map's street furniture, not on another part of a real course ----
    rep("const L = p.w / 2 + p.sh + 0.15, x = p.x + Math.cos(p.h) * sd * L, z = p.z - Math.sin(p.h) * sd * L; marks.push({ x, z, y: gY(x, z), h: p.h, sd, i, lat: sd * L }); }",
        "const L = p.w / 2 + p.sh + 0.15, x = p.x + Math.cos(p.h) * sd * L, z = p.z - Math.sin(p.h) * sd * L; if (T.real && rw69OnRoad(T, x, z, 0.3)) continue; /* (round 69: not on another part of the course) */ marks.push({ x, z, y: gY(x, z), h: p.h, sd, i, lat: sd * L }); }")
    rep("  const clear = (x, z, r) => { const g = T.fieldAt(x, z); if (g && g.np && !g.np.spur && g.nd < g.np.w / 2 + (r || 0.3)) return false; return",
        "  const clear = (x, z, r) => { const g = T.fieldAt(x, z); if (g && g.np && !g.np.spur && g.nd < g.np.w / 2 + (r || 0.3)) return false; if (rw69OnRoad(T, x, z, r || 0.3)) return false; /* (round 69: nor on any other part of the course, a side road nearer it or not) */ return")
    # ---- a rock beside one arm of a real course's hairpin not on the other arm ----
    rep("grid.query(x, z, 20, q => { if (!ok || q.r || Math.abs(q.i - i) < 8) return;",
        "grid.query(x, z, 20, q => { if (!ok || q.r || (Math.abs(q.i - i) < 8 && !(pts[i].rwv != null && Math.cos(pts[q.i].h - pts[i].h) < -0.25))) return; /* (round 69: on a real course, a hairpin's other arm however near along the road) */")
    # ---- the closed-road board at a side road's mouth, and the map's own signs, not on a real course ----
    rep("const q2 = Q[B], bx = q2.x - Math.cos(q2.h) * ms * (hw + 0.9), bz = q2.z + Math.sin(q2.h) * ms * (hw + 0.9);\n      sp.sign = { x: bx, z: bz, y: gY(bx, bz), h: q2.h };",
        "const q2 = Q[B]; let bx = q2.x - Math.cos(q2.h) * ms * (hw + 0.9), bz = q2.z + Math.sin(q2.h) * ms * (hw + 0.9);\n      if (T.real && rw69OnRoad(T, bx, bz, 0.4)) { bx = q2.x + Math.cos(q2.h) * ms * (hw + 0.9); bz = q2.z - Math.sin(q2.h) * ms * (hw + 0.9); } // (round 69: on the side road's other side where this one is on the course)\n      if (!(T.real && rw69OnRoad(T, bx, bz, 0.4))) sp.sign = { x: bx, z: bz, y: gY(bx, bz), h: q2.h };")
    rep("      const at = rw59At(T, o, hin, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z);\n",
        "      const at = rw59At(T, o, hin, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z); if (rw69OnRoad(T, at.x, at.z, 0.25)) continue; // (round 69: none on the course)\n")
    rep("      const at = rw59At(T, o, h, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z);\n",
        "      const at = rw59At(T, o, h, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z); if (rw69OnRoad(T, at.x, at.z, 0.25)) continue; // (round 69: none on the course)\n")
    # ---- a real course's road not under the water it runs through (no bridge, no ford): kept 35 cm above it ----
    rep("    D0[m] = at(along(m)); const s = Math.abs(rwNat(C,",
        "    D0[m] = at(along(m)); if (!rwYes(t.bridge) && !rwYes(t.ford) && C._rt) { const wl = rwWaterAt(C._rt, CL.x[m], CL.z[m]); if (wl !== null && D0[m] < wl + 0.35 && D0[m] > wl - 1.5) D0[m] = wl + 0.35; } /* (round 69: a road dipping into the map's water, no bridge nor ford, kept above it - well under it, the lake's level is the wrong one: see rw69WaterCap) */ const s = Math.abs(rwNat(C,")
    # ---- a lake's level held below the course where the course runs over it ----
    rep("  if (RWL) { const YL = rwHeights(RWP.pack, RWL.CL), yT =", "  if (RWL) { const YL = rwHeights(RWP.pack, RWL.CL); RWL.wcap = rw69WaterCap(RWP.pack, RWL.CL, YL); /* (round 69: see rw69WaterCap) */ const yT =")
    # ---- a circuit's track: no tractors' mud on it ----
    rep("farmMud = Math.max((BIO.mud || 0), fw * 0.6) *", "farmMud = (p.rwro ? 0 : Math.max((BIO.mud || 0), fw * 0.6)) *")
    # ---- the dirt dragged out of a cut bend, along the line on a real course ----
    rep("a[L_DIRT] = clamp(inside * 0.9 + dirt0 * 0.55 + farmMud * (0.35 + 0.65 * edge)",
        "a[L_DIRT] = clamp(inside * 0.9 + (T.real ? rw69Dirt(drag[i], carry[i], farmMud, tank, lat, line[k]) : dirt0) * 0.55 + farmMud * (0.35 + 0.65 * edge)")
    # ---- a race's version ----
    rep("const MP_V = 19,", "const MP_V = 20,")

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    page(st, rep)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
