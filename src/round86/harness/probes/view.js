// (a view of the network from a camera at window._cam = [x, y, z, lx, ly, lz]; or high over a junction cushion k)
G.state = 'run';
const c = G.car; let cam = window._cam;
if (!cam) { const k = window._k || 0, o = W86.ft.cushions[k % W86.ft.cushions.length]; cam = [o.x - Math.sin(o.h) * 120 + Math.cos(o.h) * 60, o.y + 70, o.z - Math.cos(o.h) * 120 - Math.sin(o.h) * 60, o.x, o.y, o.z]; }
Object.assign(c, { x: cam[3], z: cam[5], u: 0, v: 0 }); // (the car near: the network drawn round it)
for (let k = 0; k < 60; k++) W86.tick(0.05);
window.__co = { p: [cam[0], cam[1], cam[2]], l: [cam[3], cam[4], cam[5]] };
await new Promise(z => setTimeout(z, 2000));
return { cam: cam.map(v => Math.round(v)), tiles: W86.tiles.size, q: W86.q.length };
