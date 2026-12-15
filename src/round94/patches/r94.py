# Round 94: the Earth everywhere, its faults fixed (claude/earth-fixes-2026-12.md, round 94 part). Applied after
# patches/r93.py (stamp D93A -> D94A; the website's page from its round 93 one). Each replacement must match exactly
# once. Earlier rounds' code in the page is changed here where it was wrong; round 94's own parts are in e94*.js.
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

NET = rd('e94net.js')

def code(st, rep):
    # (round 94's own parts in the worker, before the square's meshes)
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 94 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def cracks(st, rep):
    # (the worker's own query of the surface bridges a junction's cracks as the physics does since round 92 (15 cm): a
    # building's wall whose half-metre piece fell in one was kept standing in the junction - Munich's lanes)
    rep("""    const w1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, w2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, w3 = 1 - w1 - w2; if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) continue;
    const h = w1 * T[q + 1] + w2 * T[q + 4] + w3 * T[q + 7]; if (h <= lim && (best === null || h > best)) { best = h; n91.k = I.K.a[o]; } }
  return best; }""",
        """    const w1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, w2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, w3 = 1 - w1 - w2;
    if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) { if (best === null) { const ad = Math.abs(d), ep = -0.15 * M.F.m; // (round 94)
        if (w1 * ad / Math.hypot(bx - cx, bz - cz) > ep && w2 * ad / Math.hypot(cx - ax, cz - az) > ep && w3 * ad / Math.hypot(ax - bx, az - bz) > ep) { const v1 = Math.max(0, w1), v2 = Math.max(0, w2), v3 = Math.max(0, w3), vs = v1 + v2 + v3 || 1, h = (v1 * T[q + 1] + v2 * T[q + 4] + v3 * T[q + 7]) / vs; if (h <= lim && (nh === null || h > nh)) { nh = h; nk = I.K.a[o]; } } }
      continue; }
    const h = w1 * T[q + 1] + w2 * T[q + 4] + w3 * T[q + 7]; if (h <= lim && (best === null || h > best)) { best = h; n91.k = I.K.a[o]; } }
  if (best === null && nh !== null) { best = nh; n91.k = nk; }
  return best; }""")
    rep("  const T = I.T.a; let best = null; if (lim === undefined) lim = 1e9;", "  const T = I.T.a; let best = null, nh = null, nk = 0; if (lim === undefined) lim = 1e9;")

def steep(st, rep):
    # (steep towns - Shimla, Hong Kong, San Francisco, Chongqing, the Andes' and Norway's hairpins: a road's profile was
    # held to 25 % (12-18 % for the bigger ones) and a junction's plane to 12 %, flatter than their hillsides - the roads
    # flattened off them, the land over their uphill edges, the junctions' corrections a metre and more. Each stretch of
    # a road may now be as steep as the land it runs over (its slope over some 30 m, plus 5 %, 37 % at most - Baldwin
    # Street's), and a junction's plane as steep as its steepest arm (plus 3 %, 37 % at most); where the land is flat
    # the old limits keep the surface model's noise out of the roads (round 94's first try lifted them everywhere:
    # Gangnam's junctions worse)
    rep("for (const R of roads) { if (R.np < 2 || !R.h0) continue; const g = gOf(R); for (let k = 0; k + 1 < R.np; k++) { if (R.kd[k]) continue; const a = nid(R.i, k), b = nid(R.i, k + 1), dd = R.s[k + 1] - R.s[k], d = dd / m * g; nodes[a].adj.push([b, dd, d]); nodes[b].adj.push([a, dd, d]); } }",
        "for (const R of roads) { if (R.np < 2 || !R.h0) continue; const g = gOf(R); for (let k = 0; k + 1 < R.np; k++) { if (R.kd[k]) continue; const a = nid(R.i, k), b = nid(R.i, k + 1), dd = R.s[k + 1] - R.s[k], d = dd / m * n94G(M, R, k, g); nodes[a].adj.push([b, dd, d]); nodes[b].adj.push([a, dd, d]); } } // (round 94: as steep as its land)")
    rep("const gm = Math.hypot(P.gx, P.gz) / m; if (gm > N91.slope) { P.gx *= N91.slope / gm; P.gz *= N91.slope / gm; }",
        "const gm = Math.hypot(P.gx, P.gz) / m, gcap = n94Cap(M, A, P.cx, P.cz); if (gm > gcap) { P.gx *= gcap / gm; P.gz *= gcap / gm; } // (round 94: as steep as its arms)")

def underground(st, rep):
    # (a junction of tunnels alone - an underground interchange, Buenos Aires' Paseo del Bajo, London's - is a tunnel's
    # floor, not ground: as ground the land was graded to it and the physics took the land over it, holes 5 m deep)
    rep("    const jk = C.arms.length && C.arms.every(a => { const x = a.e.xs && a.e.xs[a.end]; return !!x && n91At(a.e.R, x.s).kd === 1; }) ? 1 : 3; // (round 93)",
        "    const jks = C.arms.map(a => { const x = a.e.xs && a.e.xs[a.end]; return x ? n91At(a.e.R, x.s).kd : 0; }), jk = jks.length && jks.every(k => k === 1) ? 1 : jks.length && jks.every(k => k === 2) ? 2 : 3; // (round 93; round 94: tunnels' too)")

def portals(st, rep):
    # (road ends meeting with no connector are joined across levels too where one is at grade and the other a bridge's or
    # tunnel's end - an abutment or a portal, its connector dropped from a crowded square: round 93 joined only ends at
    # one level, and tunnels' portals at London's, Buenos Aires', Vladivostok's and Hong Kong's junctions began 7-10 m
    # under the road they leave)
    rep("      const o = { R, e, x, z, lv: R.lv[e ? R.np - 2 : 0] }, key = Math.floor(x / cell) + ',' + Math.floor(z / cell);",
        "      const o = { R, e, x, z, lv: R.lv[e ? R.np - 2 : 0], kd: R.kd[e ? R.np - 2 : 0] }, key = Math.floor(x / cell) + ',' + Math.floor(z / cell);")
    rep("for (const p of H.get(a + ',' + b) || []) { if (p === o || p.cid || grp.some(q => q.R === p.R) || p.lv !== o.lv) continue;",
        "for (const p of H.get(a + ',' + b) || []) { if (p === o || p.cid || grp.some(q => q.R === p.R) || (p.lv !== o.lv && (p.kd === 0) === (o.kd === 0))) continue;")

def patch(st, rep):
    skip = set(os.environ.get('R94SKIP', '').split(',')) # (for tests only: parts left out)
    for f in (code, portals, cracks, steep, underground):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 94 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
