# Round 93: the Earth's faults that round 92 left, and more of it (claude/earth-fixes-2026-12.md, round 93 part). Applied
# after patches/r92.py (stamp D92A -> D93A; the website's page from its round 92 one). Each replacement must match exactly
# once. Round 91's and 92's code in the page is changed here where it was wrong; round 93's own parts are in e93*.js.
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

NET = rd('e93net.js')
DBG = rd('e93dbg.js')

def code(st, rep):
    # (round 93's own parts in the worker, before the square's meshes)
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 93 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def widths(st, rep):
    # (a minor road - unclassified and below, its width a guess - narrowed where a building stands within its width on
    # one side too, not only where they stand on both: Munich's lanes and pedestrian streets, walls in their lanes)
    rep("      let w = R.hw; if (dl < R.hw + 6 * m && dr < R.hw + 6 * m && free < R.hw) { w = Math.max(1.4 * m, free); narrowed = true; }",
        "      let w = R.hw; if (((dl < R.hw + 6 * m && dr < R.hw + 6 * m) || (R.rank >= 5 && Math.min(dl, dr) < R.hw + 0.35 * m)) && free < R.hw) { w = Math.max(1.4 * m, free); narrowed = true; } /* (round 93: one side too, minor roads) */")
    # (roads side by side at different heights narrowed apart: n93Apart)
    rep("  try { n91Widths(M); n91Net(M); n91Finish(M); n91Arms(M); }",
        "  try { n91Widths(M); try { n93Apart(M); } catch (e) { r90Err(e); } n91Net(M); n91Finish(M); n91Arms(M); }")

def planes(st, rep):
    # (a junction's plane fitted closest to the arms that have least room to ease into it - an edge a few metres long
    # between two junctions took a metre's correction in two: a kink of 0.3 m in half a metre (Paris, Busan, Sao Paulo))
    rep("let P = null; const pts = A.map(a => { const x = a.e.xs[a.end]; return [x.x, x.z, x.h, Math.max(1, x.hw)]; });",
        "let P = null; const pts = A.map(a => { const x = a.e.xs[a.end], e = a.e, room = Math.max(0, e.L - e.t[0] - e.t[1]), Lt = Math.max(2 * m, Math.min(N91.ease * m, e.J[1 - a.end] ? room / 2 : room - 0.5 * m)); return [x.x, x.z, x.h, Math.max(1, x.hw) * Math.min(25, (N91.ease * m / Lt) ** 2)]; }); // (round 93: weighted by how little room it has)")

def elevated(st, rep):
    # (a junction of bridges alone - a flyover's arms meeting in the air - a deck, not ground: drawn and driven as a bridge
    # is, the land not raised to it; as ground, the land under it rose 11 m to meet it and buried the road at grade
    # beneath it, Mumbai's Santa Cruz-Chembur Link Road under its flyover junction)
    rep("    for (let q = 0; q + 2 < tris.length; q += 3) tri(ids[tris[q]], ids[tris[q + 1]], ids[tris[q + 2]], 3, 0, 4095);",
        "    const jk = C.arms.length && C.arms.every(a => { const x = a.e.xs && a.e.xs[a.end]; return !!x && n91At(a.e.R, x.s).kd === 1; }) ? 1 : 3; // (round 93)\n    for (let q = 0; q + 2 < tris.length; q += 3) tri(ids[tris[q]], ids[tris[q + 1]], ids[tris[q + 2]], jk, 0, 4095);")

def joins(st, rep):
    # (road ends that meet with no connector between them joined by one of their own: n93Join)
    rep("  const jun = []; for (const [cid, C] of cons) { if (C.n < 2) continue;",
        "  let n93j = 0; try { n93j = n93Join(roads, cons, F); } catch (e) { r90Err(e); } // (round 93)\n  const jun = []; for (const [cid, C] of cons) { if (C.n < 2) continue;")
    rep("  const M = { tx, ty, F, L, roads, cons, jun, grid, jgrid,", "  const M = { n93j, tx, ty, F, L, roads, cons, jun, grid, jgrid,")

def grading(st, rep):
    # (a node under a surface kept under every road edge within its flat reach: n93Cap)
    rep("    const y = n91GradeY(M, lx, lz); if (y !== null) h = y - 0.06;",
        "    const y = n91GradeY(M, lx, lz); if (y !== null) { h = y - 0.06; const c = n93Cap(M, lx, lz, flat); if (c !== null && c < h) h = c; } // (round 93)")

def debug(st, rep):
    rep("msg.k === 'rough' ? n91RoughDbg(msg.x, msg.y) : msg.k === 'netAt'", "msg.k === 'rough' ? n91RoughDbg(msg.x, msg.y) : msg.k === 'times' ? n93Times(msg) : msg.k === 'joins' ? n93Joins(msg) : msg.k === 'endsAt' ? n93EndsAt(msg) : msg.k === 'netAt'")
    rep("// (and how its buildings' roofs were coloured:", DBG + "// (and how its buildings' roofs were coloured:")

def patch(st, rep):
    code(st, rep)
    widths(st, rep)
    planes(st, rep)
    elevated(st, rep)
    joins(st, rep)
    grading(st, rep)
    debug(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 93 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
