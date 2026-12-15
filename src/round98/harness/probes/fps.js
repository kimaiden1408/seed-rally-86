// (round 98: the game's own frame rate on the Earth - the real loop drawing, the car driven straight on (the up key)
// for window._secs (20) after 8 s settling: frames, their intervals, the drawing's size, the level)
if (window.__r0) renderer.render = window.__r0;
const press = (t, k) => { for (const tg of [window, document]) tg.dispatchEvent(new KeyboardEvent(t, { key: k, code: k, keyCode: 38, bubbles: true })); };
await new Promise(r => setTimeout(r, 8000));
const c = G.car, x0 = c.x, z0 = c.z; press('keydown', 'ArrowUp');
const ts = []; let on = true; const loop = t => { ts.push(t); if (on) requestAnimationFrame(loop); }; requestAnimationFrame(loop);
const secs = window._secs || 20; await new Promise(r => setTimeout(r, secs * 1000)); on = false; press('keyup', 'ArrowUp');
const d = []; for (let i = 1; i < ts.length; i++) d.push(ts[i] - ts[i - 1]); d.sort((a, b) => a - b); const q = f => +(d[Math.min(d.length - 1, Math.floor(d.length * f))] || 0).toFixed(1);
renderer.info.autoReset = true;
return JSON.stringify({ lv: Gfx.level, px: [renderer.domElement.width, renderer.domElement.height], scale: Gfx.scale, frames: ts.length, fps: +((ts.length - 1) / ((ts[ts.length - 1] - ts[0]) / 1000)).toFixed(1), p50: q(0.5), p90: q(0.9), p99: q(0.99), max: q(1), moved: +Math.hypot(c.x - x0, c.z - z0).toFixed(0), tri: renderer.info.render.triangles, calls: renderer.info.render.calls, tiles: EARTH.tiles.size, nodes: EARTH.nodes.size });
