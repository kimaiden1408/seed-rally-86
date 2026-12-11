// (the Earth's state after its start: the car, its surface, the pieces built, the frame)
const c = G.car; await new Promise(r => setTimeout(r, 500));
for (let k = 0; k < 60; k++) { EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); }
EARTH.surf(c.x, c.z, (c.yb || 0) + 0.6);
return { state: G.state, void: G.void86, car: [+c.x.toFixed(2), +(c.yb || 0).toFixed(2), +c.z.toFixed(2), +c.psi.toFixed(3)], under: { sf: EARTH.sf, sk: EARTH.sk, y: +EARTH.surf(c.x, c.z, (c.yb || 0) + 0.6).toFixed(3), g: +EARTH.ground(c.x, c.z).toFixed(3) }, wheels: c.w.map(w => [w.surf, w.g != null ? +w.g.toFixed(3) : null]), nodes: EARTH.nodes.size, built: [...EARTH.nodes.values()].filter(n => n.st === 2).length, vis: [...EARTH.nodes.values()].filter(n => n.g && n.g.visible).map(n => n.z).sort().join(','), tiles: [...EARTH.tiles.values()].map(t => t.st).join(''), A: EARTH.A, fog: [scene.fog.near, scene.fog.far], far: camera.far };
