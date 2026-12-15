// (round 98: what each kind costs the software renderer, standing still: the frame rate with each kind hidden in turn)
if (window.__r0) renderer.render = window.__r0;
await new Promise(r => setTimeout(r, 20000));
const run = async ms => { const ts = []; let on = true; const loop = t => { ts.push(t); if (on) requestAnimationFrame(loop); }; requestAnimationFrame(loop); await new Promise(r => setTimeout(r, ms)); on = false; const n = ts.length - 1; return +((ts[n] - ts[0]) / n).toFixed(0); };
const M = EARTH.materials(), isLand = o => o.material && o.material.customProgramCacheKey && /e91land/.test(String(o.material.customProgramCacheKey()));
const kinds = { land: isLand, bld: o => o.material === M.bldW || o.material === M.roof, roads: o => o.material === M.road || o.material === M.jun, paint: o => o.material === M.paint || o.material === M.paintY, struct: o => o.material === M.struct, props: o => o.material === M.props || o.material === M.pole || o.material === M.sig, water: o => o.material === M.water, tun: o => o.material === M.tun };
const hide = pred => { const L = []; scene.traverse(o => { if (o.isMesh && o.visible && pred(o)) { L.push(o); o.visible = false; } }); return () => { for (const o of L) o.visible = true; }; };
const out = { lv: Gfx.level, msAll: await run(6000) };
for (const [k, p] of Object.entries(kinds)) { const un = hide(p); out['no_' + k] = await run(6000); un(); }
{ const un = hide(o => !isLand(o) && o.isMesh); out.onlyLand = await run(6000); un(); }
{ const un = hide(o => o.isMesh); out.nothingInScene = await run(6000); un(); }
return JSON.stringify(out);
