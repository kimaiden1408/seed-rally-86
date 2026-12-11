// (the car put on a road of the network's - window._way (id) at its point window._k - facing its way; the chase view)
G.state = 'run'; const c = G.car, R = W86.ways.find(r => r.id === window._way) || W86.ways.find(r => r.src.ref === (window._ref || '3') && r.m && r.n > 40), k = Math.min(R.n - 2, window._k || 20);
Object.assign(c, { x: R.x[k], z: R.z[k], psi: Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), u: 0, v: 0, r: 0, _yHint: R.y[k] + 0.5 }); settleCar(c, G.phys, T); G.camYaw = c.psi; snapCamera(); G.void86 = true;
for (let n = 0; n < 400; n++) { W86.tick(0.05); if (n % 20 === 19) await new Promise(z => setTimeout(z, 150)); }
await new Promise(z => setTimeout(z, 1500)); snapCamera(); await new Promise(z => setTimeout(z, 800));
return { way: R.id, ref: R.src.ref, k, at: [Math.round(c.x), Math.round(c.z), +c.yb.toFixed(1)], tiles: W86.tiles.size, land: W86S.sq.size };
