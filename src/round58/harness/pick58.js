// Round 58: what is drawn at pixels of a view (as harness/pics57.js frames it): the first hits, their mesh, material, height
// and place across the course. node harness/pick58.js <views.json> <view> <px,py> ...   env PAGE
const L = require('./lib46'), fs = require('fs');
(async () => {
  const [vf, vn, ...px] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site58/index.html', H = await L.open(PAGE, { w: 1280, h: 720 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(PAGE.replace('index.html', 'real/nordschleife.json'), 'utf8'), v = Object.assign({ fov: 60, rel: 1, relT: 1 }, JSON.parse(fs.readFileSync(vf, 'utf8')).find(o => o.n === vn));
  await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
  await H.page.mouse.click(640, 360); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 5000));
  const r = await H.page.evaluate((c, px) => { const T = G.T, gy = groundY(T, c.x, c.z) || 0, ty = groundY(T, c.tx, c.tz) || 0, cam = camera.clone();
    cam.position.set(c.x, c.y + gy, c.z); cam.fov = c.fov; cam.aspect = 896 / 503; cam.near = 0.5; cam.far = 20000; cam.updateProjectionMatrix(); cam.lookAt(c.tx, c.ty + ty, c.tz); cam.updateMatrixWorld();
    const sv = camera.position.clone(); camera.position.copy(cam.position); camera.quaternion.copy(cam.quaternion); camera.fov = cam.fov; camera.updateProjectionMatrix(); try { cullChunks(); } catch (e) { }
    const rc = new THREE.Raycaster(), out = [], R = v => Math.round(v * 1000) / 1000;
    for (const p of px) { const [X, Y] = p.split(',').map(Number); rc.setFromCamera(new THREE.Vector2(X / 896 * 2 - 1, -(Y / 503 * 2 - 1)), cam); const hits = [];
      scene.traverse(o => { if (!(o.isMesh || o.isInstancedMesh)) return; for (let a = o; a; a = a.parent) if (!a.visible) return; try { hits.push(...rc.intersectObject(o, false)); } catch (e) { } }); hits.sort((a, b) => a.distance - b.distance);
      out.push({ p, hits: hits.slice(0, 4).map(h => { const P = h.point, info = locate(T, P.x, P.z); return { y: R(P.y), x: R(P.x), z: R(P.z), lat: R(info.lat), w: R(info.w), rw: h.object.userData.rw || '', nm: h.object.name || '', type: h.object.type, mat: h.object.material ? (Array.isArray(h.object.material) ? 'multi' + h.object.material.length + ':' + (h.face ? h.face.materialIndex : '') : h.object.material.type + ':' + (h.object.material.color ? h.object.material.color.getHexString() : '') + (h.object.material.map ? ':map' : '') + (h.object.material.transparent ? ':tr' : '')) : '', rend: h.object.renderOrder }; }) }); }
    camera.position.copy(sv); return out; }, v, px);
  for (const o of r) console.log(JSON.stringify(o)); await H.close();
})();
