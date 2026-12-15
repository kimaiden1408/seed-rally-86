# Round 97: the Earth made more as it is (claude/earth-more-real-2026-12.md). Applied after patches/r96.py (stamp D96A
# -> D97A; the website's page from its round 96 one). Each replacement must match exactly once. Earlier rounds' code in
# the page is changed here where it was wrong; round 97's own parts are in e97net.js (the Earth's worker) and
# e97page.js (the page).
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

NET = rd('e97net.js')
PAGE = rd('e97page.js')

def code(st, rep):
    # (round 97's own parts: the worker's before the square's meshes, the page's before round 91's)
    for c in (NET, PAGE):
        if '</script>' in c: raise SystemExit('a closing script tag inside the round 97 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")
    rep("// ==== ROUND 91: THE EARTH EVERYWHERE (the page's own parts) ====", PAGE + "// ==== ROUND 91: THE EARTH EVERYWHERE (the page's own parts) ====")

def trees(st, rep):
    # (each tree's kind from its own tags - genus, leaf type - else from where it grows, and its size from its height:
    # e97net.js, n97Kind; the page draws five kinds, see treedraw)
    rep("const conifer = Math.abs(F.lat) > 50 ? 0.75 : Math.abs(F.lat) > 42 ? 0.4 : 0.12;",
        "const TK = n97TreeCtx(M); // (round 97: the kinds where it grows - see n97Kind)")
    rep("const put = (x, z, s, seed) => { if (x < 0 || z < 0 || x > W || z > W || !clearOfRoad(x, z)) return; const h = hashU(Math.round(x * 3), Math.round(z * 3), seed); out.grow(6); const a = out.a; a[out.n++] = x; a[out.n++] = M.Raw(x, z); a[out.n++] = z;",
        "const put = (x, z, s, seed, st, cx) => { if (x < 0 || z < 0 || x > W || z > W || !clearOfRoad(x, z)) return; const h = hashU(Math.round(x * 3), Math.round(z * 3), seed), y = M.Raw(x, z); out.grow(6); const a = out.a; a[out.n++] = x; a[out.n++] = y; a[out.n++] = z;")
    rep("a[out.n++] = s * (0.75 + 0.5 * h); a[out.n++] = h < conifer ? 1 : 0; a[out.n++] = hashU(seed, Math.round(x), Math.round(z)); };",
        "a[out.n++] = n97Size(st, s * (0.75 + 0.5 * h)); a[out.n++] = n97Kind(TK, st, cx || 'tree', hashU(Math.round(x * 5), Math.round(z * 5), seed + 31), y); a[out.n++] = hashU(seed, Math.round(x), Math.round(z)); };")
    rep("  for (const L of lists) for (const Fe of L.feats) { if (out.n / 6 > cap) break; const p = props(L, Fe), cls = p.class || p.subtype || '';",
        "  for (const L of lists) for (const Fe of L.feats) { if (out.n / 6 > cap) break; const p = props(L, Fe), cls = p.class || p.subtype || '', st = /tree|forest|wood|scrub|shrub|heath/.test(cls) ? n97Tags(p) : null;")
    rep("if (Fe.type === 1 && cls === 'tree') { for (const g of geom(Fe)) put(g[0] * u13 - ox, g[1] * u13 - oz, 1, 5); continue; }",
        "if (Fe.type === 1 && cls === 'tree') { for (const g of geom(Fe)) put(g[0] * u13 - ox, g[1] * u13 - oz, 1, 5, st, 'tree'); continue; }")
    rep("put(ax + (bx - ax) * s / Ld, az + (bz - az) * s / Ld, 0.9, 7); } } continue; }",
        "put(ax + (bx - ax) * s / Ld, az + (bz - az) * s / Ld, 0.9, 7, st, 'row'); } } continue; }")
    rep("put(x + (j1 - 0.5) * sp * 0.9, z + (j2 - 0.5) * sp * 0.9, forest ? 1.15 : 0.55, 11);",
        "put(x + (j1 - 0.5) * sp * 0.9, z + (j2 - 0.5) * sp * 0.9, forest ? 1.15 : 0.55, 11, st, forest ? 'forest' : 'scrub');")
    # (the streets' own trees: broadleaves - and palms where they grow)
    rep("  if (!M.r90) return; const m = M.F.m, W = M.F.W;\n  for (const R of M.roads) { const P = R.p90; if (!P || !P.sw || R.rank < 2",
        "  if (!M.r90) return; const m = M.F.m, W = M.F.W, TK = n97TreeCtx(M); // (round 97: TK)\n  for (const R of M.roads) { const P = R.p90; if (!P || !P.sw || R.rank < 2")
    rep("a[out.n++] = 0.62 + 0.25 * h; a[out.n++] = 0; a[out.n++] = h; } }",
        "a[out.n++] = 0.62 + 0.25 * h; a[out.n++] = n97Kind(TK, null, 'street', hashU(Math.round(Q.x * 5), Math.round(Q.z * 5), 61), Q.y); a[out.n++] = h; } }")

def treedraw(st, rep):
    # (the page draws the five kinds, their trunks their own colour: e97page.js)
    rep("if (!this.treeGeo) { const b = new THREE.IcosahedronGeometry(1, 0); b.scale(2.7, 2.5, 2.7); b.translate(0, 5.6, 0); const tr = new THREE.CylinderGeometry(0.17, 0.25, 4.4, 4, 1, true); tr.translate(0, 1.6, 0); const c = new THREE.ConeGeometry(2.3, 8.5, 6, 1, true); c.translate(0, 6.3, 0); this.treeGeo = [joinGeos([b, tr]), joinGeos([c, tr])]; }",
        "if (!this.treeGeo) this.treeGeo = n97TreeGeos(); // (round 97: five kinds)")
    rep("const cnt = [0, 0]; for (const i of L) cnt[A[i * 6 + 4] ? 1 : 0]++;",
        "const cnt = [0, 0, 0, 0, 0]; for (const i of L) cnt[Math.min(4, A[i * 6 + 4] | 0)]++;")
    rep("for (const k of [0, 1]) { if (!cnt[k]) continue; const im = new THREE.InstancedMesh(this.treeGeo[k], M.leaf[k], cnt[k]);",
        "for (const k of [0, 1, 2, 3, 4]) { if (!cnt[k]) continue; const im = new THREE.InstancedMesh(this.treeGeo[k], M.leaf, cnt[k]);")
    rep("if ((A[i * 6 + 4] ? 1 : 0) !== k) continue;", "if (Math.min(4, A[i * 6 + 4] | 0) !== k) continue;")
    rep("col.setHSL(k ? 0.33 : 0.24 + 0.07 * h, 0.32, 0.8 + 0.3 * h);", "n97TreeCol(col, k, h);")
    rep("const leaf = [e91Fade(new THREE.MeshLambertMaterial({ color: 0x4d6a34 }), 200, 650), e91Fade(new THREE.MeshLambertMaterial({ color: 0x2f4a33 }), 200, 650)]",
        "const leaf = n97LeafMat()")

def gores(st, rep):
    # (a gore paved from where the kerbs meet to where the roads lie 1.8 m apart, its hatching painted: e97net.js,
    # n97Wedge, n97Gores and n97GorePaint - not where a street's sidewalk runs along either side: there it is an island)
    rep("if (a.e.R.link || b.e.R.link) r = Math.min(r, 4 * m); if (dl < 25 * D2R) r = 0.4 * m;",
        "if (a.e.R.link || b.e.R.link) r = Math.min(r, 4 * m); if (dl < 25 * D2R) r = 0.4 * m; const sw97 = R => R.p90 && R.p90.sw && !R.kd.some(q => q !== 0); cor.gore = dl < 25 * D2R && !sw97(a.e.R) && !sw97(b.e.R); // (round 97)")
    rep("const ca = cutOf(a), cb = cutOf(b); if (ca) P = behind(P, ca); if (cb && P.length >= 3) P = behind(P, cb); if (P.length >= 3) shapes.push(P); }",
        "const ca = cutOf(a), cb = cutOf(b); if (ca) P = behind(P, ca); if (cb && P.length >= 3) P = behind(P, cb); if (P.length >= 3) shapes.push(P); const W97 = n97Wedge(c, ca, cb); if (W97) shapes.push(W97); } // (round 97: a gore's wedge)")
    rep("    e.rows = rows; }\n  // (each junction's area: its outline",
        "    e.rows = rows; }\n  try { n97Gores(M, V, vert, tri); } catch (er) { r90Err(er); } // (round 97: the gores' strips)\n  // (each junction's area: its outline")
    rep("r90Junctions(M, keepTri, mark, mky, wk, physTri, inSq); } catch (e) { r90Err(e); }",
        "r90Junctions(M, keepTri, mark, mky, wk, physTri, inSq); } catch (e) { r90Err(e); } try { n97GorePaint(M, mark, mky, inSq); } catch (e) { r90Err(e); }")
    rep("const open = otherRoad((p[0] + q[0]) / 2 + nx[k] * sg * 1.2 * m, (p[2] + q[2]) / 2 + nz[k] * sg * 1.2 * m, (ya + yb) / 2, R.i), top = open ? 0.05 : 0.95;",
        "const open = otherRoad((p[0] + q[0]) / 2 + nx[k] * sg * 1.2 * m, (p[2] + q[2]) / 2 + nz[k] * sg * 1.2 * m, (ya + yb) / 2, R.i) && !n97Wall(R, k, sg) && !n97Drop(M, p, q, nx[k] * sg, nz[k] * sg), top = open ? 0.05 : 0.95; // (round 97: n97Wall, n97Drop)")
    # (a deck's sides at the surface's width - see n97Drop)
    rep("for (const f of [1, 0, -1]) { const x = R.x[k] + nx[k] * R.hw * f, z = R.z[k] + nz[k] * R.hw * f, kk = Math.min(k, n - 2)",
        "const hwk = M.net ? n91Hw(R, R.s[k]) : R.hw; /* (round 97: the surface's width) */ for (const f of [1, 0, -1]) { const x = R.x[k] + nx[k] * hwk * f, z = R.z[k] + nz[k] * hwk * f, kk = Math.min(k, n - 2)")

def trunks(st, rep):
    # (a tree's trunk as the car meets it: 0.25 m round at the size most are, 0.7 m at most - before, 0.3 of its size, so a
    # tall tree from the map's own height (n97Size) stood a metre and more round)
    rep("const d = Math.hypot(lx - o[0], lz - o[2]), r = 0.3 * o[3];", "const d = Math.hypot(lx - o[0], lz - o[2]), r = Math.min(0.7, 0.08 + 0.17 * o[3]); /* (round 97) */")

def patch(st, rep):
    skip = set(os.environ.get('R97SKIP', '').split(',')) # (for tests only: parts left out)
    for f in (code, trees, treedraw, gores, trunks):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 97 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
