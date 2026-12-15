// ==== ROUND 97: the Earth made more as it is (the page's own parts) ====
// (the Earth's trees in five kinds - 0 a broadleaf, 1 a spruce or fir, 2 a pine, 3 a column (cypress, poplar), 4 a palm -
// each a crown and a trunk in one geometry: the crown tinted tree by tree, the trunk its own colour. Before there were
// two kinds, and the trunk took the crown's green)
function n97TreeGeos() {
  const part = (g, col, tint) => { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); return { p: q.attributes.position.array, nr: q.attributes.normal.array, n: q.attributes.position.count, col, tint }; };
  const join = parts => { let N = 0; for (const P of parts) N += P.n; const pos = new Float32Array(N * 3), nrm = new Float32Array(N * 3), col = new Float32Array(N * 3), tin = new Float32Array(N); let o = 0;
    for (const P of parts) { pos.set(P.p, o * 3); nrm.set(P.nr, o * 3); for (let i = 0; i < P.n; i++) { col[(o + i) * 3] = P.col[0]; col[(o + i) * 3 + 1] = P.col[1]; col[(o + i) * 3 + 2] = P.col[2]; tin[o + i] = P.tint; } o += P.n; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('tint', new THREE.BufferAttribute(tin, 1)); return g; };
  const W = [1, 1, 1], BARK = [0.36, 0.28, 0.21], PALE = [0.52, 0.47, 0.4], PINEB = [0.52, 0.35, 0.25];
  const cyl = (r0, r1, h, y, s) => { const c = new THREE.CylinderGeometry(r0, r1, h, s || 5, 1, true); c.translate(0, y, 0); return c; };
  const ico = (sx, sy, sz, x, y, z) => { const b = new THREE.IcosahedronGeometry(1, 0); b.scale(sx, sy, sz); b.translate(x, y, z); return b; };
  const g0 = join([part(ico(2.7, 2.5, 2.7, 0, 5.6, 0), W, 1), part(cyl(0.17, 0.25, 4.4, 1.6), BARK, 0)]);
  const c1 = new THREE.ConeGeometry(2.3, 8.5, 6, 1, true); c1.translate(0, 6.3, 0); const g1 = join([part(c1, W, 1), part(cyl(0.17, 0.25, 4.4, 1.6), BARK, 0)]);
  const g2 = join([part(ico(2.5, 1.35, 2.5, 0, 8.2, 0), W, 1), part(ico(1.5, 0.9, 1.5, 1.4, 7.3, 0.5), W, 1), part(cyl(0.15, 0.24, 7.6, 3.2), PINEB, 0)]);
  const g3 = join([part(ico(1.05, 4.7, 1.05, 0, 5.3, 0), W, 1), part(cyl(0.12, 0.17, 1.6, 0.2), BARK, 0)]);
  const fr = new THREE.ConeGeometry(3.1, 1.3, 7, 1, false); fr.translate(0, 8.6, 0); const g4 = join([part(fr, W, 1), part(ico(0.55, 0.6, 0.55, 0, 9.3, 0), W, 1), part(cyl(0.14, 0.21, 8.9, 3.85, 6), PALE, 0)]);
  return [g0, g1, g2, g3, g4];
}
// (their material: the geometry's own colours, the crown's by each tree's tint, the trunk's not)
function n97LeafMat() { const m = new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true }), prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { if (prev) prev(sh, r);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float tint;').replace('#include <color_vertex>', '#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n  vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n  vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n  vColor.xyz *= mix( vec3( 1.0 ), instanceColor.xyz, tint );\n#endif'); };
  const f = e91Fade(m, 200, 650), k0 = f.customProgramCacheKey; f.customProgramCacheKey = () => k0() + ':n97'; return f; }
// (a tree's crown colour by its kind, varied by h)
function n97TreeCol(col, k, h) {
  if (k === 1) return col.setHSL(0.36 - 0.03 * h, 0.3, 0.17 + 0.05 * h); if (k === 2) return col.setHSL(0.27 + 0.04 * h, 0.3, 0.22 + 0.05 * h);
  if (k === 3) return col.setHSL(0.31, 0.3, 0.14 + 0.04 * h); if (k === 4) return col.setHSL(0.2 + 0.05 * h, 0.42, 0.3 + 0.08 * h);
  return col.setHSL(0.22 + 0.07 * h, 0.4, 0.24 + 0.08 * h); }
