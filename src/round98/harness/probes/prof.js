// (round 98: where a frame's time goes on the Earth - the real loop drawing, the car driven straight on: each part's
// milliseconds a frame (updateRun and within it the physics and the Earth's tick, the drawing, the atmosphere, the HUD))
if (window.__r0) renderer.render = window.__r0;
const press = (t, k) => { for (const tg of [window, document]) tg.dispatchEvent(new KeyboardEvent(t, { key: k, code: k, keyCode: 38, bubbles: true })); };
await new Promise(r => setTimeout(r, 6000));
const acc = {}, wrapG = name => { const f = window[name]; if (typeof f !== 'function') return; window[name] = function (...a) { const t = performance.now(); try { return f.apply(this, a); } finally { acc[name] = (acc[name] || 0) + performance.now() - t; } }; };
const wrapM = (o, k, name) => { const f = o && o[k]; if (typeof f !== 'function') return; o[k] = function (...a) { const t = performance.now(); try { return f.apply(this, a); } finally { acc[name] = (acc[name] || 0) + performance.now() - t; } }; };
for (const n of ['updateRun', 'render', 'stepCar', 'updateHud', 'pollInput', 'updateCamera', 'carAudio', 'updateAudio']) wrapG(n);
wrapM(EARTH, 'tick', 'EARTH.tick'); wrapM(Atmos, 'update', 'Atmos.update'); wrapM(Precip, 'update', 'Precip.update'); wrapM(renderer, 'render', 'renderer.render');
if (typeof SimHud === 'object') wrapM(SimHud, 'frame', 'SimHud.frame');
press('keydown', 'ArrowUp'); const ts = []; let on = true; const loop = t => { ts.push(t); if (on) requestAnimationFrame(loop); }; requestAnimationFrame(loop);
await new Promise(r => setTimeout(r, (window._secs || 15) * 1000)); on = false; press('keyup', 'ArrowUp');
const n = ts.length - 1, TT = ts[ts.length - 1] - ts[0], out = { lv: Gfx.level, frames: n, fps: +(n / (TT / 1000)).toFixed(1), msPerFrame: +(TT / n).toFixed(1), busy: +Gfx.busy.toFixed(1), scale: Gfx.scale };
for (const k of Object.keys(acc)) out[k] = +(acc[k] / n).toFixed(2); return JSON.stringify(out);
