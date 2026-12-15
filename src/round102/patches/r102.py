# Round 102: roads and their sides (claude/earth-more-real-2026-12.md). Applied after patches/r101.py (stamp D101 -> D102;
# the website's page from its round 101 one). Each replacement must match exactly once; round 102's own worker code is in
# e102net.js. Comments inside a replaced line are block comments (a // would swallow the rest).
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

NET = rd('e102net.js')
PAGE = rd('e102page.js')

def code(st, rep):
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 102 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def anchors(st, rep):
    # (a connector tied to a road's piece only where the piece passes by it)
    rep("for (const [a, s, cid] of anc) { const C = cons.get(cid); if (!C) continue; const end = s < 1.5 ? 0 : s > S[n - 1] - 1.5 ? 1 : -1;",
        "for (const [a, s, cid] of anc) { const C = cons.get(cid); if (!C) continue; if (n102Far(X, Z, S, n, s, C)) continue; /* (round 102: not one a kilometre off) */ const end = s < 1.5 ? 0 : s > S[n - 1] - 1.5 ? 1 : -1;")

def walks(st, rep):
    # (a sidewalk's way out from the road: from the row's middle column - round 98 gave streets under 9 m three columns
    # across, and the right-hand sidewalk took its third, its own edge, as the middle: no way out, the walk a black fin)
    rep("const a = P3(r.row[col]), c = P3(r.row[2]); let ox = a[0] - c[0], oz = a[2] - c[2];",
        "const a = P3(r.row[col]), c = P3(r.row[r.row.length >> 1]); /* (round 102: the middle of 3 or 5) */ let ox = a[0] - c[0], oz = a[2] - c[2];")

def orient(st, rep):
    # (the two-sided street meshes wound as their normals face)
    rep("walk: wk.out(), props: pr.out(), sigl: sgl.out(), wires: wires.n ? wires.out() : null, r90: r90Stats(M), st: st.out(), tun: tun.out(),",
        "walk: n102Orient(wk.out()), props: n102Orient(pr.out()), sigl: sgl.out(), wires: wires.n ? wires.out() : null, r90: r90Stats(M), st: n102Orient(st.out()), tun: n102Orient(tun.out()), /* (round 102) */")

def lots(st, rep):
    # (the map's car parks: read with the square's parts, the land laid under them, paved, driven on, their bays painted)
    rep("M.town = !!M.bld && M.bld.nb > 350; try { M.urb99 = await n99Urban(M); } catch (e) { M.urb99 = null; }",
        "M.town = !!M.bld && M.bld.nb > 350; try { M.urb99 = await n99Urban(M); } catch (e) { M.urb99 = null; } try { M.lots = n102LotsOf(M, await baseTile(M.tx >> 1, M.ty >> 1)); } catch (e) { M.lots = null; } /* (round 102: the car parks) */")
    rep("      const yb = n91Y(M, lx, lz, h + 1.2); if (yb !== null && n91.k === 1 && yb < h + 0.35) h = yb - 0.35; }",
        "      if (M.lots && n102InLot(M, lx, lz)) h = n102LotY(M, lx, lz) - 0.08; /* (round 102: under a car park) */ const yb = n91Y(M, lx, lz, h + 1.2); if (yb !== null && n91.k === 1 && yb < h + 0.35) h = yb - 0.35; }")
    rep("  if (M.net && M.net.T) { try { n91Emit(M, keepTri); } catch (e) { r90Err(e); } try { n91Walks(M, wk, physTri, inSq); } catch (e) { r90Err(e); } } // (round 91: the roads as one surface)",
        "  if (M.net && M.net.T) { try { n91Emit(M, keepTri); } catch (e) { r90Err(e); } try { n91Walks(M, wk, physTri, inSq); } catch (e) { r90Err(e); } } // (round 91: the roads as one surface)\n"
        "  const D102 = { a: new CM({ uv: true, col: true }, W, 2), g: new CM({ uv: true, col: true }, W, 2) }; if (M.lots && M.net && M.net.T) { try { n102Lots(M, D102, rdx, jmb, road, W, physTri, inSq); } catch (e) { r90Err(e); } try { n102Bays(M, mark, inSq); } catch (e) { r90Err(e); } } /* (round 102: the car parks) */ if (M.r90 && M.net && M.net.T) try { n102Shoulders(M, D102, physTri, inSq); } catch (e) { r90Err(e); } /* (round 102: country roads' edges) */")
    rep("roadC: rdx[4] ? rdx[4].out() : null, mark: n91Paint",
        "roadC: rdx[4] ? rdx[4].out() : null, lotA: D102.a.out(), lotG: D102.g.out(), /* (round 102) */ mark: n91Paint")

def page(st, rep):
    # (the page: the car parks' materials and meshes)
    if '</script>' in PAGE: raise SystemExit('a closing script tag inside the round 102 page code')
    rep("function roadTex(kind, E, lo) { // (lo: the coarse one even on an upper setting - a kind the stage's road never has)",
        PAGE + "function roadTex(kind, E, lo) { // (lo: the coarse one even on an upper setting - a kind the stage's road never has)")
    rep("roadC = sfx98(roadTex('concrete', E, true), 'concrete');\n    gameState().roadMats = [road, jun, roadG, roadD, roadS, roadC]; return this.mats = { key, road, jun, roadG, roadD, roadS, roadC,",
        "roadC = sfx98(roadTex('concrete', E, true), 'concrete');\n    const lotA = sfx98(n102LotTex('asp'), 'tarmac'), lotG = sfx98(n102LotTex('grv'), 'gravel'); lotA.vertexColors = lotG.vertexColors = true; /* (round 102: the car parks) */\n    gameState().roadMats = [road, jun, roadG, roadD, roadS, roadC, lotA, lotG]; return this.mats = { key, road, jun, roadG, roadD, roadS, roadC, lotA, lotG,")
    rep("mk(m.roadS, M.roadS); mk(m.roadC, M.roadC); const p98 = g.children.length;",
        "mk(m.roadS, M.roadS); mk(m.roadC, M.roadC); mk(m.lotA, M.lotA); mk(m.lotG, M.lotG); /* (round 102) */ const p98 = g.children.length;")

def bus(st, rep):
    # (a bus stop's shelter as the map has it: none where it says none; one where it says so, on a sidewalk from 1.8 m)
    rep("r90Post(wall, Q.x, Q.z, Q.y, Q.y + 2, 0.06);\n    if (sw >= 2.2 * m) {",
        "r90Post(wall, Q.x, Q.z, Q.y, Q.y + 2, 0.06);\n    const shl = String((q.t && q.t.shelter) || ''); /* (round 102: the map's shelter) */ if (shl !== 'no' && (sw >= 2.2 * m || (shl === 'yes' && sw >= 1.8 * m))) {")

def walkoff(st, rep):
    # (a sidewalk stopped short of another road's surface)
    rep("        K.push({ p: a, o: [ox, oz], w, low }); }",
        "        if (n102WalkW(M, a, ox, oz, w) < w) { flush([true, true]); continue; } /* (round 102: off other roads) */ K.push({ p: a, o: [ox, oz], w, low }); if (n102WalkGap(M, e, i, col, a, ox, oz, w)) flush([true, true]); }")

def patch(st, rep):
    skip = set(os.environ.get('R102SKIP', '').split(','))
    for f in (code, anchors, walks, orient, lots, page, bus, walkoff):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 102 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
