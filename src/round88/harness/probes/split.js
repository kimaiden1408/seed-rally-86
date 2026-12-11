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
// (round 88: the frame's cost with parts of the scene hidden in turn - the land's squares, the network's tiles, the course's
// own scenery, the shadows - each the average of 12 renders over four headings)
const gl = renderer.getContext();
const views = []; for (let q = 0; q < 4; q++) { const a = c.psi + q * Math.PI / 2, fx = Math.sin(a), fz = Math.cos(a), cy = (c.yb || 0) + 2.2; views.push([c.x - fx * 6, cy, c.z - fz * 6, c.x + fx * 30, cy - 1.5, c.z + fz * 30]); }
const time = () => { let ms = 0, tr = 0, ca = 0; for (const v of views) { camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld(); renderer.render(scene, camera); gl.finish(); const t0 = performance.now(); for (let k = 0; k < 10; k++) renderer.render(scene, camera); gl.finish(); ms += (performance.now() - t0) / 10; tr += renderer.info.render.triangles; ca += renderer.info.render.calls; } return [+(ms / 4).toFixed(2), Math.round(tr / 4000) + 'k', Math.round(ca / 4)]; };
const land = [...W86S.sq.values()].filter(t => t && t.g).map(t => t.g), tiles = [...W86.tiles.values()].filter(t => t.g).map(t => t.g);
const setV = (A, v) => { for (const g of A) g.visible = v; };
const R = {}; R.all = time();
setV(land, false); R.noLand = time(); setV(land, true);
setV(tiles, false); R.noTiles = time(); setV(tiles, true);
// (the land's parts by kind: its buildings, its ground, the rest)
const kids = k => land.flatMap(g => g.children.filter(o => k(o)));
const bl = kids(o => o.userData.rw === 'w86land' && o.material && o.material === W86.materials().bld || (o.isMesh && o.geometry.attributes.aWn)); setV(bl, false); R.noLandBld = time(); setV(bl, true);
const gr = kids(o => o.isMesh && o.geometry.attributes.aGK); setV(gr, false); R.noLandGround = time(); setV(gr, true);
// (everything else of the scene's: the course's own)
const others = scene.children.filter(o => o !== W86.root && o.visible && !o.isLight && !o.isCamera); setV(others, false); R.noCourse = time(); setV(others, true);
const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; scene.traverse(o => { if (o.material) { const M = Array.isArray(o.material) ? o.material : [o.material]; for (const m of M) m.needsUpdate = true; } }); R.noShadow = time(); renderer.shadowMap.enabled = sm; scene.traverse(o => { if (o.material) { const M = Array.isArray(o.material) ? o.material : [o.material]; for (const m of M) m.needsUpdate = true; } }); time();
R.n = { land: land.length, tiles: tiles.length, bld: bl.length, ground: gr.length, others: others.length, px: renderer.domElement.width + 'x' + renderer.domElement.height };
return R;
