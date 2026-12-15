# Round 95: the Earth's faults round 94 left (claude/earth-fixes-2026-12.md, round 95 part). Applied after
# patches/r94.py (stamp D94A -> D95A; the website's page from its round 94 one). Each replacement must match exactly
# once. Earlier rounds' code in the page is changed here where it was wrong; round 95's own parts are in e95*.js.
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

NET = rd('e95net.js')

def code(st, rep):
    # (round 95's own parts in the worker, before the square's meshes)
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 95 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def land(st, rep):
    # (a land tile made from its parent's - where the source has none at this zoom, as beyond the lidar - with the
    # parent's neighbours in too, one parent pixel round it: the pixels along its edges blend real heights. Before,
    # they blended the nearest tile in at any zoom, often kilometres wide: a 1.6 km pit in the land at Los Caracoles'
    # hairpins, and two squares' land metres apart where they met, a junction on their edge buried by 1.3 m)
    rep("await demEnsure(z - 1, -HALF + x * S + 1, HALF - (y + 1) * S + 1, -HALF + (x + 1) * S - 1, HALF - y * S - 1); if (DEM.get(k)) return;",
        "await demEnsure(z - 1, -HALF + x * S - S / 128, HALF - (y + 1) * S - S / 128, -HALF + (x + 1) * S + S / 128, HALF - y * S + S / 128); if (DEM.get(k)) return; // (round 95)")

def edgepins(st, rep):
    # (a bridge's or tunnel's height pinned where it crosses a square's edge (round 92) was spread 120 m along it, over
    # its own ends too - where it meets a road at grade, its portal - and the pin itself knew only the portals on its
    # own road, and those only within 12 m: a garage ramp's tunnel running along Buenos Aires' square edge was pulled 4-7
    # m below the street it leaves. A connector with a road at grade is a portal to the pin too, every portal bounds it
    # (6 % from it, as the structure's own heights are bound), and the spread stops at the structure's ends)
    rep("""  for (let k = 0; k + 1 < R.np; k++) { const kd0 = k > 0 ? R.kd[k - 1] : null, kd1 = R.kd[k]; if (kd0 === null || (kd0 === 0) === (kd1 === 0)) continue; const d = Math.abs(R.s[k] - s) / m; if (d > 12) continue;
    const h0 = n92GradeAt(M, R, R.s[k]); const ramp = h0 + (kd === 2 ? -1 : 1) * 0.06 * d; need = kd === 2 ? Math.max(need, ramp) : Math.min(need, ramp); }
  return need; }""", """  for (let k = 0; k + 1 < R.np; k++) { const kd0 = k > 0 ? R.kd[k - 1] : null, kd1 = R.kd[k]; if (kd0 === null || (kd0 === 0) === (kd1 === 0)) continue; const d = Math.abs(R.s[k] - s) / m; // (round 95: as far as it reaches)
    const h0 = n92GradeAt(M, R, R.s[k]); const ramp = h0 + (kd === 2 ? -1 : 1) * 0.06 * d; need = kd === 2 ? Math.max(need, ramp) : Math.min(need, ramp); }
  for (const e of [0, 1]) { const C = R.ends[e] ? M.cons.get(R.ends[e]) : null, h0 = C && C.grade > 0 ? n92ConH(M, C) : null; if (h0 === null) continue; const d = Math.abs((e ? R.s[R.np - 1] : R.s[0]) - s) / m; // (round 95)
    const ramp = h0 + (kd === 2 ? -1 : 1) * 0.06 * d; need = kd === 2 ? Math.max(need, ramp) : Math.min(need, ramp); }
  return need; }""")
    rep("""    for (const c of X) c.pin = c.kd ? n92StructAt(M, R, c.s, c.kd) : n92GradeAt(M, R, c.s);""",
        """    for (const c of X) c.pin = c.kd ? n92StructAt(M, R, c.s, c.kd) : n92GradeAt(M, R, c.s);
    const HS = []; for (let k = 1; k < n - 1; k++) if ((R.kd[k - 1] === 0) !== (R.kd[k] === 0)) HS.push(R.s[k]); // (round 95: its ends held)
    for (const e of [0, 1]) { const C = R.ends[e] ? M.cons.get(R.ends[e]) : null; if (C && C.grade > 0 && R.kd[e ? n - 2 : 0]) HS.push(e ? R.s[n - 1] : R.s[0]); }""")
    rep("""    for (let it = 0; it < 3; it++) for (const c of X) { if (!isFinite(c.pin)) continue; const D = c.pin - hAt(c.s), Le = (c.kd ? 120 : 60) * m; if (Math.abs(D) < 0.002) continue;
      for (let k = 0; k < n; k++) { const d = Math.abs(R.s[k] - c.s); if (d >= Le) continue; const t = d / Le; R.h[k] += D * (1 - t * t * (3 - 2 * t)); } } }""",
        """    for (let it = 0; it < 3; it++) for (const c of X) { if (!isFinite(c.pin)) continue; const D = c.pin - hAt(c.s), Le = (c.kd ? 120 : 60) * m; if (Math.abs(D) < 0.002) continue;
      let La = Le, Lb = Le; if (c.kd) for (const h of HS) { if (h < c.s) La = Math.min(La, c.s - h); else Lb = Math.min(Lb, h - c.s); }
      for (let k = 0; k < n; k++) { const dd = R.s[k] - c.s, L = dd < 0 ? La : Lb, d = Math.abs(dd); if (d >= L) continue; const t = d / L; R.h[k] += D * (1 - t * t * (3 - 2 * t)); } } }""")

def planes(st, rep):
    # (a junction's plane fitted closest to the arms with the least room to ease into it (round 93) - a lane's or an
    # alley's off a road two classes or more above it too: Hong Kong's Chiu Lung Street, a stepped lane 11 m long, set
    # the plane of its junction with Des Voeux Road 1.8 m over the main road, a hump in it 40 m long. Where the plane
    # then misses a main arm's end by more than 0.4 m, it is fitted again with such arms at their width's weight only:
    # the main road stays level and the lane climbs from its edge. Where it misses by less, the lane is still eased in)
    rep("    let P = null; const pts = A.map(a => { const x = a.e.xs[a.end], e = a.e, room = Math.max(0, e.L - e.t[0] - e.t[1]), Lt = Math.max(2 * m, Math.min(N91.ease * m, e.J[1 - a.end] ? room / 2 : room - 0.5 * m)); return [x.x, x.z, x.h, Math.max(1, x.hw) * Math.min(25, (N91.ease * m / Lt) ** 2)]; }); // (round 93: weighted by how little room it has)",
        "    let P = null, rk0 = 99; for (const a of A) rk0 = Math.min(rk0, a.e.R.rank); for (let pass = 0; pass < 2; pass++) { P = null; /* (round 95: twice where a lane's pull missed a main arm) */ const pts = A.map(a => { const x = a.e.xs[a.end], e = a.e, room = Math.max(0, e.L - e.t[0] - e.t[1]), Lt = Math.max(2 * m, Math.min(N91.ease * m, e.J[1 - a.end] ? room / 2 : room - 0.5 * m)); return [x.x, x.z, x.h, Math.max(1, x.hw) * (pass && e.R.rank > rk0 + 2 ? 1 : Math.min(25, (N91.ease * m / Lt) ** 2))]; }); // (round 93: weighted by how little room it has)")
    rep("    const gm = Math.hypot(P.gx, P.gz) / m, gcap = n94Cap(M, A, P.cx, P.cz); if (gm > gcap) { P.gx *= gcap / gm; P.gz *= gcap / gm; } // (round 94: as steep as its arms)",
        "    const gm = Math.hypot(P.gx, P.gz) / m, gcap = n94Cap(M, A, P.cx, P.cz); if (gm > gcap) { P.gx *= gcap / gm; P.gz *= gcap / gm; } // (round 94: as steep as its arms)\n    let em = 0, minor = false; for (const a of A) { if (a.e.R.rank > rk0 + 2) { minor = true; continue; } const x = a.e.xs[a.end]; em = Math.max(em, Math.abs(P.ch + P.gx * (x.x - P.cx) + P.gz * (x.z - P.cz) - x.h)); } if (!minor || em <= 0.4) break; } // (round 95)")

def covered(st, rep):
    # (a covered run laid at grade (round 92) ending at its road's end left that last point's kind a tunnel's - the copy of
    # its last stretch's kind each road keeps there: the connector there counted it a structure, a junction of covered
    # lanes was no junction, and a tunnel's portal there was not held at it - Hong Kong's garage ramp began 7.4 m below
    # the lanes it leaves)
    rep("if (own && cover < 4 && (L < 90 || (L < 220 && !n92Crossed(M, R, k, j)))) for (let q = k; q < j; q++) R.kd[q] = 0; // (round 92: up to 220 m where nothing crosses over it)",
        "if (own && cover < 4 && (L < 90 || (L < 220 && !n92Crossed(M, R, k, j)))) { for (let q = k; q < j; q++) R.kd[q] = 0; if (j === n - 1) R.kd[j] = 0; } // (round 92: up to 220 m where nothing crosses over it; round 95: its last point too)")

def patch(st, rep):
    skip = set(os.environ.get('R95SKIP', '').split(',')) # (for tests only: parts left out)
    for f in (code, land, edgepins, planes, covered):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 95 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
