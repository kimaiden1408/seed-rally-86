// (a picture's setting: the car put on the course at point window._ci, or on the network's road window._way at its point
// window._wk (its road's middle, facing its way), the chase camera behind it - or a camera window._cam = [x, y, z, lx, ly,
// lz] relative to the car (x across to its left, z ahead) - the network and the land drawn round it; the picture itself is
// taken by the harness (env SHOT))
const c = G.car, P = T.pts; G.state = 'run'; G.cd = 0; let x, z, h, y;
if (window._way) { const R = W86.ways.find(r => r.id === window._way), k = Math.min(window._wk || 0, R.n - 2); h = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]); const mid = (R.el[k] - R.er[k]) / 2 + (window._lat || 0); x = R.x[k] + Math.cos(h) * mid; z = R.z[k] - Math.sin(h) * mid; y = R.y[k]; }
else { const p = P[window._ci || 0]; h = p.h; const lat = window._lat || 0; x = p.x + Math.cos(h) * lat; z = p.z - Math.sin(h) * lat; }
Object.assign(c, { x, z, psi: h, u: 0, v: 0, r: 0 }); if (y != null) c._yHint = y + 0.5; settleCar(c, G.phys, T); G.camYaw = c.psi; snapCamera();
for (let k = 0; k < 80; k++) { W86.tick(0.05); if (typeof Props !== 'undefined' && Props.tick) try { Props.tick(0.05); } catch (e) {} }
// (round 88: on until every square near - the roads' and the land's - is built)
for (let k = 0; k < 3000 && (W86.q.length || W86.job || W86S.q.length || W86S.job || !W86S.idx || !W86S.sq.size); k++) { W86.tick(0.05); if (k % 10 === 0) await new Promise(r => setTimeout(r, 15)); }
window.__landSq = W86S.sq.size;
if (window._camF) { window.__co = window._camF(c, h); } else if (window._cam) { const q = window._cam, fx = Math.sin(h), fz = Math.cos(h), lx = Math.cos(h), lz = -Math.sin(h); window.__co = { p: [c.x + lx * q[0] + fx * q[2], (c.yb || 0) + q[1], c.z + lz * q[0] + fz * q[2]], l: [c.x + lx * q[3] + fx * q[5], (c.yb || 0) + q[4], c.z + lz * q[3] + fz * q[5]] }; }
// (round 88: the frame's cost from here - four headings round the car, each rendered 12 times, the GPU waited for;
// triangles and draws as the renderer counts them; the network's and the land's squares and their triangles)
const gl = renderer.getContext(), out = []; let totT = 0, totC = 0, totMs = 0;
for (let q = 0; q < 4; q++) { const a = c.psi + q * Math.PI / 2, fx = Math.sin(a), fz = Math.cos(a), cy = (c.yb || 0) + 2.2; camera.position.set(c.x - fx * 6, cy, c.z - fz * 6); camera.lookAt(c.x + fx * 30, cy - 1.5, c.z + fz * 30); camera.updateMatrixWorld();
  window.__co = { p: [camera.position.x, camera.position.y, camera.position.z], l: [c.x + fx * 30, cy - 1.5, c.z + fz * 30] };
  renderer.render(scene, camera); gl.finish(); const t0 = performance.now(); for (let k = 0; k < 12; k++) renderer.render(scene, camera); gl.finish(); const ms = (performance.now() - t0) / 12;
  out.push([Math.round(renderer.info.render.triangles / 1000) + 'k', renderer.info.render.calls, +ms.toFixed(1)]); totT += renderer.info.render.triangles; totC += renderer.info.render.calls; totMs += ms; }
let nt = 0, ntri = 0, nl = 0, nltri = 0; for (const t of W86.tiles.values()) { if (!t.g) continue; nt++; t.g.traverse(o => { if (o.geometry && o.geometry.index) ntri += o.geometry.index.count / 3; }); }
for (const t of W86S.sq.values()) { if (!t || !t.g) continue; nl++; t.g.traverse(o => { if (o.geometry && o.geometry.index) nltri += o.geometry.index.count / 3; }); }
return { car: [Math.round(c.x), Math.round(c.z)], sq: W86S.sq.size, views: out, avg: { tris: Math.round(totT / 4000) + 'k', calls: Math.round(totC / 4), ms: +(totMs / 4).toFixed(1) }, tiles: nt, tileTris: Math.round(ntri / 1000) + 'k', land: nl, landTris: Math.round(nltri / 1000) + 'k', geos: renderer.info.memory.geometries, texs: renderer.info.memory.textures };
