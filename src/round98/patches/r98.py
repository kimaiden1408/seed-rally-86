# Round 98: the Earth drawn lighter on modest devices, its roads and their sides as they are
# (claude/earth-more-real-2026-12.md). Applied after patches/r97.py (stamp D97A -> D98A; the website's page from its
# round 97 one). Each replacement must match exactly once; round 98's own worker code is in e98net.js.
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

NET = rd('e98net.js')

def code(st, rep):
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 98 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def lo(st, rep):
    # (the lowest setting: the page tells its workers (CFG.lo), and its land, roads, sidewalks, buildings and paint are
    # made lighter - see e98net.js)
    rep("n: n.z >= E89.ZN ? 64 : 32, kB, grade, D",
        "n: n.z >= E89.ZN ? 64 : (Gfx.level === 'vlow' ? 16 : 32), kB, grade, D")
    rep("const E89 = { RE: 6378137, ZD: 14, ZN: 17, budget: 4, near: { high: 1500, medium: 1200, low: 900, vlow: 700 }, split: { high: 1.8, medium: 1.55, low: 1.3, vlow: 1.15 }, rebase: 2500, far: { high: 32000, medium: 22000, low: 14000, vlow: 9000 } };",
        "const E89 = { RE: 6378137, ZD: 14, ZN: 17, budget: 4, near: { high: 1500, medium: 1200, low: 900, vlow: 600 }, split: { high: 1.8, medium: 1.55, low: 1.3, vlow: 1.0 }, rebase: 2500, far: { high: 32000, medium: 22000, low: 14000, vlow: 6000 } }; /* (round 98: vlow lighter) */")
    rep("w.postMessage({ k: 'init', cfg: Object.assign({ pack: this.packed() ? 1 : 0 }, r90Cfg()) }); this.W.push(w); }",
        "w.postMessage({ k: 'init', cfg: Object.assign({ pack: this.packed() ? 1 : 0, lo: Gfx.level === 'vlow' ? 1 : 0 }, r90Cfg()) }); this.W.push(w); } this.lo98 = Gfx.level === 'vlow' ? 1 : 0; /* (round 98: lo) */")
    rep("  want(p) {\n    const lv = Gfx.level || 'high', KZ = this.kz(lv),",
        "  want(p) {\n    { const lo = Gfx.level === 'vlow' ? 1 : 0; if (this.W.length && this.lo98 !== lo) { this.lo98 = lo; for (const w of this.W) w.postMessage({ k: 'init', cfg: { lo } }); } } /* (round 98: the setting changed) */\n    const lv = Gfx.level || 'high', KZ = this.kz(lv),")
    rep("mk(m.road, M.road); mk(m.jun, M.jun); mk(m.mark, M.paint); mk(m.mky, M.paintY); const n0 = g.children.length;",
        "mk(m.road, M.road); mk(m.jun, M.jun); const p98 = g.children.length; mk(m.mark, M.paint); mk(m.mky, M.paintY); if (Gfx.lo()) for (let q = p98; q < g.children.length; q++) g.children[q].userData.p90 = 2; /* (round 98: the paint near only, on the low settings) */ const n0 = g.children.length;")
    rep("mk(m.bld, M.bldW, { cast: true, bld: true }); mk(m.roof, M.roof, { cast: true, bld: true });",
        "mk(m.bld, m.bldPlain ? M.bld : M.bldW, { cast: true, bld: true }); mk(m.roof, M.roof, { cast: true, bld: true }); /* (round 98: bldPlain) */")
    # (the worker)
    rep("for (const e of net.edges) { let w = e.R.hw; if (e.R.hwS) for (const v of e.R.hwS) w = Math.max(w, v); e.cols = w >= 4.5 * m ? N91COL : N91COL3; }",
        "for (const e of net.edges) { let w = e.R.hw; if (e.R.hwS) for (const v of e.R.hwS) w = Math.max(w, v); e.cols = w >= 4.5 * m && !n98Lo() ? N91COL : N91COL3; } /* (round 98) */")
    rep("mbC = new CM({ col: true, wn: !!opt.win }, W), rfC = new CM({ col: true }, W);",
        "mbC = new CM({ col: true, wn: !!opt.win }, W), rfC = n98Lo() && !opt.win ? mbC : new CM({ col: true }, W); /* (round 98: one mesh) */")
    rep("  return { mesh: mbC.out(), roof: rfC.out(), n: nb };",
        "  return { mesh: mbC.out(), roof: rfC === mbC ? null : rfC.out(), n: nb, plain: rfC === mbC };")
    rep("bld: BL.mesh, roof: BL.roof,", "bld: BL.mesh, roof: BL.roof, bldPlain: !!BL.plain,")
    rep("const rings = []; for (const r of poly) { const loc = []; for (let i = 0; i < r.length; i += 2) loc.push(r[i] * u, r[i + 1] * u); const c = clipRing(loc, 0, 0, W, W); if (c.length >= 6) rings.push(c); } if (!rings.length || Math.abs(ringArea(rings[0])) < 4 * m * m) continue;",
        "const rings = []; for (const r of poly) { const loc = []; for (let i = 0; i < r.length; i += 2) loc.push(r[i] * u, r[i + 1] * u); const c = clipRing(loc, 0, 0, W, W); if (c.length >= 6) rings.push(c); } if (!rings.length || Math.abs(ringArea(rings[0])) < 4 * m * m) continue; if (n98Lo() && Math.abs(ringArea(rings[0])) < 30 * m * m && H < 8) { n98Walls(rings, wall, M, H, H0); continue; } /* (round 98: a small one's walls only) */")
    rep("for (const [a, b] of [[0, 1], [2, 3], [3, 4], [5, 6]]) { if (up) { mb.t(I[a], I[b], J[b]); mb.t(I[a], J[b], J[a]); } else { mb.t(I[a], J[b], I[b]); mb.t(I[a], J[a], J[b]); } }",
        "for (const [a, b] of n98Lo() ? [[0, 1], [2, 4]] : [[0, 1], [2, 3], [3, 4], [5, 6]]) { if (up) { mb.t(I[a], I[b], J[b]); mb.t(I[a], J[b], J[a]); } else { mb.t(I[a], J[b], I[b]); mb.t(I[a], J[a], J[b]); } } /* (round 98) */")

def lo2(st, rep):
    # (more for the lowest setting: buildings drawn within 350 m (was 500), each as its whole outline (not its parts),
    # small ones' walls only; a junction's outline simplified within 0.3 m (was 0.13); the land's nodes a step coarser)
    rep("bR = { high: 1500, medium: 1100, low: 750, vlow: 500 }[lv] || 1100", "bR = { high: 1500, medium: 1100, low: 750, vlow: 350 }[lv] || 1100")
    rep("const P = p.has_parts && parts.has(p.id) ? parts.get(p.id) : null;", "const P = p.has_parts && parts.has(p.id) && !n98Lo() ? parts.get(p.id) : null; /* (round 98) */")
    rep("const a1 = dp(S.slice(0, h + 1), 0.13 * m), a2 = dp(S.slice(h).concat([S[0]]), 0.13 * m);",
        "const tl = (n98Lo() ? 0.3 : 0.13) * m, a1 = dp(S.slice(0, h + 1), tl), a2 = dp(S.slice(h).concat([S[0]]), tl); /* (round 98) */")
    rep("split: { high: 1.8, medium: 1.55, low: 1.3, vlow: 1.0 }", "split: { high: 1.8, medium: 1.55, low: 1.3, vlow: 0.9 }")

def surfaces(st, rep):
    # (each road drawn in its own surface: e98net.js, n98Look, n98Cm; the page's materials for them)
    rep("const hw = wm / 2 * m, surf = surfOf(sg.cls, sj);", "const hw = wm / 2 * m, surf = surfOf(sg.cls, sj), look = n98Look(surf, sj); /* (round 98) */")
    rep("hw, wm, surf, name: sg.name,", "hw, wm, surf, look, name: sg.name,")
    rep("const road = new CM({ uv: true }, W, 2), jmb = new CM({ uv: true }, W, 2)", "const rdx = {}, road = new CM({ uv: true }, W, 2), jmb = new CM({ uv: true }, W, 2)")
    rep("const cm = kind === 3 ? jmb : road;", "const cm = n98Cm(kind, surf, ri, M, jmb, road, rdx, W); /* (round 98) */")
    rep("road: road.out(), jun: jmb.out(),", "road: road.out(), jun: jmb.out(), roadG: rdx[1] ? rdx[1].out() : null, roadD: rdx[2] ? rdx[2].out() : null, roadS: rdx[3] ? rdx[3].out() : null, roadC: rdx[4] ? rdx[4].out() : null,")
    rep("for (const k of ['road', 'jun', 'mark', 'mky', 'walk', 'props', 'sigl', 'st', 'tun', 'bld', 'roof', 'water']) bufsOf(r[k], L);",
        "for (const k of ['road', 'jun', 'roadG', 'roadD', 'roadS', 'roadC', 'mark', 'mky', 'walk', 'props', 'sigl', 'st', 'tun', 'bld', 'roof', 'water']) bufsOf(r[k], L);")
    rep("for (let q = 0; q + 2 < tris.length; q += 3) tri(ids[tris[q]], ids[tris[q + 1]], ids[tris[q + 2]], jk, 0, 4095);",
        "const js98 = n98JSurf(C); for (let q = 0; q + 2 < tris.length; q += 3) tri(ids[tris[q]], ids[tris[q + 1]], ids[tris[q + 2]], jk, js98, 4095);")
    rep("mk(m.road, M.road); mk(m.jun, M.jun); const p98 = g.children.length;",
        "mk(m.road, M.road); mk(m.jun, M.jun); mk(m.roadG, M.roadG); mk(m.roadD, M.roadD); mk(m.roadS, M.roadS); mk(m.roadC, M.roadC); const p98 = g.children.length;")
    rep("    gameState().roadMats = [road, jun]; return this.mats = { key, road, jun, paint, struct, tun, bld, bldW, roof, water, glow, tglow, pool, pole, lens, leaf, trunk };",
        "    const sfx98 = (map, kind) => { const q = new THREE.MeshPhongMaterial({ map, specular: 0x000000, shininess: 10, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); q.onBeforeCompile = roadLampShader; q.userData.kind = kind; return q; }; road.userData.kind = 'tarmac'; jun.userData.kind = 'tarmac'; // (round 98: each surface its own)\n"
        "    const roadG = sfx98(roadTex('gravel', E, true), 'gravel'), roadD = sfx98(roadTex('gravel', { gravel: ['#7a6a54', '#5e5040', '#91806a', ['#6c5d49', '#86745c', '#54473a', '#9c8b72']] }, true), 'gravel'), roadS = sfx98(roadTex('stone', E, true), 'stone'), roadC = sfx98(roadTex('concrete', E, true), 'concrete');\n"
        "    gameState().roadMats = [road, jun, roadG, roadD, roadS, roadC]; return this.mats = { key, road, jun, roadG, roadD, roadS, roadC, paint, struct, tun, bld, bldW, roof, water, glow, tglow, pool, pole, lens, leaf, trunk };")

def wadis(st, rep):
    # (a river that runs only after rain - a wadi, a dry creek (Overture's is_intermittent) - drawn as water was a lake
    # beside Tamanrasset in the Sahara: such water is left as its bed, the land's own; the page's roads know their look)
    rep("if (WSKIP.test(p.class || '')) continue;", "if (WSKIP.test(p.class || '') || p.is_intermittent === true || p.is_intermittent === 'true' || p.is_intermittent === 1) continue; /* (round 98: dry most of the year) */")
    rep("hwp: R.hwS ? Float32Array.from(R.s, s => n91Hw(R, s)) : null, kd: R.kd, name: R.name })", "hwp: R.hwS ? Float32Array.from(R.s, s => n91Hw(R, s)) : null, kd: R.kd, name: R.name, look: R.look || 0 })")

def patch(st, rep):
    skip = set(os.environ.get('R98SKIP', '').split(',')) # (for tests only: parts left out)
    for f in (code, lo, lo2, surfaces, wadis):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 98 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
