// Round 82: pictures of a real course's signs where they stand: the car put at the course point before each chosen sign
// (by kind), the chase view looking along the road at it. usage: node harness/signshot82.js PAGE PACK OUTPREFIX kinds(comma) [max]
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, pack, OUT, kinds, mx] = process.argv.slice(2), want = (kinds || '').split(',').filter(Boolean), MAX = +(mx || 4);
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(1200);
  const raw = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8');
  const at = await page.evaluate(txt => { Gfx.pref = 'high'; Gfx.level = 'high'; if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo') || CARS[0]); startRun(); return true; }, txt);
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 240000 }); await sleep(1500);
  const list = await page.evaluate(() => (G.T.rwSigns82 || {}).at || []); console.log('signs', list.length, JSON.stringify(list.slice(0, 60)));
  const picks = []; for (const k of want) { let n = 0; for (const s of list) if (s[3].startsWith(k) && n < MAX && !picks.some(p => Math.abs(p[2] - s[2]) < 15)) { picks.push(s); n++; } }
  await page.evaluate(() => { const r0 = renderer.render.bind(renderer); renderer.render = (sc, c) => { const o = window.__co; if (o && c === camera) { c.position.set(o.p[0], o.p[1], o.p[2]); c.lookAt(o.l[0], o.l[1], o.l[2]); c.updateMatrixWorld(); } r0(sc, c); }; });
  for (const s of picks) { const r = await page.evaluate(async s => { const T = G.T, N = T.pts.length; let best = -1, bd = 1e9; for (let i = 0; i < N; i++) { const d = Math.hypot(T.pts[i].x - s[0], T.pts[i].z - s[1]); if (d < bd) { bd = d; best = i; } }
      placeCar(Math.max(2, best)); G.camMode = 0; G.car.u = 0; await new Promise(z => setTimeout(z, 1200));
      // (the camera 14 m in front of the sign's face, at a driver's eye, looking at the board)
      const th = s[4], yb = s[5] || groundY(T, s[0], s[1]) + 2, px = s[0] + Math.sin(th) * 14, pz = s[1] + Math.cos(th) * 14; window.__co = { p: [px, groundY(T, px, pz) + 1.5, pz], l: [s[0], yb + 0.4, s[1]] };
      await new Promise(z => setTimeout(z, 700)); return { best, bd: +bd.toFixed(1) }; }, s);
    const f = OUT + '_' + s[3].replace(/[^a-z0-9]/gi, '_') + '_' + s[2] + '.png'; await page.screenshot({ path: f }); console.log('shot', JSON.stringify(s), JSON.stringify(r), f); }
  await page.evaluate(() => { window.__co = null; });
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
