// (round 93: where a square's making spends its time - the worker's stage timers after the place has loaded: each
// stage's total ms (inclusive of what it calls) and calls; the squares built; the start's own time)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const m = await new Promise(res => EARTH.send({ k: 'times' }, res));
let built = 0; for (const t of EARTH.tiles.values()) if (t.st === 2) built++;
return JSON.stringify({ waited: Math.round(performance.now() - t0), built, times: m.out });
