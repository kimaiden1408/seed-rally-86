const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 120000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const out = []; const t = EARTH.tileAt(-550, 200);
for (const [x, y, lx, lz] of window._q) { const m = await new Promise(res => EARTH.send({ k: 'segsAt', r: 20, x, y, kB: t.kB, lx, lz }, res)); out.push({ x, y, lx, lz, m }); }
return JSON.stringify(out);
