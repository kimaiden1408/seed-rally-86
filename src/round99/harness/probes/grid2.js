await new Promise(r => setTimeout(r, 15000));
const [cx, cz] = window._c, Y0 = EARTH.top(cx, cz), out = [];
for (let j = -12; j <= 12; j += 2) { let row = ''; for (let i = -12; i <= 12; i += 1) { const x = cx + i * 0.25, z = cz + j * 0.25, y = EARTH.surf(x, z, Y0 + 3); row += (EARTH.sk ? (y - Y0).toFixed(2).padStart(6) : '     .') + (EARTH.sri != null && EARTH.sk ? '' : ''); } out.push((j * 0.25).toFixed(2).padStart(6) + ' ' + row); }
// the roads near: name, kind, their points nearest
const near = []; for (const t of EARTH.tiles.values()) if (t.st === 2 && t.ph) for (const R of t.roads || []) { const sc = t.isc || 1; for (let k = 0; k < R.x.length; k++) { const x = t.px + R.x[k] / sc, z = t.pz + R.z[k] / sc; if (Math.hypot(x - cx, z - cz) < 25) { near.push([t.key, R.i, R.name || '', k, +x.toFixed(1), +z.toFixed(1), +R.h[k].toFixed(2), +(R.hw / sc).toFixed(2), R.kd[k]]); } } }
return out.join('\n') + '\n' + near.map(a => JSON.stringify(a)).join('\n');
