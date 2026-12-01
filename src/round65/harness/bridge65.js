// Round 65: a real course's bridges as a driver comes to them: for each bridge (or each road point given), pictures from
// a chase camera's place behind a car on the road (6.5 m back, 2.2 m up, looking 12 m ahead), from beside the deck at its
// middle, and from above; and the drawn ground under the deck and its approaches measured: rays cast straight down onto
// the road's width from 4 m over it, every metre along and every half metre across, any first hit more than 3 cm over
// the road's own surface there reported (what was hit, how high, where).
// node harness/bridge65.js [pack] [OUT dir] [road points: i,i,... (default: the bridges)]   env PAGE, PAD (m before/after)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const pack = process.argv[2] || 'nordschleife', OUT = process.argv[3] || 'work/r65/pics/bridge', PAGE = process.env.PAGE || 'work/site64/index.html', PAD = +(process.env.PAD || 40); fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 960, h: 540, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8');
  const info = await H.page.evaluate((txt) => {
    if (G.state !== 'menu') toMenu(); Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear';
    const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'halberd_x4')); startRun();
    return G.T.feats.filter(f => f.type === 'bridge').map(f => ({ s0: f.s0, s1: f.s1 }));
  }, txt); await new Promise(r => setTimeout(r, 4000));
  const list = process.argv[4] ? process.argv[4].split(',').map(v => ({ s0: +v, s1: +v })) : info;
  const out = { pack, bridges: [] };
  for (const b of list) {
    const R = await H.page.evaluate((b, PAD) => {
      const T = G.T, P = T.pts, N = T.cN || P.length, ray = new THREE.Raycaster(), o = new THREE.Vector3(), d = new THREE.Vector3(0, -1, 0), objs = []; { const q = P[b.s0]; camera.position.set(q.x, q.y + 3, q.z); camera.lookAt(P[b.s1].x, P[b.s1].y, P[b.s1].z); camera.updateMatrixWorld(true); try { cullChunks(); } catch (e) { } } scene.traverse(m => { if (m.isMesh && m.visible) objs.push(m); });
      const kindOf = m => { const mt = Array.isArray(m.material) ? m.material[0] : m.material; return (mt && mt.userData && mt.userData.kind) || (mt && mt.type) || '?'; };
      const bad = []; let n = 0;
      for (let i = Math.max(0, b.s0 - Math.round(PAD / STEP)); i <= Math.min(N - 2, b.s1 + Math.round(PAD / STEP)); i++) { const p = P[i], lx = Math.cos(p.h), lz = -Math.sin(p.h), hw = p.w / 2;
        for (let u = -hw + 0.25; u <= hw - 0.25 + 1e-6; u += 0.5) { const x = p.x + lx * u, z = p.z + lz * u, ys = roadSurfY(T, i * STEP, u, p.w); o.set(x, ys + 4, z); ray.set(o, d); ray.far = 8; n++;
          const hs = []; for (const m of objs) { try { m.raycast(ray, hs); } catch (e) { } } hs.sort((q1, q2) => q1.distance - q2.distance); const h = hs[0]; if (!h) continue;
          const dy = h.point.y - ys, k = kindOf(h.object), road = /^(tarmac|stone|concrete|gravel|dirt|mud|snow|ice|sand|cobble|grass)$/.test(k); if ((dy > 0.03 && dy < 3.5) || (!road && dy > -0.3 && dy < 3.5)) bad.push({ i, u: +u.toFixed(2), dy: +dy.toFixed(2), kind: k, road, verts: h.object.geometry.attributes.position.count, uuid: h.object.uuid.slice(0, 6) }); } }
      return { n, bad: bad.slice(0, 4000), nb: bad.length }; }, b, PAD);
    out.bridges.push(Object.assign({}, b, R));
    const C = await H.page.evaluate((b) => { const P = G.T.pts, m = Math.round((b.s0 + b.s1) / 2), a = P[Math.max(0, b.s0 - 6)], t = P[Math.min(P.length - 1, b.s0 + 2)], c = P[m];
      return { ax: a.x - Math.sin(a.h) * 0, ay: a.y, az: a.z, ah: a.h, tx: t.x, ty: t.y, tz: t.z, cx: c.x, cy: c.y, cz: c.z, ch: c.h }; }, b);
    const tag = `${OUT}/${pack}_${b.s0}`;
    await shot(H.page, { x: C.ax - Math.sin(C.ah) * 6.5, y: C.ay + 2.2, z: C.az - Math.cos(C.ah) * 6.5, tx: C.tx, ty: C.ty + 0.6, tz: C.tz, fov: 60, nofog: 1 }, tag + '_chase.jpg');
    await shot(H.page, { x: C.cx + Math.cos(C.ch) * 14 - Math.sin(C.ch) * 6, y: C.cy + 2.5, z: C.cz - Math.sin(C.ch) * 14 - Math.cos(C.ch) * 6, tx: C.cx, ty: C.cy, tz: C.cz, fov: 55, nofog: 1 }, tag + '_side.jpg');
    await shot(H.page, { x: C.cx - Math.sin(C.ch) * 12, y: C.cy + 22, z: C.cz - Math.cos(C.ch) * 12, tx: C.cx + Math.sin(C.ch) * 6, ty: C.cy, tz: C.cz + Math.cos(C.ch) * 6, fov: 60, nofog: 1 }, tag + '_top.jpg');
  }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6);
  fs.writeFileSync(path.join(OUT, pack + '_bridges.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out.bridges.map(b => ({ s0: b.s0, s1: b.s1, n: b.n, nb: b.nb, first: b.bad.slice(0, 8) })))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
