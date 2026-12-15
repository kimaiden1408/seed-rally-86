// (round 92: the walls the physics has within 3 m of given points - window._pts [x, z, y] - their ends, heights and kind)
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 120000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const out = [];
for (const [x, z, y] of window._pts) { const t = EARTH.tileAt(x, z), P = t.ph, Wl = P.walls, K = P.wkind || P.wk, lx = (x - t.px) * t.isc, lz = (z - t.pz) * t.isc, L = [];
  const n = Wl.length / 6; for (let i = 0; i < n; i++) { const o = i * 6, ax = Wl[o], az = Wl[o + 1], bx = Wl[o + 2], bz = Wl[o + 3], ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-9, tt = Math.max(0, Math.min(1, ((lx - ax) * ex + (lz - az) * ez) / L2)), d = Math.hypot(ax + ex * tt - lx, az + ez * tt - lz) / t.isc;
    if (d < 3) L.push({ d: +d.toFixed(2), a: [+(ax / t.isc + t.px).toFixed(1), +(az / t.isc + t.pz).toFixed(1)], b: [+(bx / t.isc + t.px).toFixed(1), +(bz / t.isc + t.pz).toFixed(1)], y: [+Wl[o + 4].toFixed(1), +Wl[o + 5].toFixed(1)], kind: K ? K[i] : null }); }
  out.push({ x, z, ground: +EARTH.ground(x, z).toFixed(2), surf: +EARTH.surf(x, z, y || EARTH.ground(x, z) + 1).toFixed(2), sk: EARTH.sk, walls: L.slice(0, 8) }); }
return JSON.stringify(out);
