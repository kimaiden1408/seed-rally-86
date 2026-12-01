// Round 65: what stands inside a real course's tunnels, from the stage's own data (not pictures): the houses and the
// parts of houses (C.bld, C.bpart) with a wall within a tube's walkway of the road's line (the rule rwFit now keeps
// them out by), the spectators and their camping chairs standing in a tube, and the map's point features (lamps,
// fountains, signs...) in one.
// node harness/tunobj65.js OUT.json pack [pack...]   env PAGE (default work/site65/index.html)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const OUT = process.argv[2], packs = process.argv.slice(3), PAGE = process.env.PAGE || 'work/site65/index.html';
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const out = { page: PAGE, packs: {} };
  for (const pack of packs) {
    const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8');
    await H.page.evaluate((txt) => { if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo')); startRun(); }, txt);
    await new Promise(r => setTimeout(r, 4000));
    out.packs[pack] = await H.page.evaluate(() => {
      const T = G.T, C = T.real || {}, P = T.pts, U = T.rwTun, o = { tunnels: [], walls: [], crowd: 0, people: 0, chairs: 0, inTubePeople: [], inTubeChairs: [], points: [] };
      if (!U) return o;
      const inT = (x, z) => rwTunFloor(T, x, z) !== null;
      for (const t of U.list) o.tunnels.push({ a: t.a, b: t.b, len: (t.b - t.a) * STEP, Hi: +t.Hi.toFixed(2) });
      // (each road point in a tube, and how far out from its line its walkway reaches)
      const tp = []; for (let i = 0; i < P.length; i++) if (P[i].rwtu) tp.push(i);
      const near = (x, z) => { for (const i of tp) { const p = P[i], R = p.w / 2 + RWT.gut + RWT.walk + 0.3, lat = Math.abs((x - p.x) * Math.cos(p.h) - (z - p.z) * Math.sin(p.h)), al = Math.abs((x - p.x) * Math.sin(p.h) + (z - p.z) * Math.cos(p.h)); if (lat < R && al <= STEP) return i; } return -1; };
      for (const key of ['bld', 'bpart']) for (const b of C[key] || []) { const X = b.x, Z = b.z, m = X.length; let hitI = -1, n = 0;
        for (let k = 0; k < m && n < 400; k++) { const k2 = (k + 1) % m, ex = X[k2] - X[k], ez = Z[k2] - Z[k], Lk = Math.hypot(ex, ez);
          for (let s = 0; s <= Lk + 1e-6; s += 1) { const x = X[k] + ex * s / Math.max(Lk, 1e-6), z = Z[k] + ez * s / Math.max(Lk, 1e-6), i = near(x, z); n++; if (i >= 0) { hitI = i; break; } } if (hitI >= 0) break; }
        if (hitI >= 0) o.walls.push({ key, name: b.name || null, k: b.k || null, h: b.h, mh: b.mh || 0, i: hitI, x: +X[0].toFixed(1), z: +Z[0].toFixed(1) }); }
      const list = Crowd.C && Crowd.C.list || []; o.people = list.length;
      for (const q of list) { if (inT(q.x, q.z)) o.inTubePeople.push({ kind: q.kind || null, x: +q.x.toFixed(1), z: +q.z.toFixed(1), i: q.i });
        if (q.sit === 1) { o.chairs++; if (q.hx != null && inT(q.hx, q.hz)) o.inTubeChairs.push({ x: +q.hx.toFixed(1), z: +q.hz.toFixed(1) }); } }
      for (const q of C.pt || []) if (inT(q.x, q.z)) o.points.push({ k: q.k, x: +q.x.toFixed(1), z: +q.z.toFixed(1) });
      return o; });
    const r = out.packs[pack]; console.log(pack, JSON.stringify({ tunnels: r.tunnels.length, walls: r.walls.length, people: r.people, chairs: r.chairs, inTubePeople: r.inTubePeople.length, inTubeChairs: r.inTubeChairs.length, points: r.points.length }));
  }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6);
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(out, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
