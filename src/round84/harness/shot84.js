// Round 84: pictures along a course - a pack in DIR/real (the page's own folder by default) - each at a share of the way
// round: the chase view, and a camera raised beside the road looking along it (views: chase | high | side | low).
// usage: node harness/shot84.js PAGE OUTDIR NAME f1[:view],f2[:view],...   (env DIR: another folder holding real/NAME.json)
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, OUT, NAME, spots] = process.argv.slice(2), DIR = process.env.DIR || path.join(path.dirname(PAGE), 'real');
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(1500);
  const raw = fs.readFileSync(path.join(DIR, NAME + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8');
  const t0 = Date.now();
  await page.evaluate((txt, TIME) => { Gfx.pref = 'high'; Gfx.level = 'high'; if (G.state !== 'menu') toMenu(); COND.time = TIME; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo') || CARS[0]); startRun();
    const r0 = renderer.render.bind(renderer); renderer.render = (sc, c) => { const o = window.__co; if (o && c === camera) { c.position.set(o.p[0], o.p[1], o.p[2]); c.lookAt(o.l[0], o.l[1], o.l[2]); c.updateMatrixWorld(); } r0(sc, c); }; }, txt, process.env.TIME || 'midday');
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 600000 }); await sleep(1500);
  console.log('built in', Date.now() - t0, 'ms; points', await page.evaluate(() => G.T.pts.length));
  for (const sp of spots.split(',')) { const [f, view] = sp.split(':'), v = view || 'chase';
    const r = await page.evaluate(async (f, v) => { const P = G.T.pts, i = Math.max(0, Math.min(P.length - 2, Math.round(P.length * f))); placeCar(i); G.camMode = 0; G.car.u = 0; window.__co = null;
      const p = P[i], q = P[Math.min(P.length - 1, i + 25)], fx = Math.sin(p.h), fz = Math.cos(p.h), lx = Math.cos(p.h), lz = -Math.sin(p.h);
      if (v === 'high') window.__co = { p: [p.x - fx * 70 + lx * 45, p.y + 55, p.z - fz * 70 + lz * 45], l: [q.x, q.y, q.z] };
      else if (v === 'side') window.__co = { p: [p.x + lx * 60, p.y + 12, p.z + lz * 60], l: [p.x, p.y + 2, p.z] };
      else if (v === 'eye') { const q2 = P[Math.min(P.length - 1, i + 45)]; window.__co = { p: [p.x + fx * 3, p.y + 1.5, p.z + fz * 3], l: [q2.x, q2.y + 3.0, q2.z] }; }
      else if (v === 'low') window.__co = { p: [p.x + lx * 30, (typeof rwNat === 'function' ? p.y - 12 : p.y), p.z + lz * 30], l: [p.x, p.y, p.z] };
      await new Promise(z => setTimeout(z, 2400)); return { i, y: Math.round(p.y * 10) / 10, br: !!(p.wall), tu: !!p.rwtu }; }, +f, v);
    const file = path.join(OUT, NAME + '_' + Math.round(+f * 1000) + '_' + v + '.png'); await page.screenshot({ path: file }); console.log(sp, JSON.stringify(r), file); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
