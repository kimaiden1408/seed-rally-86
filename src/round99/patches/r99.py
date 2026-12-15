# Round 99: the roads and their sides as they are (claude/earth-more-real-2026-12.md). Applied after patches/r98.py
# (stamp D98A -> D99A; the website's page from its round 98 one). Each replacement must match exactly once; round 99's
# own worker code is in e99net.js. Comments inside a replaced line are block comments (a // would swallow the rest).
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

NET = rd('e99net.js')

def code(st, rep):
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 99 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def bank(st, rep):
    # (a road banked on its bends: e99net.js, n99Bank - in the surface's own heights, so the car drives the bank)
    rep("crown = R.ow || hw < 2.2 * M.F.m || q.kd ? 0 : 0.015 * hw * Math.max(0, 1 - Math.abs(lat) / hw), nat = q.h + crown;",
        "crown = R.ow || hw < 2.2 * M.F.m || q.kd ? 0 : 0.015 * hw * Math.max(0, 1 - Math.abs(lat) / hw), nat = q.h + n99Rise(M, R, s, q, crown, lat); /* (round 99: banked on its bends) */")
    rep("M.town = !!M.bld && M.bld.nb > 350;", "M.town = !!M.bld && M.bld.nb > 350; try { M.urb99 = await n99Urban(M); } catch (e) { M.urb99 = null; } /* (round 99: the town land, for the banks) */")
    rep("if (X && X.joint) y = X.h + (R.ow || hw < 2.2 * m || q.kd ? 0 : 0.015 * hw * (1 - Math.abs(f)));",
        "if (X && X.joint) y = X.h + n99Rise(M, R, s, q, (R.ow || hw < 2.2 * m || q.kd ? 0 : 0.015 * hw * (1 - Math.abs(f))), f * hw); /* (round 99) */")

def decals(st, rep):
    # (gutters, drains, manholes, tactile paving: e99net.js, n99Decals - in the paint's mesh, by colour)
    rep("function n91Paint(A, B) { const by = new Map(); for (const [L, col] of [[A, [230, 230, 224]], [B, [220, 174, 60]]])",
        "function n91Paint(A, B, X) { const by = new Map(); for (const [L, col] of [[A, [230, 230, 224]], [B, [220, 174, 60]]].concat(X || [])) /* (round 99: X, more colours) */")
    rep("mark = new CM({}, W, 2), st = new CM", "mark = new CM({}, W, 2), dec99 = n99Dec(W), st = new CM")
    rep("try { n97GorePaint(M, mark, mky, inSq); } catch (e) { r90Err(e); }", "try { n97GorePaint(M, mark, mky, inSq); } catch (e) { r90Err(e); } if (opt.props !== false) try { n99Decals(M, dec99, inSq); } catch (e) { r90Err(e); }")
    rep("mark: n91Paint(mark.out(), mky.out()),", "mark: n91Paint(mark.out(), mky.out(), n99DecOut(dec99, { g: (M.rg || {}).g, cc: M.cc })),")

def paths(st, rep):
    # (the map's footpaths, cycle tracks and paths kept from its segments and laid on the land: e99net.js, n99Paths)
    rep("const S = T.segment, C = T.connector, segs = [], cons = new Map(), rail = [];", "const S = T.segment, C = T.connector, segs = [], cons = new Map(), rail = [], paths = []; /* (round 99: paths) */")
    rep("    if (p.subtype !== 'road' || !DRV[p.class]) continue; const fl = p.road_flags || '';",
        "    if (p.subtype === 'road' && !DRV[p.class] && N99PATH[p.class] && !/sidewalk|crosswalk/.test(p.subclass || '') && !/is_bridge|is_tunnel|is_indoor/.test(p.road_flags || '')) { for (const l of geom(F)) if (l.length >= 4) paths.push({ cls: p.class, surf: String(p.road_surface || ''), l }); continue; } /* (round 99) */\n"
        "    if (p.subtype !== 'road' || !DRV[p.class]) continue; const fl = p.road_flags || '';")
    rep("  return { segs, cons, rail };", "  return { segs, cons, rail, paths };")
    rep("rail: D.rail, dsm: !!L.dsm", "rail: D.rail, paths: D.paths || [], dsm: !!L.dsm")
    rep("if (opt.props !== false) try { n99Decals(M, dec99, inSq); } catch (e) { r90Err(e); }", "if (opt.props !== false) { try { n99Decals(M, dec99, inSq); } catch (e) { r90Err(e); } try { n99Paths(M, dec99, inSq); } catch (e) { r90Err(e); } }")

def noise(st, rep):
    # (a wall the map tags a noise barrier: tall grey-green panels, 4 m unless the map gives its height)
    rep("if (any && P.length >= 4) out.lines.push({ k, P, h: +p.height || 0 });",
        "if (any && P.length >= 4) out.lines.push({ k: k === 'wall' && /noise_barrier/.test(String((jparse(p.source_tags) || {}).wall || '')) ? 'noise' : k, P, h: +p.height || 0 }); /* (round 99: noise) */")
    rep("const kind = k === 'fence' ? (hashU(seed, 1, 96) < 0.5 ? 'wood' : 'metal') : k, H = kind === 'wall' ? (Ln.h > 0 && Ln.h < 12 ? Ln.h : 1.6)",
        "const kind = k === 'fence' ? (hashU(seed, 1, 96) < 0.5 ? 'wood' : 'metal') : k, H = kind === 'noise' ? (Ln.h > 1.5 && Ln.h < 12 ? Ln.h : 4) : kind === 'wall' ? (Ln.h > 0 && Ln.h < 12 ? Ln.h : 1.6)")
    rep("T = kind === 'wall' ? 0.3 : kind === 'hedge' ? 0.9", "T = kind === 'noise' ? 0.22 : kind === 'wall' ? 0.3 : kind === 'hedge' ? 0.9")
    rep("const col = kind === 'wall' ? [172, 162, 142]", "const col = kind === 'noise' ? [118, 134, 126] : kind === 'wall' ? [172, 162, 142]")

def ground(st, rep):
    # (a banked road's stations kept where its edges leave a straight line too, not its middle only; the ground beside
    # a road, where its props stand and its rails run, at its edge's own height - banked, crowned - not its middle's)
    rep("const info = S2.map(s => { const q = n91At(R, s); return { s, q, hw: n91Hw(R, s), y: n91EdgeY(M, e, s, 0, q.x, q.z) }; });",
        "const B99 = n99Bank(M, R), info = S2.map(s => { const q = n91At(R, s), hw = n91Hw(R, s); return { s, q, hw, y: n91EdgeY(M, e, s, 0, q.x, q.z), yl: B99 ? n91EdgeY(M, e, s, hw, q.x - q.dz * hw, q.z + q.dx * hw) : 0, yr: B99 ? n91EdgeY(M, e, s, -hw, q.x + q.dz * hw, q.z - q.dx * hw) : 0 }; }); /* (round 99: a banked road's edges too) */")
    rep("if (ok) for (let j = keep[keep.length - 1] + 1; j <= i; j++) { const t = (info[j].s - A.s) / ((B.s - A.s) || 1); if (Math.abs(info[j].y - (A.y + (B.y - A.y) * t)) > 0.04) { ok = false; break; } }",
        "if (ok) for (let j = keep[keep.length - 1] + 1; j <= i; j++) { const t = (info[j].s - A.s) / ((B.s - A.s) || 1); if (Math.abs(info[j].y - (A.y + (B.y - A.y) * t)) > 0.04 || Math.abs(info[j].yl - (A.yl + (B.yl - A.yl) * t)) > 0.04 || Math.abs(info[j].yr - (A.yr + (B.yr - A.yr) * t)) > 0.04) { ok = false; break; } }")
    rep("if (!best) return h; const { d, R, k, t, px, pz, f } = best, hr = roadY(M, R, k, t, px, pz) + 0.03, sw = r90SwW(R, R.s[k] + t * (R.s[k + 1] - R.s[k]), f);",
        "if (!best) return h; const { d, R, k, t, px, pz, f } = best, eL = Math.max(0, Math.min(d, R.hw - 0.05 * m)) / (d || 1), hr = roadY(M, R, k, t, px + (x - px) * eL, pz + (z - pz) * eL) + 0.03, sw = r90SwW(R, R.s[k] + t * (R.s[k + 1] - R.s[k]), f); /* (round 99: the surface's height there, or at its edge) */")
    rep("yr = roadY(M, R, q.k, q.t, ex, ez) + 0.03, fall = yr - M.Raw(",
        "yr = roadY(M, R, q.k, q.t, q.x + q.nx * f * (R.hw - 0.05 * m), q.z + q.nz * f * (R.hw - 0.05 * m)) + 0.03 /* (round 99: its edge's height) */, fall = yr - M.Raw(")

def patch(st, rep):
    skip = set(os.environ.get('R99SKIP', '').split(',')) # (for tests only: parts left out)
    for f in (code, bank, decals, paths, noise, ground):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 99 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
