# Round 100: the buildings as they are built (claude/earth-more-real-2026-12.md). Applied after patches/r99.py (stamp
# D99A -> D100; the website's page from its round 99 one). Each replacement must match exactly once; round 100's own
# worker code is in e100net.js. Comments inside a replaced line are block comments (a // would swallow the rest).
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

NET = rd('e100net.js')

def code(st, rep):
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 100 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def floors(st, rep):
    # (storeys as tall as the map's height over its floors; the shaped roofs planned first; facade materials; shops)
    rep("const gm = gs / gn, PR = H0 > 0 || roofOnly ? null : r90Try(() => r90RoofPlan(p, pp, kind, rings, H, gm, nb, m)), top = PR ? PR.eave : gm + H, bot = H0 > 0 ? gm + H0 : gmin - 1.5;",
        "const gm = gs / gn, X100 = roofOnly ? null : r90Try(() => n100Roof(M, p, pp, kind, rings, H, gm, nb, opt, H0)), PR = H0 > 0 || roofOnly || X100 ? null : r90Try(() => r90RoofPlan(p, pp, kind, rings, H, gm, nb, m)), top = PR ? PR.eave : X100 ? X100.eave : gm + H, bot = H0 > 0 ? gm + H0 : gmin - 1.5; /* (round 100: X100) */")
    rep("nl = Math.max(1, Math.round(H / 3.1)), bay = sty === 2 || sty === 7 ? 3.6 : 3.0;",
        "FH = n100FH(p, pp, kind, H, top - gm), nl = Math.max(1, Math.min(99, Math.round((top - gm) / FH))), bay = sty === 2 || sty === 7 ? 3.6 : 3.0, mat100 = n100Mat(M, p, pp, kind, H, h), shop100 = !!opt.win && hashU(nb, 2, 100) < n100ShopP(M, kind, H), ph100 = opt.bdet && !roofOnly ? n100ParaH(kind, sty, H, X100, PR) : 0, topW = top + ph100, sg100 = ringArea(rings[0]) > 0 ? 1 : -1, plain100 = n100Plain(p, pp, rings, H, m); /* (round 100) */")
    rep("const L1 = along / m, L2 = (along + L) / m, wn = opt.win && sty !== 8 ? [[L1 / bay, 0, nl + 100 * sty], [L2 / bay, 0, nl + 100 * sty]] : null, yb = Math.max(bot, gm + H0 - 0.01) - (H0 > 0 ? 0 : 0), fl = (y) => (y - gm) / 3.1;",
        "const L1 = along / m, L2 = (along + L) / m, z100 = plain100 ? 0 : nl + 100 * (shop100 && (sty === 0 || sty === 2) && n100Faces(M, ax, az, bx, bz, nv, L) ? (sty === 2 ? 9 : 1) : sty) + 1000 * mat100, wn = opt.win && sty !== 8 ? [[L1 / bay, 0, z100], [L2 / bay, 0, z100]] : null, yb = Math.max(bot, gm + H0 - 0.01) - (H0 > 0 ? 0 : 0), fl = (y) => (y - gm) / FH; /* (round 100: storeys FH; shop fronts; facades) */")
    rep("c = mb.v(bx, top, bz, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[1][0], fl(top), wn[1][2]] : null), d = mb.v(ax, top, az, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[0][0], fl(top), wn[0][2]] : null);",
        "c = mb.v(bx, topW, bz, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[1][0], fl(topW), wn[1][2]] : null), d = mb.v(ax, topW, az, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[0][0], fl(topW), wn[0][2]] : null); /* (round 100: up to its parapet) */")

def roofs(st, rep):
    rep("const tri = PR ? [] : earcut(flat, holes, 2),", "const tri = PR || (X100 && X100.sh === 'mansard') ? [] : earcut(flat, holes, 2), /* (round 100) */")
    rep("rc = e91Lin(e91RoofC(RI, rings[0], W, p, pp, nb) || rp[Math.floor(hashU(nb, 11, 5) * rp.length) % rp.length]), base = rf.nv;",
        "rq100 = e91RoofC(RI, rings[0], W, p, pp, nb), rc = e91Lin(rq100 || rp[Math.floor(hashU(nb, 11, 5) * rp.length) % rp.length]), base = rf.nv; /* (round 100: rq100) */")
    rep("if (PR) r90RoofMesh(rf, mb, PR, rc, wcol); else for (let i = 0; i < flat.length; i += 2) rf.v(flat[i], top, flat[i + 1], 0, 1, 0, 0, 0, rc);",
        "if (PR) r90RoofMesh(rf, mb, PR, rc, wcol); else if (X100 && X100.sh === 'mansard') { /* (round 100: its own top) */ } else for (let i = 0; i < flat.length; i += 2) rf.v(flat[i], top, flat[i + 1], 0, 1, 0, 0, 0, rc);")
    rep("if (roofOnly) { /* (a canopy: its roof alone) */ }",
        "if (X100) r90Try(() => n100RoofMesh(M, rf, mb, X100, top, e91Lin(rq100 || n100RoofCol(X100, nb, kind)), wcol, opt)); if (opt.bdet >= 2 && !PR && !X100 && !roofOnly && !(H0 > 0)) r90Try(() => n100Units(M, rfC, rings, top, kind, H, FH, nb, wcol)); /* (round 100) */\n      if (roofOnly) { /* (a canopy: its roof alone) */ }")

def page(st, rep):
    # (the building detail asked of the worker: 2 high, 1 medium, 0 below)
    rep("win: lv !== 'vlow', maxB: lv === 'high' ? 60000", "win: lv !== 'vlow', bdet: lv === 'high' ? 2 : lv === 'medium' ? 1 : 0, maxB: lv === 'high' ? 60000")

def shader(st, rep):
    # (the wall shader: vWn.z = storeys + 100 x style + 1000 x facade; style 9 a shop front under an office's bands;
    # facades drawn at their own scale - brick courses, stone blocks, concrete panels' joints, boards, metal ribs - each
    # fading to its average where it is too fine for the screen)
    rep("if (vWn.z > 0.5) { float sty = floor(vWn.z / 100.0 + 0.001), nl = vWn.z - sty * 100.0; vec2 f = fract(vWn.xy), fw = fwidth(vWn.xy);",
        "if (vWn.z > 0.5) { float mt100 = floor(vWn.z / 1000.0 + 0.001), zz100 = vWn.z - mt100 * 1000.0; float sty = floor(zz100 / 100.0 + 0.001), nl = zz100 - sty * 100.0; vec2 f = fract(vWn.xy), fw = fwidth(vWn.xy);\n"
        "    if (mt100 > 0.5) { float bay100 = ((sty > 1.5 && sty < 2.5) || (sty > 6.5 && sty < 7.5) || sty > 8.5) ? 3.6 : 3.0; vec2 q100 = vec2(vWn.x * bay100, vWP88.y); float k100 = 1.0;\n"
        "      if (mt100 < 1.5) { vec2 b = q100 / vec2(0.225, 0.075); b.x += 0.5 * mod(floor(b.y), 2.0); vec2 bf = fract(b), bw = fwidth(b); float inB = smoothstep(0.045 - bw.x, 0.045 + bw.x, bf.x) * smoothstep(0.14 - bw.y, 0.14 + bw.y, bf.y); float hs = fract(sin(dot(floor(b), vec2(12.9898, 78.233))) * 43758.5453);\n"
        "        k100 = mix(mix(1.24, 0.9 + 0.15 * hs, inB), 0.98, smoothstep(0.3, 0.7, max(bw.x, bw.y))); }\n"
        "      else if (mt100 < 2.5) { vec2 b = q100 / vec2(0.62, 0.4); b.x += 0.5 * mod(floor(b.y), 2.0); vec2 bf = fract(b), bw = fwidth(b); float inB = smoothstep(0.025 - bw.x, 0.025 + bw.x, bf.x) * smoothstep(0.04 - bw.y, 0.04 + bw.y, bf.y); float hs = fract(sin(dot(floor(b), vec2(12.9898, 78.233))) * 43758.5453);\n"
        "        k100 = mix(mix(0.8, 0.95 + 0.09 * hs, inB), 0.97, smoothstep(0.3, 0.7, max(bw.x, bw.y))); }\n"
        "      else if (mt100 < 3.5) { float inP = smoothstep(0.012 - fw.x, 0.012 + fw.x, f.x) * smoothstep(0.02 - fw.y, 0.02 + fw.y, f.y); float hs = fract(sin(dot(floor(vWn.xy), vec2(12.9898, 78.233))) * 43758.5453);\n"
        "        k100 = mix(mix(0.74, 0.96 + 0.08 * hs, inP), 0.97, smoothstep(0.2, 0.5, max(fw.x, fw.y))); }\n"
        "      else if (mt100 < 4.5) { float b = q100.y / 0.19, bw = fwidth(b); k100 = mix(mix(0.7, 1.03, smoothstep(0.0, 0.22, fract(b))), 0.96, smoothstep(0.3, 0.7, bw)); }\n"
        "      else { float b = q100.x / 0.26, bw = fwidth(b); k100 = mix(0.93 + 0.09 * sin(fract(b) * 6.2832), 0.95, smoothstep(0.3, 0.7, bw)); }\n"
        "      diffuseColor.rgb *= k100; }")
    rep("gc = vec3(0.55, 0.66, 0.68); }\n    diffuseColor.rgb = mix(diffuseColor.rgb, gc, clamp(win, 0.0, 1.0) * 0.92);",
        "gc = vec3(0.55, 0.66, 0.68); }\n"
        "    else if (sty > 8.5) { float g0 = 1.0 - step(1.0, vWn.y); win = g0 * mix(RW59BX(0.05, 0.95) * RW59BY(0.06, 0.74), 0.55, far) + (1.0 - g0) * mix(RW59BX(0.04, 0.96) * RW59BY(0.28, 0.86), 0.5, far) * inS; gc = mix(vec3(0.16, 0.2, 0.23), vec3(0.17, 0.22, 0.26), 1.0 - g0); }\n"
        "    diffuseColor.rgb = mix(diffuseColor.rgb, gc, clamp(win, 0.0, 1.0) * 0.92);")
    rep("if (sty > 0.5 && sty < 1.5 && vWn.y < 1.0) { lit88 = 1.0; lc88 = vec3(1.0, 0.88, 0.66); }",
        "if (((sty > 0.5 && sty < 1.5) || sty > 8.5) && vWn.y < 1.0) { lit88 = 1.0; lc88 = vec3(1.0, 0.88, 0.66); }")

def patch(st, rep):
    skip = set(os.environ.get('R100SKIP', '').split(',')) # (for tests only: parts left out)
    for f in (code, floors, roofs, page, shader):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 100 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
