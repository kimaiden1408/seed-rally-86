# Round 85: interchanges and junctions (notes/r85-analysis.md; claude/interchanges-2026-12.md).
#  - Where a slip road or another expressway leaves or joins the course: a speed-change lane and its taper, the slip
#    road's lane to its nose with the painted gore, a crash cushion at a diverge's nose, the slip road held level to its
#    nose and drawn from there, the course's parapet, rail or barrier moved out to the lane's edge, the lane road to
#    drive on, each slip road closed at its nose (hw85junc.js: rw85Plan, rw85Draw).
# Applied to round 84's builds (artifact B73C, website 5DA9). Each replacement must match exactly once.
import sys, os, json

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
JUNC = rd('hw85junc.js') + rd('hw85sapa.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def junc(st, rep):
    rep("// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====", JUNC + "\n// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====")
    # the plan, once a stage is made (its points final: their walls, rails and the map's barriers)
    rep("  if (K.hw84 && T.props) T.props = T.props.filter(p => p.kind !== 'crowd'); // (round 84: no crowds along a motorway)\n  return T;\n}",
        "  if (K.hw84 && T.props) T.props = T.props.filter(p => p.kind !== 'crowd'); // (round 84: no crowds along a motorway)\n  if (K.hw84) { rw85Plan(T); T._bars = null; T._barQs = null; } // (round 85: its interchanges)\n  return T;\n}")
    # the barriers the car meets: an added lane's outer edge
    rep("  if (T.rwTun) rwTunBars(T, B); // (a real tunnel's walls, at its walkways' backs)\n  return T._bars = B;",
        "  if (T.j85) for (let i = 0; i < N; i++) { const p = P[i], X = p.x85; if (!X || !p.b85) continue; for (let s = 0; s < 2; s++) { if (!X[s] || !p.b85[s]) continue; const o = i * 2 + s, sd = s ? -1 : 1, L0 = p.w / 2 + X[s] + (p.wall ? 0 : 0.55);\n"
        "    B.kind[o] = p.wall ? 1 : 3; B.L0[o] = L0; B.L1[o] = L0 + (p.wall ? 0.45 : 0.3); B.top[o] = rw85Yc(T, i, sd * L0) + (p.wall ? 0.85 : 0.82); B.bot[o] = p.wall ? p.y - 1.1 : -1e4; } } // (round 85: an added lane's outer edge, where the course had a parapet, rail or barrier on that side - see rw85Plan)\n"
        "  if (T.rwTun) rwTunBars(T, B); // (a real tunnel's walls, at its walkways' backs)\n  return T._bars = B;")
    # the lanes, read as lanes beside the track
    rep("  if (T.pitL) { let n2 = 0, sw = 0, sy = 0; for (const J of T.pitL) {",
        "  if (T.hwL) for (const J of T.hwL) { const r = laneAt(J, x, z, pad || 0); if (r && (!best || r.ex < best.ex)) best = r; } // (round 85: an interchange's added lanes - see rw85Plan)\n  if (T.pitL) { let n2 = 0, sw = 0, sy = 0; for (const J of T.pitL) {")
    rep("function laneHas(T) { return !!(T.sss && (T.sss.rx || T.sss.sl)) || !!(T.pitL && T.pitL.length); }",
        "function laneHas(T) { return !!(T.sss && (T.sss.rx || T.sss.sl)) || !!(T.pitL && T.pitL.length) || !!(T.hwL && T.hwL.length); } // (round 85: and an interchange's lanes)")
    rep("(J.pit ? ((A.cs || 0) + ((C.cs || 0) - (A.cs || 0)) * r.t) * lat : 0.04 * (1 - xr * xr))",
        "(J.pit || J.hw85 ? ((A.cs || 0) + ((C.cs || 0) - (A.cs || 0)) * r.t) * lat : 0.04 * (1 - xr * xr))")
    rep("  if (T.pitL && Math.abs(info.lat) > info.w / 2 + 1.5) { const pj = jkAt(T, x, z, 0.4); if (pj && pj.ln.pit) return null; }",
        "  if (T.pitL && Math.abs(info.lat) > info.w / 2 + 1.5) { const pj = jkAt(T, x, z, 0.4); if (pj && pj.ln.pit) return null; }\n  if (T.hwL && Math.abs(info.lat) > info.w / 2 + 1.5) { const pj = jkAt(T, x, z, 0.4); if (pj && pj.ln.hw85) return null; } // (round 85: out on an interchange's lane: its edge's parapet or rail holds the car)")
    # the course's edge line opened beside a lane (its own lines drawn with it)
    rep("for (const sp of T.spurs || []) { if (sp.a == null) continue; const m = Math.ceil(((sp.pts[0] && sp.pts[0].w) || 5) / 2 / STEP) + 2; for (let k = Math.max(0, sp.a - m); k <= Math.min(N - 1, sp.a + m); k++) mouth[sp.s > 0 ? 0 : 1][k] = 1; }",
        "for (const sp of T.spurs || []) { if (sp.a == null) continue; const m = Math.ceil(((sp.pts[0] && sp.pts[0].w) || 5) / 2 / STEP) + 2; for (let k = Math.max(0, sp.a - m); k <= Math.min(N - 1, sp.a + m); k++) mouth[sp.s > 0 ? 0 : 1][k] = 1; }\n  for (const J of T.hwL || []) for (let k = Math.max(0, J.a); k <= Math.min(N - 1, J.b); k++) mouth[J.sd > 0 ? 0 : 1][k] = 1; // (round 85: beside an interchange's lane: see rw85Draw)")
    # the network: none of it on the lanes; a slip road drawn from its nose
    rep("if (T.pitL && T.pitL.length && jkAt(T, x, z, 1.0)) return true; return false; };",
        "if (T.pitL && T.pitL.length && jkAt(T, x, z, 1.0)) return true; if (T.hwL && T.hwL.length) { for (const J of T.hwL) if (laneAt(J, x, z, 1.0)) return true; } return false; }; // (round 85: nor on an interchange's lane)")
    rep("  for (const p of st) { p.lx = Math.cos(p.h); p.lz = -Math.sin(p.h); p.keep = !skip(p.x, p.z); }",
        "  for (const p of st) { p.lx = Math.cos(p.h); p.lz = -Math.sin(p.h); p.keep = !skip(p.x, p.z) && !(L.clip85 && rw85Clipped(L, p.s)); } // (round 85: a slip road from its nose: see rw85Plan)")
    rep("    for (let k = 0; k < N; k++) { const a = S[k], b = S[k + 1];\n      const side = (q, l) =>",
        "    for (let k = 0; k < N; k++) { const a = S[k], b = S[k + 1]; if (o.L.clip85 && rw85Clipped(o.L, (a.s + b.s) / 2)) continue; // (round 85: a slip road's deck from its nose: see rw85Plan)\n      const side = (q, l) =>")
    rep("pier = (s, d) => { const [x, z, h] = at(s), y = top(s), g = gY(x, z);",
        "pier = (s, d) => { if (o.L.clip85 && rw85Clipped(o.L, s)) return; const [x, z, h] = at(s), y = top(s), g = gY(x, z);")
    rep("function rw84Ys(L, cum, s) { const Y = L.y; if (!Y) return null; let k = 0; while (k < cum.length - 2 && cum[k + 1] < s) k++; const t = clamp((s - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]), 0, 1); return Y[k] + (Y[k + 1] - Y[k]) * t; }",
        "function rw84Ys(L, cum, s) { const Y = L.y; if (!Y) return null; let k = 0; while (k < cum.length - 2 && cum[k + 1] < s) k++; const t = clamp((s - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]), 0, 1), y = Y[k] + (Y[k + 1] - Y[k]) * t; return L.hold85 ? rw85Hold(L, s, y) : y; } // (round 85: a slip road held level with the course to its nose: see rw85Plan)")
    rep("hw84 = rw84HwProps(ctx, H); // (round 84: a highway's own things)", "hw84 = rw84HwProps(ctx, H), /* (round 84: a highway's own things) */ hw85 = rw85Draw(ctx, H); // (round 85: its interchanges)")
    rep("signs59: ctx.T.rwSigns59, hw84, ms:", "signs59: ctx.T.rwSigns59, hw84, hw85, j85: ctx.T.j85 ? { cj: ctx.T.j85.cj.length, lanes: ctx.T.j85.lanes, skipped: ctx.T.j85.skipped } : undefined, ms:")
    # round 84's highway things clear of an added lane: a gantry's legs and beam, the roadside boards, phones, posts, lamps
    rep("half = p.w / 2 + (deck ? 0.55 : 1.3), by = yb + hm * 0.5 - 0.45;", "half = p.w / 2 + (deck ? 0.55 : 1.3), by = yb + hm * 0.5 - 0.45, hL = half + rw85X(p, 1), hR = half + rw85X(p, -1); // (round 85: hL, hR - past an added lane)")
    rep("for (const sd of [1, -1]) { const [x, z] = side(p, half * sd), g = deck ? surf(i, sd * p.w / 2) + 0.9 : Math.min(gY(x, z), yR);",
        "for (const sd of [1, -1]) { const [x, z] = side(p, sd > 0 ? hL : -hR), g = deck ? surf(i, sd * (p.w / 2 + rw85X(p, sd))) + 0.9 : Math.min(gY(x, z), yR);")
    rep("B.box(p.x, by, p.z, 2 * half + 0.42, 0.55, 0.9, p.h, galv, galv, by); }", "{ const [bx, bz] = side(p, (hL - hR) / 2); B.box(bx, by, bz, hL + hR + 0.42, 0.55, 0.9, p.h, galv, galv, by); } }")
    rep("const L = sd * ((sd > 0 ? p.rl : p.rr) ? railLat(T, p) + 1.1 : p.w / 2 + 2.2),", "const L = sd * ((sd > 0 ? p.rl : p.rr) ? railLat(T, p) + 1.1 : p.w / 2 + 2.2 + rw85X(p, sd)),")
    rep("const L = near * (p.w / 2 + 0.35), [x, z] = side(p, L), y = surf(i, L);", "const L = near * (p.w / 2 + 0.35 + rw85X(p, near)), [x, z] = side(p, L), y = surf(i, L);")
    rep("const L = near * ((p.rl || p.rr ? railLat(T, p) : p.w / 2) + 1.2), [x, z] = side(p, L), g = gY(x, z);", "const L = near * ((p.rl || p.rr ? railLat(T, p) : p.w / 2) + 1.2 + rw85X(p, near)), [x, z] = side(p, L), g = gY(x, z);")
    rep("const L = sd * (p.w / 2 + 0.75), [x, z] = side(p, L), g = gY(x, z), y = Math.max(g, surf(i, sd * p.w / 2) - 0.1);", "const L = sd * (p.w / 2 + 0.75 + rw85X(p, sd)), [x, z] = side(p, L), g = gY(x, z), y = Math.max(g, surf(i, sd * (p.w / 2 + rw85X(p, sd))) - 0.1);")
    rep("L = sd * (deck ? p.w / 2 + 0.35 : (p.rl || p.rr ? railLat(T, p) + 0.5 : p.w / 2 + 1.0)), [x, z] = side(p, L);", "L = sd * (rw85X(p, sd) + (deck ? p.w / 2 + 0.35 : (p.rl || p.rr ? railLat(T, p) + 0.5 : p.w / 2 + 1.0))), [x, z] = side(p, L);")
    rep("const base = deck ? surf(i, sd * p.w / 2) + 0.9 : Math.min(gY(x, z), surf(i, sd * p.w / 2)),", "const base = deck ? surf(i, sd * (p.w / 2 + rw85X(p, sd))) + 0.9 : Math.min(gY(x, z), surf(i, sd * p.w / 2)),")

def widths(st, rep):
    # Japan's urban expressways as wide as they are built (lanes 3.25 m, shoulders 0.75 and 1 m): the course's lanes and
    # shoulders by its way's name or limit, the network's own expressways too
    rep("  const hw = (t.highway || 'road').replace('_link', ''), ln = parseInt(t.lanes || t['sv:lanes'], 10), one = t.oneway === 'yes' || t.oneway === '1' || t.oneway === '-1' || hw === 'motorway' || t.junction === 'roundabout', L = RW_CUR.lw[hw] || RW_LANE[hw] || 3;",
        "  const hw = (t.highway || 'road').replace('_link', ''), ln = parseInt(t.lanes || t['sv:lanes'], 10), one = t.oneway === 'yes' || t.oneway === '1' || t.oneway === '-1' || hw === 'motorway' || t.junction === 'roundabout', L = RW_CUR.jp && t.highway === 'motorway' && rw85Urban(t) ? 3.25 : RW_CUR.lw[hw] || RW_LANE[hw] || 3; // (round 85: an urban expressway's lanes - see rw85Urban)")
    rep("  if (hw === 'motorway') return link ? { sh: 1.0, rail: 1, q: 0.4, clr: 5 } : { sh: 1.75, rail: 1, q: 0.35, clr: 7 };",
        "  if (hw === 'motorway') return link ? { sh: 1.0, rail: 1, q: 0.4, clr: 5 } : RW_CUR.jp && rw85Urban(t) ? { sh: 0.85, rail: 1, q: 0.35, clr: 4 } : { sh: 1.75, rail: 1, q: 0.35, clr: 7 }; // (round 85: an urban expressway's shoulders)")
    rep("o = o || {}; rwPrep(K); const snow = !!o.snow, look = rw70Look(K, snow)", "o = o || {}; rwPrep(K); if (K.hw84) rw85Widths(K); /* (round 85) */ const snow = !!o.snow, look = rw70Look(K, snow)")

def clear(st, rep):
    # the network's decks clear of the course: lifted or dropped over or under it, trimmed back beside it (rw85Clear)
    rep("  if (K.hw84) { rw85Plan(T); T._bars = null; T._barQs = null; }", "  if (K.hw84) { rw85Plan(T); rw85Clear(T); T._bars = null; T._barQs = null; }")
    rep("const t = clamp((s - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]), 0, 1), y = Y[k] + (Y[k + 1] - Y[k]) * t; return L.hold85 ? rw85Hold(L, s, y) : y; }",
        "const t = clamp((s - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]), 0, 1), y = Y[k] + (Y[k + 1] - Y[k]) * t; return (L.hold85 ? rw85Hold(L, s, y) : y) + (L.adj85 ? rw85Adj(L, s) : 0); }")
    rep("S.push({ s, x, z, h, y: Math.max(top(s), gY(x, z) + 0.15) }); }",
        "S.push({ s, x, z, h, y: Math.max(top(s), (C.hw84 ? rw85Land(T, x, z) : gY(x, z)) + 0.15), tl: rw85Tr(o, s, 1), tr: rw85Tr(o, s, -1) }); } // (round 85: trimmed back beside the course: see rw85Clear; on a motorway course kept off the land only - not lifted onto the course's own surface where it passes under it)")
    rep("if (o.L.clip85 && rw85Clipped(o.L, (a.s + b.s) / 2)) continue; // (round 85: a slip road's deck from its nose: see rw85Plan)\n      const side = (q, l) => [q.x + Math.cos(q.h) * l, q.z - Math.sin(q.h) * l];",
        "if (o.L.clip85 && rw85Clipped(o.L, (a.s + b.s) / 2)) continue; // (round 85: a slip road's deck from its nose: see rw85Plan)\n      if (Lw - Math.max(a.tl + a.tr, b.tl + b.tr) < 1.6) continue; const side = (q, l) => [q.x + Math.cos(q.h) * l, q.z - Math.sin(q.h) * l], tS = (q, sd) => sd > 0 ? q.tl : q.tr;")
    rep("const [ax0, az0] = side(a, l0), [ax1, az1] = side(a, l1), [bx0, bz0] = side(b, l0), [bx1, bz1] = side(b, l1);\n        B.quad([ax0, a.y + dy, az0]",
        "const [ax0, az0] = side(a, l0 + a.tr), [ax1, az1] = side(a, l1 - a.tl), [bx0, bz0] = side(b, l0 + b.tr), [bx1, bz1] = side(b, l1 - b.tl);\n        B.quad([ax0, a.y + dy, az0]")
    rep("const [ax, az] = side(a, sd * bw / 2), [bx, bz] = side(b, sd * bw / 2), [ai, azi] = side(a, sd * (bw / 2 - 0.25)), [bi, bzi] = side(b, sd * (bw / 2 - 0.25)), nx = Math.cos(a.h) * sd",
        "const [ax, az] = side(a, sd * (bw / 2 - tS(a, sd))), [bx, bz] = side(b, sd * (bw / 2 - tS(b, sd))), [ai, azi] = side(a, sd * (bw / 2 - 0.25 - tS(a, sd))), [bi, bzi] = side(b, sd * (bw / 2 - 0.25 - tS(b, sd))), nx = Math.cos(a.h) * sd")
    rep("pier = (s, d) => { if (o.L.clip85 && rw85Clipped(o.L, s)) return; const [x, z, h] = at(s), y = top(s), g = gY(x, z); if (!(g > -1e8) || y - 1.0 - g < 0.6) return; if (o.L.y && y - g > 6 && bw > 6) { B.box(x, y - 1.0, z, bw - 0.4, 2.0, -1.6, h, conc, false, y - 2.6); B.box(x, y - 2.6, z, Math.min(2.4, bw * 0.3), 2.2, -(y - 2.6 - g) - 0.6, h, conc, false, g - 0.6); return; } /* (round 84: an urban viaduct's pier, a column under a cap) */ B.box(x, y - 1.0, z, bw - 0.2, d, -(y - 1.0 - g) - 0.6, h, conc, false, g - 0.6); };",
        "pier = (s, d) => { if (o.L.clip85 && rw85Clipped(o.L, s)) return; const [x0, z0, h] = at(s), t1 = rw85Tr(o, s, 1), t2 = rw85Tr(o, s, -1); if (Lw - t1 - t2 < 1.6) return; const x = x0 + Math.cos(h) * (t2 - t1) / 2, z = z0 - Math.sin(h) * (t2 - t1) / 2, bw2 = bw - t1 - t2, y = top(s), g = gY(x, z); /* (round 85: under a deck trimmed back beside the course, as wide as what is left of it: see rw85Clear) */ if (!(g > -1e8) || y - 1.0 - g < 0.6) return; if (o.L.y && y - g > 6 && bw2 > 6) { B.box(x, y - 1.0, z, bw2 - 0.4, 2.0, -1.6, h, conc, false, y - 2.6); B.box(x, y - 2.6, z, Math.min(2.4, bw2 * 0.3), 2.2, -(y - 2.6 - g) - 0.6, h, conc, false, g - 0.6); return; } /* (round 84: an urban viaduct's pier, a column under a cap) */ B.box(x, y - 1.0, z, bw2 - 0.2, d, -(y - 1.0 - g) - 0.6, h, conc, false, g - 0.6); };")
    rep("hw84, hw85, j85: ctx.T.j85 ? {", "hw84, hw85, c85: ctx.T.c85, j85: ctx.T.j85 ? {")

def sapa(st, rep):
    # service and parking areas drawn; the section the car is in on the instruments
    rep("hw85 = rw85Draw(ctx, H); // (round 85: its interchanges)", "hw85 = rw85Draw(ctx, H), /* (round 85: its interchanges) */ sa85 = rw85SaPaDraw(ctx, H), /* (round 85: its service and parking areas) */ tg85 = rw85RampTolls(ctx, H); // (round 85: its slip roads' toll gates)")
    rep("hw84, hw85, c85: ctx.T.c85,", "hw84, hw85, sa85, tg85, c85: ctx.T.c85,")
    rep("  setText(hud$('#speed'), Math.round(sp * 3.6));", "  setText(hud$('#speed'), Math.round(sp * 3.6));\n  rw85ZoneHud(T); // (round 85: a highway's section, under the clock)")
    rep("#rallyTag{font-weight:700;font-size:17px;margin-top:2px;opacity:.92}", "#rallyTag{font-weight:700;font-size:17px;margin-top:2px;opacity:.92} #czTag{font-weight:700;font-size:13.5px;margin-top:3px;opacity:.9;white-space:nowrap}")

def nocrowd(st, rep):
    # no spectators or marshals by a motorway: a rally's people have no place on an expressway (round 84 took its crowd
    # props away; the set pieces' and the controls' people stayed)
    rep("  grp = crowdPlaceProps(T, crowd, { R: RC, g0: grp, tapeLine });\n  buildCrowd(gameState(), crowd, T);",
        "  if (T.real && T.real.hw84) crowd.length = 0; // (round 85: no one on foot by a motorway)\n  grp = crowdPlaceProps(T, crowd, { R: RC, g0: grp, tapeLine });\n  buildCrowd(gameState(), crowd, T);")

def patch(st, rep):
    widths(st, rep)
    junc(st, rep)
    clear(st, rep)
    sapa(st, rep)
    nocrowd(st, rep)

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
