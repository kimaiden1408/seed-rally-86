# Round 101: the road ribbon on a hairpin (claude/earth-more-real-2026-12.md). Applied after patches/r100.py (stamp
# D100 -> D101; the website's page from its round 100 one). Each replacement must match exactly once; round 101's own
# worker code is in e101net.js. Comments inside a replaced line are block comments (a // would swallow the rest).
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

NET = rd('e101net.js')

def code(st, rep):
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 101 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def unfold(st, rep):
    # (the rows' points kept as candidates, unfolded on hairpins, then made vertices - a merged point one vertex)
    rep("const key = end >= 0 ? xsKey(e, end, f) : null; row.push(vert(key, x, y, z, (f + 1) / 2, s / (14 * m))); }\n      rows.push({ row, kd: q.kd, s }); }",
        "const key = end >= 0 ? xsKey(e, end, f) : null; row.push([key, x, y, z, (f + 1) / 2, s / (14 * m)]); }\n      rows.push({ row, kd: q.kd, s, cx, cz }); }\n"
        "    n101Unfold(rows, cols, m, R); { const ix101 = new Map(); for (const r of rows) for (let c = 0; c < r.row.length; c++) { const P = r.row[c]; let v = ix101.get(P); if (v === undefined) { v = vert(P[0], P[1], P[2], P[3], P[4], P[5]); ix101.set(P, v); } r.row[c] = v; } } /* (round 101: a hairpin's inside one point) */")

def notches(st, rep):
    # (a sharp corner's notch on a ribbon's inside filled with a triangle of its own surface)
    rep("for (let c = 0; c + 1 < nc; c++) { tri(A[c], B[c], B[c + 1], kd, R.surf, R.i); tri(A[c], B[c + 1], A[c + 1], kd, R.surf, R.i); } }\n    e.rows = rows; }",
        "for (let c = 0; c + 1 < nc; c++) { tri(A[c], B[c], B[c + 1], kd, R.surf, R.i); tri(A[c], B[c + 1], A[c + 1], kd, R.surf, R.i); } }\n    n101Notches(V, rows, nc, tri, R, m); /* (round 101) */ e.rows = rows; }")

def hairpins(st, rep):
    # (a hairpin's turn levelled to 6 %, its legs taking the climb - before the square's own parts are made)
    rep("  for (const R of M.roads) R.p90 = null; for (const R of M.roads) r90Road(M, R);",
        "  try { n101Hairpins(M); } catch (e) { r90Err(e); } /* (round 101) */\n  for (const R of M.roads) R.p90 = null; for (const R of M.roads) r90Road(M, R);")

def patch(st, rep):
    skip = set(os.environ.get('R101SKIP', '').split(','))
    for f in (code, unfold, notches, hairpins):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 101 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
