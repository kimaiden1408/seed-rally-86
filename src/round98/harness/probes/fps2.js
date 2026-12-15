// (round 98: the frame rate standing still with the drawing as it is, then with nothing drawn (renderer.render a no-op),
// then the main scene drawn but not the car's - each for 8 s after 20 s settling)
if (window.__r0) renderer.render = window.__r0; const R = renderer.render.bind(renderer);
await new Promise(r => setTimeout(r, 20000));
const run = async ms => { const ts = []; let on = true; const loop = t => { ts.push(t); if (on) requestAnimationFrame(loop); }; requestAnimationFrame(loop); await new Promise(r => setTimeout(r, ms)); on = false; const n = ts.length - 1; return +(n / ((ts[n] - ts[0]) / 1000)).toFixed(1); };
const out = { lv: Gfx.level }; out.asIs = await run(8000);
renderer.render = () => {}; out.nothing = await run(8000);
renderer.render = (s, c) => { if (s === scene) R(s, c); }; out.sceneOnly = await run(8000);
renderer.render = (s, c) => { if (s !== scene) R(s, c); }; out.carOnly = await run(8000);
renderer.render = R; out.jobs = EARTH.jobs.size; return JSON.stringify(out);
