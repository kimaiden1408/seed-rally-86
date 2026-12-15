// (round 98: the software renderer's costs alone - the scene's own meshes hidden; synthetic grids in front of the camera:
// N meshes of T triangles each, Lambert, small on the screen (so pixels count little))
if (window.__r0) renderer.render = window.__r0;
await new Promise(r => setTimeout(r, 15000));
const run = async ms => { const ts = []; let on = true; const loop = t => { ts.push(t); if (on) requestAnimationFrame(loop); }; requestAnimationFrame(loop); await new Promise(r => setTimeout(r, ms)); on = false; const n = ts.length - 1; return +((ts[n] - ts[0]) / n).toFixed(0); };
const hid = []; scene.traverse(o => { if (o.isMesh && o.visible) { hid.push(o); o.visible = false; } });
const out = { base: await run(5000) }; const c = G.car, g0 = new THREE.Group(); scene.add(g0);
const mat = new THREE.MeshLambertMaterial({ color: 0x889977 });
for (const [N, segs] of [[1, 500], [200, 35], [200, 4], [50, 70]]) { // (segs x segs grid: 2*segs^2 triangles each)
  while (g0.children.length) { const o = g0.children.pop(); o.geometry.dispose(); }
  for (let i = 0; i < N; i++) { const geo = new THREE.PlaneGeometry(6, 6, segs, segs); geo.rotateX(-Math.PI / 2); const me = new THREE.Mesh(geo, mat); me.position.set(c.x + Math.sin(c.psi) * (20 + (i % 20) * 8), EARTH.top(c.x, c.z) + 0.5 + Math.floor(i / 20) * 0.3, c.z + Math.cos(c.psi) * (20 + (i % 20) * 8)); g0.add(me); }
  out['n' + N + '_tri' + (2 * segs * segs)] = await run(5000); }
while (g0.children.length) { const o = g0.children.pop(); o.geometry.dispose(); } scene.remove(g0); for (const o of hid) o.visible = true;
return JSON.stringify(out);
