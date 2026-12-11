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
for (let k = 0; k < 3000 && (W86.q.length || W86.job || W86S.q.length || W86S.job || !W86S.idx); k++) { W86.tick(0.05); if (k % 10 === 0) await new Promise(r => setTimeout(r, 15)); }
window.__landSq = W86S.sq.size;
if (window._camF) { window.__co = window._camF(c, h); } else if (window._cam) { const q = window._cam, fx = Math.sin(h), fz = Math.cos(h), lx = Math.cos(h), lz = -Math.sin(h); window.__co = { p: [c.x + lx * q[0] + fx * q[2], (c.yb || 0) + q[1], c.z + lz * q[0] + fz * q[2]], l: [c.x + lx * q[3] + fx * q[5], (c.yb || 0) + q[4], c.z + lz * q[3] + fz * q[5]] }; }
await new Promise(r => setTimeout(r, 2500));
await new Promise(r => setTimeout(r, 3000)); let np = 0, ng = 0; for (const t of W86S.sq.values()) { if (t.photo) np++; if (t.g) ng++; } const tl = new THREE.TextureLoader(); const res = await new Promise(r => tl.load('real/w88/p_-11_5.jpg', t => r('ok ' + t.image.width), undefined, e => r('err ' + String(e && e.type || e)))); return { ok: W88P.ok, np, ng, res, keys: [...W86S.sq.keys()].slice(0, 5), land: window.__landSq, car: [Math.round(c.x), Math.round(c.z), +(c.yb || 0).toFixed(2)], tiles: W86.tiles.size, q: W86.q.length, tris: renderer.info ? renderer.info.render.triangles : null, calls: renderer.info ? renderer.info.render.calls : null };
