// (the car put somewhere and the view settled: env-free, the place given in window._at = [x, z, heading] or a world way's point)
const c = G.car; const at = window._at || null;
G.state = 'run'; G.cd = 0;
if (at) { Object.assign(c, { x: at[0], z: at[1], psi: at[2], u: 0, v: 0, r: 0 }); settleCar(c, G.phys, T); G.camYaw = c.psi; snapCamera(); }
for (let k = 0; k < 40; k++) { W86.tick(0.05); }
return { car: [Math.round(c.x), Math.round(c.z), +(c.yb || 0).toFixed(2)], tiles: W86.tiles.size, q: W86.q.length };
