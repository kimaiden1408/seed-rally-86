// Round 58: what is drawn at each of a set of places, straight down from above (the first hits: which mesh, its colour,
// its height), with the lane's, the course's and the ground's heights there. node harness/rayprobe58.js <pack> <pts.json> <out.json>
// pts: [[s, o, x, z], ...] (game frame). env PAGE (default work/site58/index.html)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const [name, pf, out] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site58/index.html', pts = JSON.parse(fs.readFileSync(pf, 'utf8'));
  const H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
  await H.page.mouse.click(320, 180); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 5000));
  const r = await H.page.evaluate((pts) => {
    const T = G.T, R = v => v == null || v !== v ? null : Math.round(v * 1000) / 1000, rc = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0);
    // the meshes near the places asked about (their bounding spheres within reach), visible all the way up
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[2]); x1 = Math.max(x1, p[2]); z0 = Math.min(z0, p[3]); z1 = Math.max(z1, p[3]); }
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, rad = Math.hypot(x1 - x0, z1 - z0) / 2 + 5, ms = [];
    camera.position.set(cx, 400 + groundY(T, cx, cz), cz + 1); camera.far = 5000; camera.updateProjectionMatrix(); camera.lookAt(cx, groundY(T, cx, cz), cz); camera.updateMatrixWorld(); try { cullChunks(); } catch (e) { }
    scene.updateMatrixWorld(true);
    scene.traverse(o => { if (!(o.isMesh || o.isInstancedMesh)) return; for (let a = o; a; a = a.parent) if (!a.visible) return; const g = o.geometry; if (!g) return; if (!g.boundingSphere) g.computeBoundingSphere(); const bs = g.boundingSphere.clone().applyMatrix4(o.matrixWorld);
      if (o.isInstancedMesh || Math.hypot(bs.center.x - cx, bs.center.z - cz) < rad + bs.radius) ms.push(o); });
    const res = [];
    for (const [s, o, x, z] of pts) {
      rc.set(new THREE.Vector3(x, 300, z), down); rc.far = 800; const hits = []; for (const m of ms) { try { hits.push(...rc.intersectObject(m, false)); } catch (e) { } } hits.sort((a, b) => a.distance - b.distance);
      const info = locate(T, x, z), j = jkAt(T, x, z, 0), js = jkSurf(T, x, z, null, 0), hw = info.w / 2;
      const cy = Math.abs(info.lat) <= hw ? roadSurfY(T, info.dist, info.lat, info.w) : null;
      let ter = null; const Tr = T.terrain; if (Tr) { const fx = (x - Tr.x0) / Tr.cell, fz = (z - Tr.z0) / Tr.cell, i = Math.floor(fx), k = Math.floor(fz), u = fx - i, v = fz - k, h = (a, b) => Tr.h[(k + b) * Tr.nx + i + a]; ter = (h(0, 0) * (1 - u) + h(1, 0) * u) * (1 - v) + (h(0, 1) * (1 - u) + h(1, 1) * u) * v; }
      const sa = stripAt(T, x, z), fa = T.fieldAt ? T.fieldAt(x, z) : null; res.push({ s, o, x, z, st: R(sa), fa: fa ? R(fa.h) : null, fnp: fa && fa.np ? (fa.np.i != null ? 'c' + fa.np.i : fa.np.pit ? 'pit' : 'q') : null, fnd: fa ? R(fa.nd) : null, lat: R(info.lat), w: R(info.w), i: info.i, cy: R(cy), lane: j ? { y: R(j.y), ex: R(j.ex), lat: R(j.lat) } : null, js: js ? R(js.y) : null, gY: R(groundY(T, x, z)), ter: R(ter),
        hits: hits.slice(0, 4).map(h => ({ y: R(h.point.y), rw: h.object.userData && h.object.userData.rw || '', nm: h.object.name || '', mat: h.object.material ? (Array.isArray(h.object.material) ? 'multi' : h.object.material.type + ':' + (h.object.material.color ? h.object.material.color.getHexString() : '')) : '', vc: h.face && h.object.geometry.attributes.color ? (() => { const c = h.object.geometry.attributes.color, a = h.face.a; return [c.getX(a), c.getY(a), c.getZ(a)].map(v => Math.round(v * 100) / 100).join(','); })() : '' })) });
    }
    return { n: ms.length, res };
  }, pts);
  fs.writeFileSync(out, JSON.stringify(r)); console.log('meshes', r.n, 'points', r.res.length); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
