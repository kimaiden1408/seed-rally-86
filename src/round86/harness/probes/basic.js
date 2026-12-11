const c = G.car, n = W86.tiles.size, segs = W86.tileSegs ? W86.tileSegs.size : 0;
let tris = 0; for (const t of W86.tiles.values()) if (t.g) t.g.traverse(o => { if (o.geometry && o.geometry.index) tris += o.geometry.index.count / 3; });
const r = W86.surf(c.x, c.z, (c.yb || 0) + 0.6);
return { on: W86.on, st: W86.st, tiles: n, tileKeys: segs, tris, car: [Math.round(c.x), Math.round(c.z), +(c.yb || 0).toFixed(2)], surfUnderCar: r ? +r.y.toFixed(2) : null, hint: c.hint, lat: c.info ? +c.info.lat.toFixed(2) : null, mem: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1e6) : null };
