// (round 97: what a view draws - its triangles and draw calls by kind (the Earth's materials; land; trees; other) for
// the meshes in the camera's frustum, at the car's eye and from 45 m up)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
EARTH.noRebase = true; const c = G.car, x0 = c.x, z0 = c.z;
const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < 120000) { EARTH.pump({ x: x0, y: EARTH.top(x0, z0) + 2, z: z0, cx: x0, cz: z0 }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 15)); if (!EARTH.jobs.size && !EARTH.done.length && !(EARTH.e103Q || []).length) { if (++quiet > 60) break; } else quiet = 0; }
const M = EARTH.materials(), names = new Map(); for (const k of Object.keys(M)) { const v = M[k]; if (Array.isArray(v)) v.forEach((q, i) => names.set(q, k + i)); else if (v && v.isMaterial) names.set(v, k); }
const TG = new Set(EARTH.treeGeo || []);
const views = [['eye', [x0, EARTH.top(x0, z0) + 1.3, z0], [x0 + Math.sin(c.psi) * 50, EARTH.top(x0, z0) + 1, z0 + Math.cos(c.psi) * 50]], ['up45', [x0 - Math.sin(c.psi) * 30, EARTH.top(x0, z0) + 45, z0 - Math.cos(c.psi) * 30], [x0 + Math.sin(c.psi) * 60, EARTH.top(x0, z0), z0 + Math.cos(c.psi) * 60]]];
const out = {};
for (const [vn, eye, at] of views) { camera.position.set(...eye); camera.lookAt(...at); camera.updateMatrixWorld(true); for (let q = 0; q < 3; q++) EARTH.tick(1 / 30); camera.position.set(...eye); camera.lookAt(...at); camera.updateMatrixWorld(true); camera.updateProjectionMatrix();
  if (typeof cullChunks === "function") cullChunks(); scene.updateMatrixWorld(true); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)), g = {};
  scene.traverseVisible(o => { if (!o.isMesh || !o.geometry) return; const geo = o.geometry; if (o.frustumCulled !== false) { if (!geo.boundingSphere) geo.computeBoundingSphere(); const s = geo.boundingSphere.clone().applyMatrix4(o.matrixWorld); if (!fr.intersectsSphere(s)) return; }
    const n = o.isInstancedMesh ? o.count : 1, tri = (geo.index ? geo.index.count : (geo.attributes.position ? geo.attributes.position.count : 0)) / 3 * n, mat = Array.isArray(o.material) ? o.material[0] : o.material;
    const k = TG.has(geo) ? 'trees' : mat && mat.customProgramCacheKey && /sr86-plant/.test(String(mat.customProgramCacheKey())) ? 'plants' : mat && mat.userData && mat.userData.far ? 'farTrees' : names.get(mat) || (mat && mat.customProgramCacheKey && /e91land/.test(String(mat.customProgramCacheKey())) ? 'land' : (mat && mat.type || '?') + ':' + (o.name || o.parent && o.parent.name || ''));
    const e = g[k] || (g[k] = [0, 0]); e[0] += tri; e[1]++; });
  renderer.info.autoReset = true; R0R(scene, camera); const inf = renderer.info.render, tri0 = inf.triangles, calls0 = inf.calls; const ms = []; for (let q = 0; q < 7; q++) { const t1 = performance.now(); R0R(scene, camera); renderer.getContext().finish(); ms.push(performance.now() - t1); } ms.sort((a, b) => a - b);
  out[vn] = { total: [Math.round(tri0), calls0], ms: +ms[3].toFixed(1), px: [renderer.domElement.width, renderer.domElement.height], lv: Gfx.level, by: Object.entries(g).sort((a, b) => b[1][0] - a[1][0]).slice(0, 16).map(([k, v]) => [k, Math.round(v[0]), v[1]]) }; }
return JSON.stringify(out);
