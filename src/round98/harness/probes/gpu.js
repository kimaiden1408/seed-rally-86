// (round 98: the drawing's own cost, the game's frame still: the whole render() and its parts, each finished (gl.finish)
// - the main scene alone, the car's scene, the counts of draws and triangles in one render())
if (window.__r0) renderer.render = window.__r0;
await new Promise(r => setTimeout(r, 20000));
const gl = renderer.getContext(), time = (f, n = 6) => { const a = []; for (let i = 0; i < n; i++) { const t = performance.now(); f(); gl.finish(); a.push(performance.now() - t); } a.sort((x, y) => x - y); return +a[a.length >> 1].toFixed(1); };
const calls = []; const R = renderer.render.bind(renderer); renderer.render = (s, c) => { calls.push([s === scene ? 'scene' : s === carScene ? 'carScene' : (s && s.name) || 'other', c && c.type, c === camera ? 'camera' : 'cam2']); return R(s, c); };
renderer.info.autoReset = false; renderer.info.reset(); calls.length = 0; render(); gl.finish(); const info = { calls: renderer.info.render.calls, tri: renderer.info.render.triangles, renders: calls.slice() }; renderer.info.autoReset = true; renderer.render = R;
const out = { lv: Gfx.level, px: [renderer.domElement.width, renderer.domElement.height], full: time(() => render()), scene: time(() => R(scene, camera)), clear: time(() => { renderer.clear(); }), info };
// (the land's detail off, then the land hidden; the buildings hidden; the trees hidden: what each costs)
const tog = (pred, f) => { const L = []; scene.traverse(o => { if (o.isMesh && pred(o)) { L.push([o, o.visible]); o.visible = false; } }); const v = f(); for (const [o, vv] of L) o.visible = vv; return v; };
const M = EARTH.materials();
out.noLand = tog(o => o.material && o.material.customProgramCacheKey && /e91land/.test(String(o.material.customProgramCacheKey())), () => time(() => R(scene, camera)));
out.noBld = tog(o => o.material === M.bldW || o.material === M.roof, () => time(() => R(scene, camera)));
out.noRoads = tog(o => o.material === M.road || o.material === M.jun || o.material === M.paint || o.material === M.paintY, () => time(() => R(scene, camera)));
out.noStruct = tog(o => o.material === M.struct || o.material === M.props || o.material === M.pole || o.material === M.sig, () => time(() => R(scene, camera)));
out.onlyLand = tog(o => !(o.material && o.material.customProgramCacheKey && /e91land/.test(String(o.material.customProgramCacheKey()))), () => time(() => R(scene, camera)));
return JSON.stringify(out);
