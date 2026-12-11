// (what the Earth draws round the car: triangles by kind of piece, visible ones, and the frame's totals)
const c = G.car; for (let k = 0; k < 300; k++) { EARTH.pump({ x: camera.position.x, y: camera.position.y, z: camera.position.z, cx: c.x, cz: c.z }, 1 / 30, true); if (k > 30 && !EARTH.jobs.size && !EARTH.done.length) break; await new Promise(r => setTimeout(r, 40)); }
const M = EARTH.mats, name = m => { for (const k in M) if (M[k] === m || (Array.isArray(M[k]) && M[k].includes(m))) return k; return m && m.map ? 'land' : 'other'; }, out = {};
EARTH.root.traverse(o => { if (!o.isMesh || !o.geometry) return; let v = true, p = o; while (p) { if (!p.visible) { v = false; break; } p = p.parent; } if (!v) return; const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1), k = o.isInstancedMesh ? 'trees' : name(o.material); out[k] = (out[k] || 0) + n; });
for (const k in out) out[k] = Math.round(out[k] / 1000) + 'k';
renderer.render(scene, camera); const i0 = { tris: renderer.info.render.triangles, calls: renderer.info.render.calls };
const t0 = performance.now(); for (let k = 0; k < 5; k++) renderer.render(scene, camera); renderer.getContext().finish(); const ms = (performance.now() - t0) / 5;
return { byKind: out, frame: i0, renderMs: +ms.toFixed(1), nodes: [...EARTH.nodes.values()].filter(n => n.g && n.g.visible).length };
