// (round 98: the floor - the scene's meshes hidden: what's left drawn, and its cost: the car, the sky, the rest)
if (window.__r0) renderer.render = window.__r0;
await new Promise(r => setTimeout(r, 15000));
const run = async ms => { const ts = []; let on = true; const loop = t => { ts.push(t); if (on) requestAnimationFrame(loop); }; requestAnimationFrame(loop); await new Promise(r => setTimeout(r, ms)); on = false; const n = ts.length - 1; return +((ts[n] - ts[0]) / n).toFixed(0); };
const left = []; const tri = o => (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
const E = new Set(); EARTH.root.traverse(o => E.add(o));
const hid = []; scene.traverse(o => { if (o.isMesh && o.visible) { if (E.has(o)) { hid.push(o); o.visible = false; } else left.push([o.name || (o.parent && o.parent.name) || o.type, Math.round(tri(o)), o.material && o.material.type]); } });
const carL = []; carScene.traverse(o => { if (o.isMesh && o.visible) carL.push([o.name || (o.parent && o.parent.name) || '', Math.round(tri(o))]); });
const out = { earthHidden: await run(5000), left: left.sort((a, b) => b[1] - a[1]).slice(0, 12), leftN: left.length, carN: carL.length, carTri: carL.reduce((s, q) => s + q[1], 0), car: carL.sort((a, b) => b[1] - a[1]).slice(0, 8) };
const L2 = []; scene.traverse(o => { if (o.isMesh && o.visible) { L2.push(o); o.visible = false; } }); out.sceneEmpty = await run(5000);
const C2 = []; carScene.traverse(o => { if (o.isMesh && o.visible) { C2.push(o); o.visible = false; } }); out.allEmpty = await run(5000);
for (const o of C2) o.visible = true; for (const o of L2) o.visible = true; for (const o of hid) o.visible = true;
return JSON.stringify(out);
