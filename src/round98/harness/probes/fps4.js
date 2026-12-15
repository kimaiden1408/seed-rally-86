// (round 98: levers for the software renderer, standing still: the drawing's scale; the land's detail grain off; the land
// beyond 3 km and the buildings beyond 600 m hidden; every material unlit and untextured)
if (window.__r0) renderer.render = window.__r0;
await new Promise(r => setTimeout(r, 20000));
const run = async ms => { const ts = []; let on = true; const loop = t => { ts.push(t); if (on) requestAnimationFrame(loop); }; requestAnimationFrame(loop); await new Promise(r => setTimeout(r, ms)); on = false; const n = ts.length - 1; return +((ts[n] - ts[0]) / n).toFixed(0); };
const M = EARTH.materials(), isLand = o => o.material && o.material.customProgramCacheKey && /e91land/.test(String(o.material.customProgramCacheKey()));
const out = { lv: Gfx.level, s07: await run(6000) };
renderer.setPixelRatio(0.5); resize(); out.s05 = await run(6000);
renderer.setPixelRatio(0.35); resize(); out.s035 = await run(6000);
renderer.setPixelRatio(0.5); resize();
const swaps = []; scene.traverse(o => { if (o.isMesh && isLand(o)) { const m = o.material; const n = new THREE.MeshLambertMaterial({ map: m.map, color: m.color, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }); swaps.push([o, m]); o.material = n; } });
out.s05_noDetail = await run(6000);
const c = G.car, far = []; scene.traverse(o => { if (!o.isMesh || !o.visible) return; o.updateMatrixWorld(); if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); const s = o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld), d = Math.hypot(s.center.x - c.x, s.center.z - c.z) - s.radius; if ((isLand(o) || swaps.some(q => q[0] === o)) ? d > 3000 : (o.material === M.bldW || o.material === M.roof) ? d > 600 : false) { far.push(o); o.visible = false; } });
out.s05_noDetail_near = await run(6000); out.hidden = far.length;
const mats = []; scene.traverse(o => { if (o.isMesh && o.visible && o.material && !Array.isArray(o.material)) { const m = o.material; mats.push([o, m]); o.material = new THREE.MeshBasicMaterial({ color: m.color || 0x888888, vertexColors: !!m.vertexColors }); } });
out.s05_basic = await run(6000);
for (const [o, m] of mats) o.material = m; for (const o of far) o.visible = true; for (const [o, m] of swaps) o.material = m;
return JSON.stringify(out);
