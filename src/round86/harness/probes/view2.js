// (a view from window._cam = [x, y, z, lx, ly, lz] after the network and its land round the car are drawn)
G.state = 'run'; const c = G.car, cam = window._cam;
Object.assign(c, { x: cam[3], z: cam[5], u: 0, v: 0 });
for (let k = 0; k < 400; k++) { W86.tick(0.05); if (k % 20 === 19) await new Promise(z => setTimeout(z, 200)); }
window.__co = { p: [cam[0], cam[1], cam[2]], l: [cam[3], cam[4], cam[5]] };
await new Promise(z => setTimeout(z, 2500));
let tris = 0; W86.root.traverse(o => { if (o.geometry && o.geometry.index) tris += o.geometry.index.count / 3; });
return { tiles: W86.tiles.size, land: W86S.sq.size, q: W86S.q.length, tris, bund: W86S.bund.size };
