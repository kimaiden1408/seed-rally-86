// (round 91: the draw calls of a frame by what they draw - each mesh drawn in the frame, by its material's name and, for
// the land, its zoom; with the frustum)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
const sleep = ms => new Promise(r => setTimeout(r, ms)); let quiet = 0; for (let k = 0; k < 6000; k++) { EARTH.tick(1 / 30); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 90) break; } else quiet = 0; await sleep(10); }
const MN = new Map(); try { const M = EARTH.materials(); for (const k in M) { const v = M[k]; if (v && v.isMaterial) MN.set(v, k); else if (v && typeof v === 'object') for (const k2 in v) if (v[k2] && v[k2].isMaterial) MN.set(v[k2], k + '.' + k2); } } catch (e) { }
for (const I of EARTH.imgs.values()) if (I.mat) MN.set(I.mat, 'land'); if (EARTH.blank) MN.set(EARTH.blank, 'land');
const nodeOf = new Map(); for (const n of EARTH.nodes.values()) if (n.g) n.g.traverse(o => { if (o.isMesh) nodeOf.set(o, n.z); });
const by = new Map(), rd = renderer.renderBufferDirect.bind(renderer); let calls = 0;
renderer.renderBufferDirect = function (cam, sc, geo, mat, obj, grp) { calls++; const k = (MN.get(mat) || (mat.name || mat.type)) + (nodeOf.has(obj) ? ':z' + nodeOf.get(obj) : '') + (obj.isInstancedMesh ? '[i]' : ''); const e = by.get(k) || { calls: 0, tri: 0 }; e.calls++; const t = geo.index ? geo.index.count / 3 : geo.attributes.position.count / 3; e.tri += obj.isInstancedMesh ? t * obj.count : t; by.set(k, e); return rd(cam, sc, geo, mat, obj, grp); };
renderer.info.autoReset = true; R0R(scene, camera); renderer.renderBufferDirect = rd;
const L = [...by.entries()].sort((a, b) => b[1].calls - a[1].calls).map(([k, e]) => k + ' ' + e.calls + ' calls ' + Math.round(e.tri / 1000) + 'k');
return { calls, tri: renderer.info.render.triangles, shadowOn: renderer.shadowMap.enabled, by: L.slice(0, 40) };
