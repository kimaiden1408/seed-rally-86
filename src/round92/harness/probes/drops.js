// (round 92: for every square built, its pieces whose bridges, tunnels or levels could not be placed)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const out = [];
for (const t of EARTH.tiles.values()) { if (t.st !== 2) continue; const xy = t.x !== undefined ? [t.x, t.y] : String(t.key).split(',').map(Number);
  const m = await new Promise(res => EARTH.send({ k: 'drops', x: xy[0], y: xy[1], kB: t.kB }, res)); out.push({ tile: xy, n: m.n, drop: m.out }); }
return JSON.stringify(out);
