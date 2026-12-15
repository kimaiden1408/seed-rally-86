# Round 91: the Earth everywhere (claude/earth-everywhere-2026-12.md). Applied after patches/r90.py (stamp D90A ->
# D91A; the website's page from its round 90 one). Each replacement must match exactly once.
#  - The land's heights: a pixel whose tile is not in comes from the finest zoom whose tile is, one zoom after another,
#    never branching. Before, each missing zoom asked four pixels of the next: 4^z lookups wherever several zooms were
#    missing, so the worker hung on every square beyond the lidar's tiles (Korea, Russia, most of the world).
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
SRC = rd('e91src.js')
NET = SRC + '\n' + rd('e91net.js') + '\n' + rd('e91roof.js')
PAGE = SRC + '\n' + rd('e91page.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def heights(st, rep):
    rep("""  if (h) return h[(J - ty * 512) * 512 + (I - tx * 512)];
  if (z === 0) return 0; return demAt(z - 1, (I + 0.5) / N * CIRC - HALF, HALF - (J + 0.5) / N * CIRC);
}""", """  if (h) return h[(J - ty * 512) * 512 + (I - tx * 512)];
  if (z === 0) return 0; return demCoarse(z - 1, (I + 0.5) / N * CIRC - HALF, HALF - (J + 0.5) / N * CIRC);
}
// (round 91: the land's model at (mx, my) from the finest zoom up to z whose tile there is in, between that zoom's four
// nearest pixels - each, where its own tile is not in, the nearest pixel of the finest zoom that is. One zoom after
// another, never branching: before, a missing tile asked four pixels of the zoom below, each of those four more, 4^z
// lookups where several zooms were missing - the worker hung on every square beyond the lidar's tiles: Korea, Russia)
function demHas(z, mx, my) { const N = Math.pow(2, z), S = CIRC / N; return !!DEM.get(dkey(z, clamp(Math.floor((mx + HALF) / S), 0, N - 1), clamp(Math.floor((HALF - my) / S), 0, N - 1))); }
function demNear(z, I, J) {
  for (;;) { const N = Math.pow(2, z) * 512; if (I < 0) I += N; else if (I >= N) I -= N; if (J < 0) J = 0; else if (J >= N) J = N - 1;
    const tx = Math.floor(I / 512), ty = Math.floor(J / 512), h = DEM.get(dkey(z, tx, ty)); if (h) return h[(J - ty * 512) * 512 + (I - tx * 512)];
    if (z === 0) return 0; I = Math.floor(I / 2); J = Math.floor(J / 2); z--; }
}
function demCoarse(z, mx, my) {
  while (z > 0 && !demHas(z, mx, my)) z--;
  const N = Math.pow(2, z) * 512, px = (mx + HALF) / CIRC * N - 0.5, py = (HALF - my) / CIRC * N - 0.5, I = Math.floor(px), J = Math.floor(py), fx = px - I, fy = py - J;
  const a = demNear(z, I, J), b = demNear(z, I + 1, J), c = demNear(z, I, J + 1), d = demNear(z, I + 1, J + 1);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}""")

def network(st, rep):
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 91 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")
    # (round 90's preparation once per model - the tiles and the land's grading both ask for it - with the network in it)
    rep("async function r90Prep(M) {", "function r90Prep(M) { return M.r90p || (M.r90p = r90Prep0(M)); }\nasync function r90Prep0(M) {")
    rep("""  for (const J of M.jun) { r90Junction(M, J); for (const a of J.arms || []) a.R.p90.arms.push(a); }
  r90Crossings(M);
}""", """  for (const J of M.jun) { r90Junction(M, J); for (const a of J.arms || []) a.R.p90.arms.push(a); }
  // (round 91: the roads as one surface - see n91Net; round 90's arms cut back to its areas)
  try { n91Widths(M); n91Net(M); n91Finish(M); n91Arms(M); } catch (e) { r90Err(e); M.net = null; for (const R of M.roads) { R.n91cut = null; R.hwS = null; } }
  r90Crossings(M);
  if (M.net) try { n91Surface(M); } catch (e) { r90Err(e); M.net = null; }
}""")
    # (the roads' heights at grade as roads are built - see n91Profile - before the bridges' and tunnels')
    rep("""  for (const R of roads) for (let k = 0; k < R.np; k++) R.h[k] = Sat(R.x[k], R.z[k]);
  structHeights(M);""", """  for (const R of roads) for (let k = 0; k < R.np; k++) R.h[k] = Sat(R.x[k], R.z[k]);
  try { n91Covered(M); n91Profile(M); } catch (e) { r90Err(e); }
  structHeights(M);""")
    rep("const BL = await buildingsOf(M, opt, wall)", "const BL = await buildingsOf(M, opt, M.net ? n91WallF(M, wall) : wall)")
    rep("r90Props(M, { pr, sgl, wires, lamps, wall, inSq, opt, town })", "r90Props(M, { pr, sgl, wires, lamps, wall: M.net ? n91WallF(M, wall) : wall, inSq, opt, town })")
    # (whether the square's land is a surface model - a tile made from a coarser one, beyond the lidar: buildings in it)
    rep("""  await demEnsure(ZD, MX0 - M * g, MY0 - S - M * g, MX0 + S + M * g, MY0 + M * g);
  const raw = new Float32Array(N * N);""", """  await demEnsure(ZD, MX0 - M * g, MY0 - S - M * g, MX0 + S + M * g, MY0 + M * g);
  const own = DEM.get(dkey(ZD, tx, ty)), dsm = !own || !!own.syn; // (round 91)
  const raw = new Float32Array(N * N);""")
    # (beyond the lidar, the land's model as the ground in its towns: n91Dtm)
    rep("for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) raw[j * N + i] = demAt(ZD, MX0 + (i - M) * g, MY0 - (j - M) * g);\n",
        "for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) raw[j * N + i] = demAt(ZD, MX0 + (i - M) * g, MY0 - (j - M) * g);\n  let dtm = null; if (dsm) try { dtm = await n91Dtm(raw, N, M, g, MX0, MY0, tx, ty); } catch (e) { r90Err(e); }\n")
    rep("  return { MX0, MY0, g, M, N, raw, h: out };\n}", "  return { MX0, MY0, g, M, N, raw, h: out, dsm, dtm };\n}")
    rep("  const M = { tx, ty, F, L, roads, cons, jun, grid, jgrid, CS, off, NC, Sat, Raw, toMerc, rail: D.rail };", "  const M = { tx, ty, F, L, roads, cons, jun, grid, jgrid, CS, off, NC, Sat, Raw, toMerc, rail: D.rail, dsm: !!L.dsm, town: (D.segs || []).length > 700 };")
    # (the heights on a road: the surface's)
    rep("""function roadY(M, R, k, t, x, z) {
  const hc = R.h[k] + (R.h[Math.min(k + 1, R.np - 1)] - R.h[k]) * t; if (R.kd[Math.min(k, R.np - 2)]) return hc;""", """function roadY(M, R, k, t, x, z) {
  const hc = R.h[k] + (R.h[Math.min(k + 1, R.np - 1)] - R.h[k]) * t; if (M.net && M.net.ix) { const y = n91Y(M, x, z, hc + 1.2); if (y !== null && y > hc - 2) return y; } if (R.kd[Math.min(k, R.np - 2)]) return hc;""")
    rep("function r90SurfY(M, R, k, t, x, z, lat) { const m = M.F.m; let y = roadY(M, R, k, t, x, z) + 0.03;",
        "function r90SurfY(M, R, k, t, x, z, lat) { const m = M.F.m; if (M.net && M.net.ix) { const hc = R.h[k] + (R.h[Math.min(k + 1, R.np - 1)] - R.h[k]) * t, y0 = n91Y(M, x, z, hc + 1.2); if (y0 !== null && y0 > hc - 2) return y0; } let y = roadY(M, R, k, t, x, z) + 0.03;")
    rep("function r90Cut(R, s, f) { for (const A of R.p90.arms) {", "function r90Cut(R, s, f) { if (R.n91cut && n91Cut(R, s)) return true; for (const A of R.p90.arms) {")
    # (the square's meshes: the network's surface in place of the ribbons and the junctions' discs; its sidewalks)
    rep("for (const [p, q, r, kp, kq, kr] of [[A[0], A[1], B[0], key(k, 0), key(k, 1), key(k + 1, 0)],", "if (!M.net) for (const [p, q, r, kp, kq, kr] of [[A[0], A[1], B[0], key(k, 0), key(k, 1), key(k + 1, 0)],")
    rep("    if (M.r90) try { r90Walks(M, R, nx, nz, wk, physTri, inSq, jmb); } catch (e) { r90Err(e); }", "    if (M.r90 && !M.net) try { r90Walks(M, R, nx, nz, wk, physTri, inSq, jmb); } catch (e) { r90Err(e); }")
    rep("  for (const J of M.jun) { if (!inSq(J.x, J.z, J.R + 2)) continue;", "  if (M.net && M.net.T) { try { n91Emit(M, keepTri); } catch (e) { r90Err(e); } try { n91Walks(M, wk, physTri, inSq); } catch (e) { r90Err(e); } } // (round 91: the roads as one surface)\n  for (const J of M.net && M.net.T ? [] : M.jun) { if (!inSq(J.x, J.z, J.R + 2)) continue;")
    rep("roads: M.roads.filter(R => R.np >= 2).map(R => ({ i: R.i, rank: R.rank, ow: R.ow, hw: R.hw, x: R.x, z: R.z, h: R.h, kd: R.kd, name: R.name }))",
        "roads: M.roads.filter(R => R.np >= 2).map(R => ({ i: R.i, rank: R.rank, ow: R.ow, hw: R.hw, x: R.x, z: R.z, h: M.net ? n91H(M, R) : R.h, hwp: R.hwS ? Float32Array.from(R.s, s => n91Hw(R, s)) : null, kd: R.kd, name: R.name }))")
    # (the land's grading: to the surface)
    rep("  if (M) { const Fm = M.F, sx = Fm.kB, ox", "  if (M && !M.r90p) { try { await r90Prep(M); } catch (e) { } }\n  if (M) { const Fm = M.F, sx = Fm.kB, ox")
    rep("    for (let j = 0; j < N1; j++) for (let i = 0; i < N1; i++) { const lx = ox + (i - 1) * gl, lz = oz + (j - 1) * gl, A = nearRoads(M, lx, lz); let h = H[j * N1 + i];",
        "    if (M.net && M.net.ix) n91Grade(M, H, N1, ox, oz, gl, flat); else for (let j = 0; j < N1; j++) for (let i = 0; i < N1; i++) { const lx = ox + (i - 1) * gl, lz = oz + (j - 1) * gl, A = nearRoads(M, lx, lz); let h = H[j * N1 + i];")

def calls(st, rep):
    # (the roads, the junctions and the lines in two by two chunks - a kilometre or so - not four by four: a quarter of the
    # draw calls; the lines white and yellow in one mesh)
    rep("class CM { constructor(o, W) { this.o = o; this.W = W; this.c = new Map(); } ci(x, z) { const q = this.W / NCH; return clamp(Math.floor(x / q), 0, NCH - 1) + NCH * clamp(Math.floor(z / q), 0, NCH - 1); }",
        "class CM { constructor(o, W, n) { this.o = o; this.W = W; this.n = n || NCH; this.c = new Map(); } ci(x, z) { const n = this.n, q = this.W / n; return (n === NCH ? 0 : 100) + clamp(Math.floor(x / q), 0, n - 1) + n * clamp(Math.floor(z / q), 0, n - 1); }")
    rep("const road = new CM({ uv: true }, W), jmb = new CM({ uv: true }, W), mark = new CM({}, W),", "const road = new CM({ uv: true }, W, 2), jmb = new CM({ uv: true }, W, 2), mark = new CM({}, W, 2),")
    rep("mky = new CM({}, W)", "mky = new CM({}, W, 2)")
    rep("road: road.out(), jun: jmb.out(), mark: mark.out(), mky: mky.out(),", "road: road.out(), jun: jmb.out(), mark: n91Paint(mark.out(), mky.out()), mky: null,")
    rep("const paint = new THREE.MeshPhongMaterial({ color: 0xe6e6e0, specular: 0x000000,", "const paint = new THREE.MeshPhongMaterial({ color: 0xffffff, vertexColors: true, specular: 0x000000,")
    # (the trees in two by two chunks too, shown within reach of the camera each)
    rep("const W = t.W || 2000, q4 = W / 4, by = new Map(); for (let i = 0; i < n; i++) { const ci = clamp(Math.floor(A[i * 6] / q4), 0, 3) + 4 * clamp(Math.floor(A[i * 6 + 2] / q4), 0, 3);",
        "const W = t.W || 2000, q4 = W / 2, by = new Map(); for (let i = 0; i < n; i++) { const ci = clamp(Math.floor(A[i * 6] / q4), 0, 1) + 2 * clamp(Math.floor(A[i * 6 + 2] / q4), 0, 1);")
    rep("if (t.tch) for (const C of t.tch) { const ci = C.ci % 4, cj = Math.floor(C.ci / 4), ox = -E89.HALF + t.tx * S14 + (ci + 0.5) * q4, oy = E89.HALF - t.ty * S14 - (cj + 0.5) * q4, dc = Math.max(0, Math.hypot((ox - MX) * A.k, (oy - MY) * A.k) - q4 * A.k * 0.7), dv = Math.max(0, Math.hypot((ox - CMX) * A.k, (oy - CMY) * A.k) - q4 * A.k * 0.7);",
        "if (t.tch) for (const C of t.tch) { const q2 = S14 / 2, ci = C.ci % 2, cj = Math.floor(C.ci / 2), ox = -E89.HALF + t.tx * S14 + (ci + 0.5) * q2, oy = E89.HALF - t.ty * S14 - (cj + 0.5) * q2, dc = Math.max(0, Math.hypot((ox - MX) * A.k, (oy - MY) * A.k) - q2 * A.k * 0.7), dv = Math.max(0, Math.hypot((ox - CMX) * A.k, (oy - CMY) * A.k) - q2 * A.k * 0.7);")

def thin(st, rep):
    # (trees and street lamps thinned with distance: each chunk's in a random order, as many drawn as its distance allows -
    # all near the camera, fewer further out, none beyond its reach)
    rep("for (const [ci, L] of by) { const cnt = [0, 0];", "for (const [ci, L] of by) { L.sort((a, b) => ((a * 2654435761) >>> 0) % 4096 - ((b * 2654435761) >>> 0) % 4096); const cnt = [0, 0];")
    rep("im.frustumCulled = false; /* (its geometry's bounds are one tree's: the chunk's reach decides instead) */ g.add(im); C.m.push(im); }",
        "im.frustumCulled = false; /* (its geometry's bounds are one tree's: the chunk's reach decides instead) */ im.userData.n = cnt[k]; g.add(im); C.m.push(im); }")
    rep("for (const im of C.m) { im.visible = dc < tR; im.castShadow = dv < sR * 0.6; } } }",
        "for (const im of C.m) { const f = dc < 220 ? 1 : dc < tR ? 1 - 0.8 * (dc - 220) / Math.max(1, tR - 220) : 0, nn = im.userData.n || im.count; im.count = Math.round(nn * f); im.visible = im.count > 0; im.castShadow = dv < sR * 0.6; } }\n      if (t.pch) for (const P of t.pch) { const q2 = S14 / 2, ox = -E89.HALF + t.tx * S14 + ((P.ci % 2) + 0.5) * q2, oy = E89.HALF - t.ty * S14 - (Math.floor(P.ci / 2) + 0.5) * q2, dc = Math.max(0, Math.hypot((ox - MX) * A.k, (oy - MY) * A.k) - q2 * A.k * 0.7), f = dc < 120 ? 1 : dc < 380 ? 1 - (dc - 120) / 260 : 0; P.im.count = Math.round(P.im.userData.n * f); P.im.visible = P.im.count > 0; } }")
    rep("const p = new THREE.CylinderGeometry(0.09, 0.12, 9, 6);", "const p = new THREE.CylinderGeometry(0.09, 0.12, 9, 5, 1, true);")
    rep("const poles = new THREE.InstancedMesh(this.poleGeo, M.pole, n), o = new THREE.Object3D(), gp = [], pp = [], pi = [], pu = [];",
        "const q2 = (t.W || 2000) / 2, byC = [[], [], [], []], at = new Array(n); for (let i = 0; i < n; i++) byC[clamp(Math.floor(L[i * 4] / q2), 0, 1) + 2 * clamp(Math.floor(L[i * 4 + 2] / q2), 0, 1)].push(i); t.pch = []; const PC = byC.map((I, c) => { if (!I.length) return null; I.sort((a, b) => ((a * 2654435761) >>> 0) % 4096 - ((b * 2654435761) >>> 0) % 4096); I.forEach((i, j) => { at[i] = [c, j]; }); const im = new THREE.InstancedMesh(this.poleGeo, M.pole, I.length); im.castShadow = false; im.frustumCulled = false; im.userData.n = I.length; g.add(im); t.pch.push({ ci: c, im }); return im; }), o = new THREE.Object3D(), gp = [], pp = [], pi = [], pu = [];")
    rep("o.updateMatrix(); poles.setMatrixAt(i, o.matrix);", "o.updateMatrix(); PC[at[i][0]].setMatrixAt(at[i][1], o.matrix);")
    rep("poles.castShadow = false; poles.frustumCulled = false; g.add(poles);", "")

def fade(st, rep):
    if '</script>' in PAGE: raise SystemExit('a closing script tag inside the round 91 page code')
    rep("// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====", PAGE + "// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====")
    # (each tree and lamp thinned by its own distance in the shader: drawn all within ~200 m, a share falling to none at
    # the reach - by a hash of its place, so the same ones stay - its points folded to nothing past it)
    rep("    const leaf = [new THREE.MeshLambertMaterial({ color: 0x4d6a34 }), new THREE.MeshLambertMaterial({ color: 0x2f4a33 })], trunk = new THREE.MeshLambertMaterial({ color: 0x5a4632 });",
        "    const leaf = [e91Fade(new THREE.MeshLambertMaterial({ color: 0x4d6a34 }), 200, 650), e91Fade(new THREE.MeshLambertMaterial({ color: 0x2f4a33 }), 200, 650)], trunk = new THREE.MeshLambertMaterial({ color: 0x5a4632 });")
    rep("    const pole = new THREE.MeshLambertMaterial({ color: 0x8a8c8e }), lens", "    const pole = e91Fade(new THREE.MeshLambertMaterial({ color: 0x8a8c8e }), 110, 380), lens")

def imagery(st, rep):
    # (the land's pictures: each country's own aerial photographs where open ones are served - see e91Image)
    rep("      if (!this.packed()) return load(url);", "      if (!this.packed()) return e91Image(this, z, x, y, res, rej);")
    rep("n.job = this.send({ k: 'node', z: n.z, x: n.x, y: n.y, n: n.z >= E89.ZN ? 64 : 32, kB, grade, D },", "n.job = this.send({ k: 'node', z: n.z, x: n.x, y: n.y, n: n.z >= E89.ZN ? 64 : 32, kB, grade, D, iz: this.packed() ? 14 : e91ImgZoom(n.z, n.x, n.y) },")
    rep("const job = msg.k === 'node' ? buildNode(msg.z, msg.x, msg.y, msg.n, msg.kB, msg.grade, msg.D || 0) :", "const job = msg.k === 'node' ? buildNode(msg.z, msg.x, msg.y, msg.n, msg.kB, msg.grade, msg.D || 0, msg.iz || 14) :")
    rep("async function buildNode(z, x, y, n, kB, grade, D) {", "async function buildNode(z, x, y, n, kB, grade, D, iz) {")
    rep("  const zi = Math.min(z, 14), Si = tsz(zi),", "  const zi = Math.min(z, iz || 14), Si = tsz(zi),")
    # (a country's own photographs not tinted as the picture from space is)
    rep("I.mat = this.morph(new THREE.MeshLambertMaterial({ map: tex || null, color: tex ? this.tint() :", "I.mat = this.morph(new THREE.MeshLambertMaterial({ map: tex || null, color: tex ? (tex.userData && tex.userData.nat ? new THREE.Color(tex.userData.k, tex.userData.k * 0.995, tex.userData.k * 0.985) : this.tint()) :")
    rep("the picture from space Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 &amp; 2017), CC BY 4.0.",
        "the picture from space Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 &amp; 2017), CC BY 4.0; the aerial photographs, where open ones are served: © swisstopo (SWISSIMAGE); Beeldmateriaal.nl / PDOK (CC BY 4.0); basemap.at (CC BY 4.0); Datenquelle: Bayerische Vermessungsverwaltung - www.geodaten.bayern.de (CC BY 4.0); 出典 国土地理院 (シームレス空中写真); PNOA cedido por © Instituto Geográfico Nacional (CC BY 4.0); © IGN - Licence Ouverte (BD ORTHO); USGS The National Map (public domain).")

def campos(st, rep):
    # (three.js r128 hands the camera's place only to some materials - Phong, Standard, shader materials or any with an
    # environment map: every Lambert and Basic one, the land's, the buildings', the trees', read it as the world's origin.
    # So the land's blending into its coarser parent (E89's morph), the haze's colour by its direction and the trees' fade
    # all measured from the origin rather than the eye - wrong far from it, and wholly wrong high up: at Gletsch, 1760 m,
    # every fine land node near the car was drawn with its parent's coarse heights. Every shader built on three's common
    # chunk now works the camera's place out from the view matrix, which every mesh material is given)
    rep("{ const C = THREE.ShaderChunk;\n  C.fog_pars_vertex += NL",
        "THREE.ShaderChunk.common += '\\nvec3 e91CamPos() { vec3 t = viewMatrix[3].xyz; return -vec3(dot(viewMatrix[0].xyz, t), dot(viewMatrix[1].xyz, t), dot(viewMatrix[2].xyz, t)); }\\n#define cameraPosition e91CamPos()\\n';\n{ const C = THREE.ShaderChunk;\n  C.fog_pars_vertex += NL")

def ground(st, rep):
    # (the land's grain up close - e91Detail - in the land's own shader, its program keyed apart)
    rep("transformed.y = mix(transformed.y, aM.x, clamp((dd - 0.8 * aM.y) / (0.18 * aM.y), 0.0, 1.0)); }'); };\n    mat.customProgramCacheKey = () => 'e89land'; return mat;",
        "transformed.y = mix(transformed.y, aM.x, clamp((dd - 0.8 * aM.y) / (0.18 * aM.y), 0.0, 1.0)); }'); e91Detail(sh); };\n    mat.customProgramCacheKey = () => 'e91land'; return mat;")

def colours(st, rep):
    # (the buildings' colours as they are - e91roof.js: roofs from the photographs, walls and roofs from their data)
    rep("  const T = await bldTile(M.tx, M.ty); const F = M.F, u = F.u, m = F.m, W = F.W,", "  const RIp = e91RoofWait(M.tx, M.ty), T = await bldTile(M.tx, M.ty), RI = await RIp; const F = M.F, u = F.u, m = F.m, W = F.W,")
    rep("const wc = pal[Math.floor(h * pal.length) % pal.length], sh = 0.92 + 0.14 * hashU(nb, 3, 7),", "const wc = e91Wall(p, pp, kind, H, h, M) || pal[Math.floor(h * pal.length) % pal.length], sh = 0.92 + 0.14 * hashU(nb, 3, 7),")
    rep("rc = rp[Math.floor(hashU(nb, 11, 5) * rp.length) % rp.length], base = rf.nv;", "rc = e91Lin(e91RoofC(RI, rings[0], W, p, pp, nb) || rp[Math.floor(hashU(nb, 11, 5) * rp.length) % rp.length]), base = rf.nv;")
    rep("wcol = [wc[0] * sh | 0, wc[1] * sh | 0, wc[2] * sh | 0];", "wcol = e91Lin([wc[0] * sh, wc[1] * sh, wc[2] * sh]);")

def page(st, rep):
    # (the physics' surface: in a tunnel the road, whatever land lies over it)
    rep("    if (r > -1e9 && !(g <= lim && g > r + 0.15 && this.gz >= E89.ZN)) {", "    if (r > -1e9 && ((info & 3) === 2 || !(g <= lim && g > r + 0.15 && this.gz >= E89.ZN))) {")

def debug(st, rep):
    # (a square's road model as the network starts from it - for the workshop's tests: harness/e91model.js)
    rep("buildNode(msg.z, msg.x, msg.y, msg.n, msg.kB, msg.grade, msg.D || 0, msg.iz || 14) : msg.k === 'tile' ?",
        "buildNode(msg.z, msg.x, msg.y, msg.n, msg.kB, msg.grade, msg.D || 0, msg.iz || 14) : msg.k === 'model' ? n91Dump(msg.x, msg.y, msg.kB) : msg.k === 'bprops' ? n91BProps(msg.x, msg.y) : msg.k === 'roofs' ? n91Roofs(msg.x, msg.y, msg.kB) : msg.k === 'gradeAt' ? n91GradeAt(msg) : msg.k === 'rough' ? n91RoughDbg(msg.x, msg.y) : msg.k === 'tile' ?")
    rep("// ---- the jobs: built as asked, at most a few at once; a job dropped by the page is let go ----",
        """// (round 91: a square's road model, plain - its frame, roads, connectors and buildings' walls - for the tests)
async function n91Dump(tx, ty, kB) { const M = await roadModel(tx, ty, kB); try { await r90Prep(M); } catch (e) { }
  const roads = M.roads.map(R => ({ i: R.i, id: R.id, cls: R.cls, sub: R.sub, rank: R.rank, ow: R.ow, hw: R.hw, wm: R.wm, surf: R.surf, name: R.name, link: R.link, np: R.np, x: [...R.x], z: [...R.z], s: [...R.s], kd: [...R.kd], lv: [...R.lv], h: [...R.h], ends: R.ends, urb: !!(R.p90 && R.p90.urb) }));
  const cons = []; for (const [cid, C] of M.cons) if (C.n >= 1) cons.push([cid, { x: C.x, z: C.z, n: C.n, hw: C.hw, at: C.at, grade: C.grade, struct: C.struct }]);
  let segs = []; if (M.bld) { const seen = new Set(); for (const L of M.bld.g.values()) for (const id of L) seen.add(id); for (const id of seen) segs.push(M.bld.S[id * 4], M.bld.S[id * 4 + 1], M.bld.S[id * 4 + 2], M.bld.S[id * 4 + 3]); }
  return { k: 'model', F: M.F, roads, cons, bld: segs, cc: M.cc, rg: M.rg }; }
// (and the land's grading at given points of a square: the network's surface, the nearest edge, the land's model)
async function n91GradeAt(q) { const M = await roadModel(q.x, q.y, q.kB); try { await r90Prep(M); } catch (e) { } const out = [];
  for (const [lx, lz] of q.pts) { const gy = M.net ? n91GradeY(M, lx, lz) : null, E = M.net ? n91Edge(M, lx, lz, 60 * M.F.m) : null; out.push({ lx, lz, raw: M.Raw(lx, lz), gy, E, y: M.net ? n91Y(M, lx, lz, 1e4) : null }); }
  return { k: 'gradeAt', dsm: M.dsm, dtm: M.L && M.L.dtm, town: M.town, net: !!M.net, ix: !!(M.net && M.net.ix), eg: !!(M.net && M.net.ix && M.net.ix.eg), out, F: M.F }; }
// (and the land model's roughness in a square: how far its raw heights stand above their opening and their smoothing)
async function n91RoughDbg(tx, ty) { const L = await smoothLand(tx, ty), N = L.N, kB = Math.cos(Math.atan(Math.sinh((L.MY0 - L.N / 2 * L.g) / 6378137))), gm = L.g * kB;
  const pc = (a, qs) => { const b = Float32Array.from(a).sort(); return qs.map(q => +b[Math.min(b.length - 1, Math.floor(q * b.length))].toFixed(2)); };
  const res = { dsm: L.dsm, gm: +gm.toFixed(2) };
  for (const Rm of [30, 60]) { const r = Math.max(1, Math.round(Rm / gm)), op = n91Open(L.raw, N, r), d = new Float32Array(N * N); for (let i = 0; i < N * N; i++) d[i] = L.raw[i] - op[i]; res['open' + Rm] = pc(d, [0.1, 0.5, 0.75, 0.9, 0.99]); }
  for (const sgm of [12, 40]) { const sp = Math.max(1, sgm / gm), hp = new Float32Array(N * N), sm = n91Gauss(L.raw, N, sp); for (let i = 0; i < N * N; i++) hp[i] = Math.abs(L.raw[i] - sm[i]); res['hp' + sgm] = pc(hp, [0.1, 0.5, 0.75, 0.9, 0.99]); }
  return { k: 'rough', res }; }
// (and how its buildings' roofs were coloured: from the photograph, their data or their kind)
async function n91Roofs(tx, ty, kB) { const M = await roadModel(tx, ty, kB); try { await r90Prep(M); } catch (e) { } for (const k in E91ST) E91ST[k] = k === 'sum' ? [0, 0, 0] : 0;
  const t0 = Date.now(), B = await buildingsOf(M, { win: true }, () => {}); return { k: 'roofs', n: B.n, ms: Date.now() - t0, st: JSON.parse(JSON.stringify(E91ST)), img: !!(await E91RIMG.get(tx + '/' + ty)) }; }
// (and what its buildings' data says of them: each property's count, and the colours and materials named)
async function n91BProps(tx, ty) { const T = await bldTile(tx, ty), cnt = {}, val = {}; let n = 0;
  for (const ly of ['building', 'building_part']) { const Ly = T && T[ly]; if (!Ly) continue; for (const Fe of Ly.feats) { const p = props(Ly, Fe); n++;
    for (const k in p) { cnt[k] = (cnt[k] || 0) + 1; if (/color|colour|material|shape/.test(k)) { const v = val[k] || (val[k] = {}); v[p[k]] = (v[p[k]] || 0) + 1; } } } }
  return { k: 'bprops', n, cnt, val }; }
// ---- the jobs: built as asked, at most a few at once; a job dropped by the page is let go ----""")

def patch(st, rep):
    heights(st, rep)
    network(st, rep)
    calls(st, rep)
    thin(st, rep)
    fade(st, rep)
    imagery(st, rep)
    campos(st, rep)
    ground(st, rep)
    colours(st, rep)
    page(st, rep)
    debug(st, rep)

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read()
    if f"const SR86_BUILD = '{old}';" not in s: raise SystemExit(f'{path}: not build {old}')
    st, rep = mk(s, path)
    patch(st, rep)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 91 ({kind}) {st["n"]} replacements, build {new}')

main()
