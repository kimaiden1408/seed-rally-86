// Round 65: inside a real course's tunnels: for each tunnel, pictures along it from a driver's height looking down the
// road, and rays cast across the tube's inside at several heights to find anything standing in it that is not the
// tube's own (the scene's meshes hit, by name, how far along and across, and how high).
// node harness/tun65.js [pack] [OUT dir]   env PAGE (default work/site64/index.html), EVERY (m between pictures, 25)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const pack = process.argv[2] || 'monaco', OUT = process.argv[3] || 'work/r65/pics/tun', PAGE = process.env.PAGE || 'work/site64/index.html', EVERY = +(process.env.EVERY || 25); fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 960, h: 540, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8');
  const info = await H.page.evaluate((txt) => {
    if (G.state !== 'menu') toMenu(); Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear';
    const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo')); startRun();
    const U = G.T.rwTun; return { tun: U ? U.list.map(t => ({ a: t.a, b: t.b, Hi: t.Hi, crown: t.crown, arch: !!t.arch, len: (t.b - t.a) * STEP })) : [], n: G.T.pts.length };
  }, txt); await new Promise(r => setTimeout(r, 4000));
  const out = { pack, tunnels: info.tun, hits: [], shots: [] };
  for (let k = 0; k < info.tun.length; k++) { const t = info.tun[k];
    // rays across the tube every 2 m along it, at 0.3, 1.0 and 2.0 m over the road, from the middle toward each wall,
    // and from the middle along the road: anything nearer than the tube's own wall that is not the tube is reported
    const R = await H.page.evaluate((t) => {
      const P = G.T.pts, ray = new THREE.Raycaster(), hits = [], seen = new Set(), o = new THREE.Vector3(), d = new THREE.Vector3();
      const tube = n => /tun/i.test(n || '');
      const objs = []; scene.traverse(m => { if (m.isMesh && m.visible) objs.push(m); });
      // (the tube's own meshes: those its side walls are hit on, from the middle at 1.5 m)
      const own = new Set(); for (let i = t.a + 2; i <= t.b - 2; i += 3) { const p = P[i]; for (const sd of [1, -1]) { o.set(p.x, p.y + 1.5, p.z); d.set(Math.cos(p.h) * sd, 0, -Math.sin(p.h) * sd); ray.set(o, d); ray.far = t.Hi + 0.5; const hs = []; for (const m of objs) { try { m.raycast(ray, hs); } catch (e) { } } hs.sort((x, y) => x.distance - y.distance); if (hs[0] && hs[0].distance > t.Hi - 0.4) own.add(hs[0].object.uuid); }
        o.set(p.x, p.y + 0.6, p.z); d.set(0, -1, 0); ray.set(o, d); ray.far = 2; { const hs = []; for (const m of objs) { try { m.raycast(ray, hs); } catch (e) { } } hs.sort((x, y) => x.distance - y.distance); if (hs[0]) own.add(hs[0].object.uuid); }
        o.set(p.x, p.y + 0.5, p.z); d.set(0, 1, 0); ray.set(o, d); ray.far = t.crown + 1; { const hs = []; for (const m of objs) { try { m.raycast(ray, hs); } catch (e) { } } hs.sort((x, y) => x.distance - y.distance); if (hs[0]) own.add(hs[0].object.uuid); } }
      for (let i = t.a; i <= t.b; i++) { const p = P[i]; if (!p) continue; const lx = Math.cos(p.h), lz = -Math.sin(p.h), fx = Math.sin(p.h), fz = Math.cos(p.h);
        for (const hy of [0.3, 1.0, 2.0, 3.5]) for (const [sd, l0] of [[1, 0], [-1, 0], [0, -3], [0, -1.5], [0, 0], [0, 1.5], [0, 3]]) {
          o.set(p.x + lx * l0, p.y + hy, p.z + lz * l0); if (sd) d.set(lx * sd, 0, lz * sd); else d.set(fx, 0, fz); ray.set(o, d); ray.far = sd ? t.Hi + 0.3 : 2.1;
          const hs = []; for (const m of objs) { try { m.raycast(ray, hs); } catch (e) { } } hs.sort((x, y) => x.distance - y.distance); const h = hs[0]; if (!h) continue; const nm = h.object.name || h.object.parent && h.object.parent.name || '?';
          if (tube(nm) || own.has(h.object.uuid)) continue; const key = nm + '|' + Math.round(h.point.x / 3) + '|' + Math.round(h.point.z / 3); if (seen.has(key)) continue; seen.add(key);
          const ox = h.point.x - p.x, oz = h.point.z - p.z; hits.push({ i, hy, sd, name: nm, dist: +h.distance.toFixed(2), lat: +(ox * lx + oz * lz).toFixed(2), along: +(ox * fx + oz * fz).toFixed(2), y: +(h.point.y - p.y).toFixed(2), x: +h.point.x.toFixed(1), z: +h.point.z.toFixed(1) }); } }
      return hits; }, t);
    out.hits.push({ tunnel: k, a: t.a, b: t.b, list: R });
    for (let i = t.a; i <= t.b; i += Math.max(1, Math.round(EVERY / 4))) {
      const C = await H.page.evaluate((i) => { const p = G.T.pts[i], q = G.T.pts[Math.min(G.T.pts.length - 1, i + 8)]; return { x: p.x, y: p.y, z: p.z, tx: q.x, ty: q.y, tz: q.z }; }, i);
      const f = `${OUT}/${pack}_t${k}_${i}.jpg`; await shot(H.page, { x: C.x, y: C.y + 1.1, z: C.z, tx: C.tx, ty: C.ty + 1.0, tz: C.tz, fov: 70, nofog: 1 }, f); out.shots.push(f); }
  }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6);
  fs.writeFileSync(path.join(OUT, pack + '_tun.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify({ tunnels: out.tunnels, hits: out.hits.map(h => ({ tunnel: h.tunnel, n: h.list.length, first: h.list.slice(0, 12) })), shots: out.shots.length, errors: out.errors }).slice(0, 5000)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
