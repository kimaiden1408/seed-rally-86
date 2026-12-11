const c = G.car; window._way = window._way || 23349662;
const R = W86.ways.find(r => r.id === window._way), k = 300, h = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]); Object.assign(c, { x: R.x[k], z: R.z[k], psi: h, u: 0, v: 0, r: 0 }); settleCar(c, G.phys, T);
const log = []; for (let k2 = 0; k2 < 400; k2++) { W86.tick(0.05); if (k2 % 10 === 0) { await new Promise(r => setTimeout(r, 15)); log.push([k2, !!W86S.idx, !!W86S.loading, W86.q.length, !!W86.job, W86S.q.length, !!W86S.job, W86S.sq.size]); } }
return { lvl: Gfx.level, near: W86L.near[Gfx.level], log: log.filter((e, i) => i < 6 || i % 8 === 0) };
