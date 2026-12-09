# Round 83: nothing grows on a road (notes/r83-analysis.md; claude/trees-off-the-roads-2026-12.md).
#  - Round 82 put a // comment in the middle of two lines, hiding what followed on each:
#    - in the planting's clearOf, the test of the course's own road (and of a real tunnel's tube), so on every stage, the
#      game's own and the real ones, trees and bushes stood on the road;
#    - in the map editor's pack builder (rwBuildPack), round 59's points and their roads (pt, pw), which it kept unsorted.
#    Both comments are now /* */ ones, so the code after them runs again.
#  - On a real course nothing grows on the map's other roads, paths and railways as they are drawn, nor under a bridge of
#    one (veg83main.js: rw83Gap and the rest): the woods by the road and the scrub, the map's own trees (set back to the
#    verge, as by the course), its rows, orchards and vineyards, the fields' bounds and crops, the map's hedges, the far
#    woods' stands (a stand too near one becomes a lone tree) and lone trees and hedgerows. The game's own stages are as
#    round 81 planted them.
# Applied to round 82's builds (artifact EEA5, website 373E). Each replacement must match exactly once.
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
VEG83 = rd('veg83main.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def patch(st, rep):
    # ---- the two lines round 82's comments ran over ----
    rep("if (!r.np) { if (r.nd < 1e8 && !(far && r.nd > 24)) return null; } // (round 82: on a real course, past the field's search for the nearest road point too) const lim",
        "if (!r.np) { if (r.nd < 1e8 && !(far && r.nd > 24)) return null; } /* (round 82: on a real course, past the field's search for the nearest road point too; round 83: as a line comment it hid the road's test after it) */ const lim")
    rep("(x, z) => nearLine(x, z, 3400)); // (round 82: the map's plants and signs) pt.splice(0, pt.length, ...R59.pt);",
        "(x, z) => nearLine(x, z, 3400)); /* (round 82: the map's plants and signs; round 83: as a line comment it hid round 59's points after it) */ pt.splice(0, pt.length, ...R59.pt);")
    # ---- the map's other roads (rw83Gap and the rest, before the planting) ----
    rep("\n// ---------- planting ----------\n", "\n" + VEG83 + "\n// ---------- planting ----------\n")
    # (the woods by the road and the scrub: 2 m clear of the other roads' edges, the scrub 0.8 m)
    rep("if (T.real && r.nd > 32 && R() > rw82Thin(r.nd)) return; // (round 82: the woods out past 32 m",
        "if (T.real && r.nd > 32 && R() > rw82Thin(r.nd)) return; if (T.real && rw83Gap(T, x, z) < 2) return; // (round 83: none on the map's other roads) (round 82: the woods out past 32 m")
    rep("const r = clearOf(x, z, min); if (!r) return; const sp = pickW(list, R);",
        "const r = clearOf(x, z, min); if (!r) return; if (T.real && rw83Gap(T, x, z) < 0.8) return; /* (round 83) */ const sp = pickW(list, R);")
    # (the map's own trees and rows: set back off the other roads too; orchards and vineyards: none on them, nor in what the
    # scenery keeps clear, the vines' rows cut where they cross one)
    rep("for (const q of lone) { const at = rw82Verge(T, q.x, q.z, clear, 0.9); if (!at) continue;",
        "for (const q of lone) { const at = rw83Verge(T, q.x, q.z, clear, 0.9); if (!at) continue;")
    rep("if (near(x, z, gap * 0.6)) continue; const at = rw82Verge(T, x, z, clear, 0.9); if (!at) continue;",
        "if (near(x, z, gap * 0.6)) continue; const at = rw83Verge(T, x, z, clear, 0.9); if (!at) continue;")
    rep("if (dr > 120 || near(x, z, 1.5) || (dr < 30 && !clear(x, z, 1))) continue;",
        "if (dr > 120 || near(x, z, 1.5) || (dr < 30 && !clear(x, z, 1)) || rw83Gap(T, x, z) < 1 || rw83Kept(H, x, z, 0.5)) continue;")
    rep("let ok = inside(x, z); if (ok) { const dr = dRoad(x, z); ok = dr < 120 && (dr >= 30 || clear(x, z, 1)); } if (ok) run.push({ x, z }); else flush(); } flush(); }",
        "let ok = inside(x, z), dr = 1e9; if (ok) { dr = dRoad(x, z); ok = dr < 120 && (dr >= 30 || clear(x, z, 1)) && rw83Gap(T, x, z) >= 0.6 && !rw83Kept(H, x, z, 0.3); }\n"
        "            if (ok && run.length) { const q = run[run.length - 1]; if (!rw83SegClear(T, q.x, q.z, x, z, 0.6, dr < 36 ? clear : null)) flush(); } /* (round 83: a row stops where a road crosses it) */ if (ok) run.push({ x, z }); else flush(); } flush(); }")
    # (the map's hedges: cut where they cross one of its roads)
    rep("else if (w.k === 'hedge') { for (const run of runs(w.x, w.z, 3, 1.2)) {",
        "else if (w.k === 'hedge') { for (const run of rw83Cut(T, runs(w.x, w.z, 3, 1.2), 0.5)) {")
    # (the fields' bounds, crops, vines and orchards on a real course: none on the map's other roads)
    rep("const okAt = p => FP.open(p.x, p.z) && roadGap(p.x, p.z) > 4.5 && !inLake(T, lakes, p.x, p.z) && !keepAt(p.x, p.z, 1);",
        "const okAt = p => FP.open(p.x, p.z) && roadGap(p.x, p.z) > 4.5 && !inLake(T, lakes, p.x, p.z) && !keepAt(p.x, p.z, 1) && !(T.real && rw83Gap(T, p.x, p.z) < 1); // (round 83: nor on the map's other roads)")
    rep("for (const run of runs(pts, p => okAt(p) && roadGap(p.x, p.z) > 6)) lineAlong(run, 'vine', vc, true);",
        "for (const run of rw83Cut(T, runs(pts, p => okAt(p) && roadGap(p.x, p.z) > 6), 0.6)) lineAlong(run, 'vine', vc, true);")
    # (the far woods on a real course: no stand within 9 m of one of the map's other roads - a lone tree there instead - and
    # no lone tree or hedgerow on one)
    rep("const u = R(); if (u >= pStand + pLone) continue; const stand = u < pStand;",
        "const u = R(); if (u >= pStand + pLone) continue; let stand = u < pStand; if (T.real) { const gp = rw83Gap(T, x, z); if (gp < 2.2) continue; if (stand && gp < 9) stand = false; } /* (round 83) */")
    rep("const y = ground(x, z); if (y == null || coverAt(x, z) > 0.3) continue;",
        "const y = ground(x, z); if (y == null || coverAt(x, z) > 0.3) continue; if (T.real && rw83Gap(T, x, z) < 1.5) continue; /* (round 83) */")
    rep("if (loneSet && loneSet.length && hedgeTrees.length && R() < 0.22) put(",
        "if (loneSet && loneSet.length && hedgeTrees.length && R() < 0.22 && !(T.real && rw83Gap(T, x, z) < 6.5)) put(")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
