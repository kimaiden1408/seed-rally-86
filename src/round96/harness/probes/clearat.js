// (round 96: the clearance step's runs in the square at window._pts[0] - each bridge run it found short over a road at
// grade: its ends, the roads under it, the shortfall)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 120000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const [x, z] = window._pts[0], [MX, MY] = EARTH.w2m(x, z), S = e89Tsz(14), tx = Math.floor((MX + E89.HALF) / S), ty = Math.floor((E89.HALF - MY) / S);
const lat = Math.atan(Math.sinh(MY / 6378137)) * 180 / Math.PI, kB = Math.cos(lat * Math.PI / 180), t = EARTH.tileAt(x, z);
const m = await new Promise(res => EARTH.send({ k: 'clearAt', x: tx, y: ty, kB: t ? t.kB || kB : kB }, res));
const f = window._f; return JSON.stringify({ tx, ty, runs: (m.runs || []).filter(r => !f || f.some(n => JSON.stringify(r).includes(n))) });
