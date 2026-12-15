# Round 103: one country kit for every mode - the Earth's plants grown from the stages' and real courses' kit
# (claude/shared-world-2026-12.md). Applied after patches/r102.py (stamp D102 -> D103; the website's page from its round
# 102 one). Each replacement must match exactly once; round 103's worker code is in e103net.js, the page's in
# e103page.js. Comments inside a replaced line are block comments (a // would swallow the rest).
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

NET = rd('e103net.js')
PAGE = rd('e103page.js')

def code(st, rep):
    if '</script>' in NET or '</script>' in PAGE: raise SystemExit('a closing script tag inside the round 103 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")
    rep("function roadTex(kind, E, lo) { // (lo: the coarse one even on an upper setting - a kind the stage's road never has)",
        PAGE + "function roadTex(kind, E, lo) { // (lo: the coarse one even on an upper setting - a kind the stage's road never has)")

def trees(st, rep):
    # (the worker: each tree's facts for the kit, on every setting)
    rep("  const TK = n97TreeCtx(M); // (round 97: the kinds where it grows - see n97Kind)",
        "  const TK = n97TreeCtx(M), MT = n103Meta(M); // (round 97: the kinds where it grows - see n97Kind; round 103: MT, each tree's facts for the page's kit)")
    rep("a[out.n++] = hashU(seed, Math.round(x), Math.round(z)); };",
        "a[out.n++] = hashU(seed, Math.round(x), Math.round(z)); n103Put(MT, st, cx || 'tree', x, z); };")
    rep("  if (M.r90) try { r90StreetTrees(M, out, cap + 3000); } catch (e) { r90Err(e); } // (round 90: the streets' trees)\n  return out.n ? out.out() : null;",
        "  if (M.r90) try { r90StreetTrees(M, out, cap + 3000); } catch (e) { r90Err(e); } // (round 90: the streets' trees)\n  n103Fill(MT, out.n / 6); /* (round 103) */ return out.n ? { A: out.out(), meta: MT.b.out(), gen: MT.gen } : null;")
    rep("TR = opt.trees ? await treesOf(M, BL) : null;",
        "TR = await treesOf(M, BL); /* (round 103: on every setting - the car meets their trunks on every one) */")
    rep("    trees: TR, lamps:",
        "    trees: TR ? TR.A : null, tmeta: TR ? TR.meta : null, tgen: TR ? TR.gen : null, /* (round 103) */ lamps:")

def shared(st, rep):
    # (the plants' materials from one definition; a pool from flat matrices; a pool's own reach)
    rep("    mats[k] = new THREE.MeshLambertMaterial({ color: 0xffffff, side: PLANT_SIDE[k] ? THREE.DoubleSide : THREE.FrontSide, transparent: !!PLANT_SEE[k], opacity: PLANT_SEE[k] || 1, depthWrite: !PLANT_SEE[k] });\n    { const sway = !PLANT_STILL.has(k), m = mats[k]; m.defines = { PLANTK: PLANT_LOOK[k] || 0 }; m.extensions = { derivatives: true }; m.onBeforeCompile = sh => { if (sway) plantSwayShader(sh); plantLook(sh); }; m.customProgramCacheKey = () => 'sr86-plant:' + k; }",
        "    mats[k] = plantMat(k); /* (round 103: one definition for every mode - see plantMat) */")
    rep("for (let k = 0; k < n; k++) { M.set(Ms[k].elements, k * 16);",
        "const flat = Ms instanceof Float32Array; if (flat) M.set(Ms.subarray(0, n * 16)); /* (round 103: or one flat array of them) */ for (let k = 0; k < n; k++) { if (!flat) M.set(Ms[k].elements, k * 16);")
    rep("  if (!stagePools.length) return; const cp = camera.position, cx = cp.x, cy = cp.y, cz = cp.z, far = scene.fog ? scene.fog.far : 1e9, far2 = far * far, V = _ipV, gl = renderer.getContext();",
        "  if (!stagePools.length) return; const cp = camera.position, cx = cp.x, cy = cp.y, cz = cp.z, far0 = scene.fog ? scene.fog.far : 1e9, V = _ipV, gl = renderer.getContext();")
    rep("function cullChunks() {\n  if (!stageChunks.length) return;",
        "function cullChunks() {\n  if (!stageChunks.length && !stagePools.length) return; /* (round 103: a world of pools alone - the Earth's plants - culled too) */")
    rep("  for (const P of stagePools) {\n    const X = P.X, mLo = P.lo;",
        "  for (const P of stagePools) {\n    const X = P.X, mLo = P.lo, far = P.dmax ? Math.min(far0, P.dmax) : far0, far2 = far * far; /* (round 103: a pool's own reach) */")

def earth(st, rep):
    # (the Earth's page: its trees grown from the kit; placed again with the frame; dropped with their square)
    rep("    const M = this.materials(), n = A.length / 6, g = new THREE.Group(); if (!this.treeGeo) this.treeGeo = n97TreeGeos(); // (round 97: five kinds)",
        "    if (E103) { const g0 = new THREE.Group(); g0.userData.trees = A; return g0; } /* (round 103: drawn from the country's kit - see e103Plants; the places kept for the trunks) */\n    const M = this.materials(), n = A.length / 6, g = new THREE.Group(); if (!this.treeGeo) this.treeGeo = n97TreeGeos(); // (round 97: five kinds)")
    rep("      if (m.trees) { t.W = m.frame.W; g.add(this.trees(m.trees, t)); }",
        "      if (m.trees) { t.W = m.frame.W; g.add(this.trees(m.trees, t)); try { e103Plants(this, t, g, m.trees, m.tmeta, m.tgen); } catch (e) { console.warn('e103', e); } }")
    rep("o.g.updateMatrix(); o.g.updateMatrixWorld(true); } },",
        "o.g.updateMatrix(); o.g.updateMatrixWorld(true); } if (o.e103) e103Place(o); /* (round 103) */ },")
    rep("  dropTile(t) { if (t.st === 1 && t.job) this.cancel(t.job);",
        "  dropTile(t) { e103Drop(t); /* (round 103) */ if (t.st === 1 && t.job) this.cancel(t.job);")
    rep("    this.pump({ x: camera.position.x, y: camera.position.y, z: camera.position.z, cx: c.x, cz: c.z, vx: c.V ? c.V[0] : 0, vz: c.V ? c.V[2] : 0 }, dt, false);",
        "    this.pump({ x: camera.position.x, y: camera.position.y, z: camera.position.z, cx: c.x, cz: c.z, vx: c.V ? c.V[0] : 0, vz: c.V ? c.V[2] : 0 }, dt, false); e103Step(this, 4); /* (round 103: the plants, a few ms a frame) */")

def patch(st, rep):
    skip = set(os.environ.get('R103SKIP', '').split(','))
    for f in (code, trees, shared, earth):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 103 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
