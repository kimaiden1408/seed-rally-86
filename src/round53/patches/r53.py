# Round 53: a real circuit's road behind its start line. A circuit's run - the points a car is found on as it drives -
# begins 20 m behind the line (the lap's road is laid from there), and a car backing away from the line went off that
# end: behind it the road was taken as running on straight and level from the run's first point, so the car floated
# over the road as drawn where it fell away behind the start (1.1 m at Inje) or sank into it where it rose (4.2 m at
# Spa), and once that straight line had left the bend behind, it was taken as off the road altogether - on the ground
# under the road, with nothing to hold it up. Now a car behind the run's first point is found on the lap's own road
# there (the canonical points nearest it, round the lap), still at the run's first point as far as the race is
# concerned, so nothing counts as driven. A Race friends grid of more than two rows had no room either: its back rows
# were all put on one spot, 16 m behind the line; they are now put on the road behind it, as far back as they go.
# Applied to the round 52 builds (website and artifact alike). Each replacement must match exactly the stated number of
# times.
import sys

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:90]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def patch(path, stamp_old, stamp_new):
    st, rep = mk(open(path, encoding='utf-8').read(), path)
    rep(f"const SR86_BUILD = '{stamp_old}';", f"const SR86_BUILD = '{stamp_new}';")
    # ==== behind a circuit's run: the lap's own road there ====
    rep("  const ri = res.t < 0.5 ? res.s : res.s + 1; // (round 46: on a real course's later laps and its way back, the road is the canonical points': see rwRun)",
        "  // (round 53) A real circuit's run begins 20 m behind its line: a place found from the run's first points (the start's\n"
        "  // 60 m) but lying behind them, or well off them, is on the lap's own road there if that is nearer - the canonical\n"
        "  // points nearest it round the lap - and as far as the race goes still at the run's first point. Before, the road\n"
        "  // behind was the first stretch run on straight and level, and further back the run's first points, far off (see rwBack)\n"
        "  const back = T.rwLoopM && T.ali && !T.rwDrawing && (hint | 0) <= 30 && (res.key >= 1e12 || res.d > (P[res.s].w / 2 + 1) * (P[res.s].w / 2 + 1)) ? rwBack(T, x, z, res) : null; if (back) res = back;\n"
        "  const ri = back ? 0 : res.t < 0.5 ? res.s : res.s + 1; // (round 46: on a real course's later laps and its way back, the road is the canonical points': see rwRun)")
    rep("const _segO = { t: 0, px: 0, pz: 0, d: 0 }, _segO2 = { t: 0, px: 0, pz: 0, d: 0 };",
        "const _segO = { t: 0, px: 0, pz: 0, d: 0 }, _segO2 = { t: 0, px: 0, pz: 0, d: 0 }, _segO3 = { t: 0, px: 0, pz: 0, d: 0 };\n"
        "// (round 53) the stretch of a real circuit's lap a place behind its run's first point lies beside - of the canonical points\n"
        "// nearest it within 40 m (160 m if none: a car well off the road), the stretch either side - if it is nearer than the\n"
        "// run's first stretch (r: the run's own, as locate found it); else null\n"
        "function rwBack(T, x, z, r) {\n"
        "  const P = T.pts, LM = T.rwLoopM, n = T.cN; let cb = -1, cd = Infinity;\n"
        "  for (const rad of [40, 160]) { T.grid.query(x, z, rad, o => { if (o.r || o.i == null || o.i >= n) return; const d = (o.x - x) * (o.x - x) + (o.z - z) * (o.z - z); if (d < cd) { cd = d; cb = o.i; } }); if (cb >= 0) break; }\n"
        "  if (cb < 0 || cd >= r.d) return null; let best = null;\n"
        "  for (const s0 of [cb - 1, cb]) { const s = ((s0 % LM) + LM) % LM, o = rwSegAt(P[s], P[s + 1], x, z, _segO3), key = (o.t < -1e-7 || o.t > 1 + 1e-7 ? 1e12 : 0) + o.d;\n"
        "    if (!best || key < best.key) best = { s, t: o.t < 0 ? 0 : o.t > 1 ? 1 : o.t, px: o.px, pz: o.pz, d: o.d, key }; }\n"
        "  return best && best.d < r.d ? best : null;\n"
        "}")
    # ==== a flashback's copy of the car: not the stage it is on ====
    # (round 51's tyre ground-hold keeps on each wheel the stage it is on (J.T), and a flashback copies the car through
    # every plain object it holds: each frame it kept - ten seconds of them - copied the whole stage. The heap grew by
    # some 85 MB a second at Spa, about as fast on Inje, until the page ran out of memory)
    rep("    if (v === null || typeof v !== 'object' || k === 'S' || k === 'rivals' || k === 'blows') return v;",
        "    // (round 53: nor the stage it points into, held on a wheel as the stage its ground was found on - see ftGround)\n"
        "    if (v === null || typeof v !== 'object' || k === 'S' || k === 'rivals' || k === 'blows' || v === G.T) return v;")
    # ==== a Race friends grid on a circuit: its back rows on the road behind the line ====
    rep("    const T = G.T, rl = this.rc && this.rc.fm === 'rally', row = rl ? 0 : Math.floor(this.slot / 2), col = this.slot % 2, i = clamp(T.startIdx - 1 - (rl ? 0 : back) - row * rp, 2, T.pts.length - 2), p = T.pts[i];\n"
        "    const c = makeCar(G.phys || G.spec, T, i), lat = rl ? 0 : (col ? -1 : 1) * Math.min(2.7, p.w / 4);\n"
        "    c.x += Math.cos(p.h) * lat; c.z -= Math.sin(p.h) * lat; settleCar(c, G.phys || G.spec, T); G.car = c;",
        "    // (round 53: on a real circuit, a row further back than the run's first points is put on the lap's road behind them,\n"
        "    // found there as a car backing away from the line is (see rwBack). Before, every such row was put on one spot)\n"
        "    const T = G.T, rl = this.rc && this.rc.fm === 'rally', row = rl ? 0 : Math.floor(this.slot / 2), col = this.slot % 2, i0 = T.startIdx - 1 - (rl ? 0 : back) - row * rp, LM = T.rwLoopM && T.ali ? T.rwLoopM : 0, bk = LM > 60 && i0 < 2,\n"
        "      i = bk ? ((i0 % LM) + LM) % LM : clamp(i0, 2, T.pts.length - 2), p = T.pts[i];\n"
        "    const c = makeCar(G.phys || G.spec, T, i), lat = rl ? 0 : (col ? -1 : 1) * Math.min(2.7, p.w / 4);\n"
        "    c.x += Math.cos(p.h) * lat; c.z -= Math.sin(p.h) * lat; if (bk) c.hint = 0; settleCar(c, G.phys || G.spec, T); G.car = c;")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f"{path}: {st['n']} replacements")

if __name__ == '__main__':
    patch(sys.argv[1], sys.argv[2], sys.argv[3])
