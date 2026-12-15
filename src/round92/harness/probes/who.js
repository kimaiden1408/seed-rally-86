// (round 92: which of a square's roads are the given indices - window._who [index...]: name, class, kind, half width, ends,
// and the heights along it)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const [X, Z] = window._at, t = EARTH.tileAt(X, Z), out = [];
for (const i of window._who) { const R = t.roads[i]; if (!R) { out.push({ i, none: true }); continue; } const f = v => Math.round(v * 100) / 100;
  out.push({ i, name: R.name, cls: R.cls, hw: f(R.hw / t.isc), n: R.x.length, kd: R.kd ? Array.from(R.kd).join('') : null, keys: Object.keys(R).join(','), x: Array.from(R.x, v => f(t.px + v / t.isc)), z: Array.from(R.z, v => f(t.pz + v / t.isc)), h: Array.from(R.h, f) }); }
return JSON.stringify(out);
