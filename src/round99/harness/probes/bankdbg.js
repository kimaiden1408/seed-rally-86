await new Promise(r => setTimeout(r, 15000));
const [X, Z] = window._p, out = [];
for (const t of EARTH.tiles.values()) if (t.st === 2) for (const R0 of t.roads || []) { const sc = t.isc || 1, n = R0.x.length;
  for (let k = 1; k < n - 1; k++) { const x = t.px + R0.x[k] / sc, z = t.pz + R0.z[k] / sc; if (Math.hypot(x - X, z - Z) > 2) continue;
    const dx = (R0.x[k + 1] - R0.x[k - 1]) / sc, dz = (R0.z[k + 1] - R0.z[k - 1]) / sc, l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l, hw = (R0.hwp ? R0.hwp[k] : R0.hw) / sc;
    const L = []; for (let w = -hw - 1; w <= hw + 1.001; w += 0.5) { const y = EARTH.surf(x + nx * w, z + nz * w, R0.h[k] + 1.5); L.push(w.toFixed(1) + ':' + (y > -1e3 ? y.toFixed(2) : '-') + ':' + EARTH.sk); }
    out.push({ tile: t.key, i: R0.i, k, n, sc, x: +x.toFixed(1), z: +z.toFixed(1), h: +R0.h[k].toFixed(2), hw: +hw.toFixed(2), kd: R0.kd[k], L: L.join(' ') }); } }
return JSON.stringify(out);
