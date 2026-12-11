for (let k = 0; k < 200; k++) { if (typeof W86 !== 'undefined' && W86.on) W86.tick(0.05); if (k % 10 === 0) await new Promise(r => setTimeout(r, 15)); }
renderer.render(scene, camera);
return { on: typeof W86 !== 'undefined' ? W86.on : null, tiles: typeof W86 !== 'undefined' ? W86.tiles.size : 0, land: typeof W86S !== 'undefined' ? W86S.sq.size : 0, tris: renderer.info.render.triangles, calls: renderer.info.render.calls };
