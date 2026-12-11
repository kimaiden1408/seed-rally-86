// (round 88: one land square's building timed piece by piece - its buildings' tests, their roofs' shapes, the meshes' making)
const idx = await w86LandIndex(), TS = idx.ts, res = {};
for (const k of (window._sqs || ['3,-2', '2,-2', '0,-3'])) { const B = w86Bundle(W86S.has.get(k)); await B.p; const q = B.data && B.data.get(k); if (!q) { res[k] = 'none'; continue; }
  const u0 = W86.until; W86.until = Infinity; let t0 = performance.now(); const it = w86LandJob(W86, q, TS); let r; while (!(r = it.next()).done); const tAll = performance.now() - t0; W86.until = u0; const t = r.value;
  const F = W86.fr, x0 = q.a * TS, z0 = q.b * TS, toC = (X, Z) => [X * F.K + F.OX, Z * F.K + F.OZ], ring = (A, o) => { const P = []; let x = 0, z = 0; for (let j = o; j + 1 < A.length; j += 2) { x += A[j]; z += A[j + 1]; P.push(toC(x0 + x / 10, z0 + z / 10)); } return P; };
  let tPt = 0, tNear = 0, tTri = 0, nv = 0, nb = 0, maxv = 0;
  for (const b of q.bld || []) { const P = ring(b, 2); nb++; nv += P.length; maxv = Math.max(maxv, P.length); let cx = 0, cz = 0; for (const p of P) { cx += p[0]; cz += p[1]; } cx /= P.length; cz /= P.length;
    let s = performance.now(); rw84Pt(T, cx, cz); tPt += performance.now() - s; s = performance.now(); W86.near(cx, cz, 0.5); tNear += performance.now() - s; s = performance.now(); THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []); tTri += performance.now() - s; }
  let tWa = 0, nwv = 0; for (const w of q.wa || []) { const P = ring(w, 0); nwv += P.length; const s = performance.now(); if (P.length >= 3) THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []); tWa += performance.now() - s; }
  let tGr = 0; { const s = performance.now(); for (let j = 0; j < 51; j++) for (let i = 0; i < 51; i++) { const [x, z] = toC(x0 + i * 16, z0 + j * 16); rw84Pt(T, x, z); } tGr = performance.now() - s; }
  let tIn = 0; { const s = performance.now(); const hl = []; for (let j = 0; j < 51; j++) for (let i = 0; i < 51; i++) { const [x, z] = toC(x0 + i * 16, z0 + j * 16); W86.inRoad(x, z, 9, hl); } tIn = performance.now() - s; }
  // (the buildings' mesh made again from plain arrays as the baker holds them)
  const g = t.bld.geometry, pa = Array.from(g.attributes.position.array), ca = Array.from(g.attributes.color.array), ua = Array.from(g.attributes.uv.array), xa = Array.from(g.attributes.aWn.array), ia = Array.from(g.index.array);
  let s = performance.now(); const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pa, 3)); g2.setAttribute('color', new THREE.Float32BufferAttribute(ca, 3)); g2.setAttribute('uv', new THREE.Float32BufferAttribute(ua, 2)); g2.setAttribute('aWn', new THREE.Float32BufferAttribute(xa, 3)); const tAttr = performance.now() - s;
  s = performance.now(); g2.setIndex(ia); const tIdx = performance.now() - s; s = performance.now(); g2.computeVertexNormals(); const tNrm = performance.now() - s; s = performance.now(); g2.computeBoundingSphere(); const tBs = performance.now() - s;
  res[k] = { all: +tAll.toFixed(1), blds: nb, verts: nv, maxv, rw84Pt: +tPt.toFixed(1), near: +tNear.toFixed(1), roofTri: +tTri.toFixed(1), water: q.wa ? q.wa.length : 0, waterV: nwv, waterTri: +tWa.toFixed(1), groundPt: +tGr.toFixed(1), groundInRoad: +tIn.toFixed(1),
    bldMesh: { verts: pa.length / 3, tris: ia.length / 3, attr: +tAttr.toFixed(1), index: +tIdx.toFixed(1), normals: +tNrm.toFixed(1), sphere: +tBs.toFixed(1) }, streets: (q.rd || []).length };
  W86.dropTile(t); }
return res;
