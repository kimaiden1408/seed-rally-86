// Round 83: pictures of the same places on two builds - the car put some way before a spot on the course, the chase view.
// usage: node harness/shot83.js PAGE OUTDIR spot [spot ...]   (spot: NAME:x:z[:back], NAME a real pack or seed:N)
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const PAGE = process.argv[2], OUT = process.argv[3], spots = process.argv.slice(4), DIR = path.join(path.dirname(PAGE), 'real');
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(1500);
  await page.evaluate(() => { Gfx.pref = 'high'; Gfx.level = 'high'; });
  let cur = null;
  for (const sp of spots) {
    const [a, b, c, d, e] = sp.split(':'), seeded = a === 'seed', name = seeded ? 'seed:' + b : a, x = +(seeded ? c : b), z = +(seeded ? d : c), back = +((seeded ? e : d) || 14);
    if (cur !== name) {
      let txt = null; if (!seeded) { const raw = fs.readFileSync(path.join(DIR, name + '.json')); txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8'); }
      await page.evaluate((name, txt) => { if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear';
        if (txt) { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); } else { FIRST.stage = false; COND.reg = ''; COND.sss = false; setSeed(name.slice(5), { force: true }); }
        pickCar(CARS.find(q => q.id === 'katana_evo') || CARS[0]); startRun(); }, name, txt);
      await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 240000 }); await sleep(1500); cur = name; }
    const r = await page.evaluate(async (x, z, back) => { const T = G.T; let bi = -1, bd = 1e18; for (let i = 0; i < T.pts.length; i++) { const p = T.pts[i], d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; bi = i; } }
      const i = Math.max(0, bi - back); placeCar(i); G.camMode = 0; G.car.u = 0; await new Promise(q => setTimeout(q, 2600)); return { i, near: bi, d: Math.round(Math.sqrt(bd)) }; }, x, z, back);
    const file = path.join(OUT, name.replace(':', '') + '_' + Math.round(x) + '_' + Math.round(z) + '.png'); await page.screenshot({ path: file }); console.log(sp, JSON.stringify(r), file);
  }
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 3)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
