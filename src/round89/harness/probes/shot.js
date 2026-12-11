// (a picture: the Earth built round the car - every piece wanted near built - then the camera window._cam (relative to the
// car: [x across to its left, y up, z ahead, then the point looked at the same way]) or the chase camera)
const c = G.car; const h = c.psi; G.state = 'run'; G.cd = 0;
for (let k = 0; k < 400; k++) { EARTH.pump({ x: camera.position.x, y: camera.position.y, z: camera.position.z, cx: c.x, cz: c.z }, 1 / 30, true); if (k > 30 && !EARTH.jobs.size && !EARTH.done.length) break; await new Promise(r => setTimeout(r, 40)); }
if (window._cam) { const q = window._cam, fx = Math.sin(h), fz = Math.cos(h), lx = Math.cos(h), lz = -Math.sin(h); window.__co = { p: [c.x + lx * q[0] + fx * q[2], (c.yb || 0) + q[1], c.z + lz * q[0] + fz * q[2]], l: [c.x + lx * q[3] + fx * q[5], (c.yb || 0) + q[4], c.z + lz * q[3] + fz * q[5]] }; }
for (let k = 0; k < 200; k++) { EARTH.pump({ x: window.__co ? window.__co.p[0] : camera.position.x, y: window.__co ? window.__co.p[1] : camera.position.y, z: window.__co ? window.__co.p[2] : camera.position.z, cx: c.x, cz: c.z }, 1 / 30, true); if (k > 20 && !EARTH.jobs.size && !EARTH.done.length) break; await new Promise(r => setTimeout(r, 40)); }
await new Promise(r => setTimeout(r, 1500));
return { nodes: EARTH.nodes.size, vis: [...EARTH.nodes.values()].filter(n => n.g && n.g.visible).length, tiles: EARTH.tiles.size, tris: renderer.info.render.triangles, calls: renderer.info.render.calls, fog: [Math.round(scene.fog.near), Math.round(scene.fog.far)], far: Math.round(camera.far) };
