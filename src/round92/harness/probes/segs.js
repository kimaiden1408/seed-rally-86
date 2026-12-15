// (round 92: the worker's network round given points - window._pts [x, z]: the junctions within 60 m, their swallowed
// edges and arms, and the edges within 12 m)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 120000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const out = [];
for (const [x, z, r] of window._pts) { const [MX, MY] = EARTH.w2m(x, z), S = e89Tsz(14), tx = Math.floor((MX + E89.HALF) / S), ty = Math.floor((E89.HALF - MY) / S);
  const lat = Math.atan(Math.sinh(MY / 6378137)) * 180 / Math.PI, kB = Math.cos(lat * Math.PI / 180), MX0 = -E89.HALF + tx * S, MY0 = E89.HALF - ty * S, lx = (MX - MX0) * kB, lz = (MY0 - MY) * kB;
  const t = EARTH.tileAt(x, z), m = await new Promise(res => EARTH.send({ k: 'segsAt', r: (window._r || 15), x: tx, y: ty, kB: t ? t.kB || kB : kB, lx, lz }, res));
  out.push({ x, z, tx, ty, lx: +lx.toFixed(1), lz: +lz.toFixed(1), m }); }
return JSON.stringify(out);
