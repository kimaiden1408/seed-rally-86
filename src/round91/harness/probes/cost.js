// (round 91: what the Earth's scene is made of - triangles and meshes by material, the land's nodes, within view and all)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
const sleep = ms => new Promise(r => setTimeout(r, ms)); let quiet = 0; for (let k = 0; k < 6000; k++) { EARTH.tick(1 / 30); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 90) break; } else quiet = 0; await sleep(10); }
const MN = new Map(); try { const M = EARTH.materials(); for (const k in M) { const v = M[k]; if (v && v.isMaterial) MN.set(v, k); else if (v && typeof v === 'object') for (const k2 in v) if (v[k2] && v[k2].isMaterial) MN.set(v[k2], k + '.' + k2); } } catch (e) { } for (const I of EARTH.imgs.values()) if (I.mat) MN.set(I.mat, 'land');
const by = new Map(), add = (k, tri, vis) => { let e = by.get(k); if (!e) by.set(k, e = { meshes: 0, tri: 0, visTri: 0, inst: 0 }); e.meshes++; e.tri += tri; if (vis) e.visTri += tri; };
camera.updateMatrixWorld(true); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
scene.updateMatrixWorld(true);
scene.traverse(o => { if (!o.isMesh && !o.isInstancedMesh && !o.isLine && !o.isPoints) return; const g = o.geometry; if (!g) return; let tri = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0); if (o.isInstancedMesh) tri *= o.count; let vis = o.visible; for (let p = o.parent; p && vis; p = p.parent) vis = p.visible; if (vis && g.boundingSphere) { const s = g.boundingSphere.clone().applyMatrix4(o.matrixWorld); vis = fr.intersectsSphere(s); }
  const m = Array.isArray(o.material) ? o.material[0] : o.material; let name = MN.get(m) || ((m && (m.name || m.type)) || '?') + (o.userData.trees ? ':trees' : '') + (o.parent && o.parent.userData && o.parent.userData.e89n ? ':node' : ''); let p = o; while (p && !p.userData.e89 && p.parent) p = p.parent; const k = (o.userData.kind || '') + ':' + name; add(name + (o.isInstancedMesh ? '[inst]' : ''), tri, vis); });
const L = [...by.entries()].sort((a, b) => b[1].visTri - a[1].visTri).map(([k, e]) => [k, e.meshes, Math.round(e.tri / 1000) + 'k', Math.round(e.visTri / 1000) + 'k']);
renderer.info.autoReset = true; R0R(scene, camera); const inf = renderer.info.render;
let nodes = 0, nb = 0; for (const n of EARTH.nodes.values()) { nodes++; if (n.g && n.g.visible) nb++; }
return { drawn: { tri: inf.triangles, calls: inf.calls }, nodes, nodesShown: nb, tiles: EARTH.tiles.size, by: L.slice(0, 30) };
