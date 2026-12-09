// Round 84: build a pack's stage (as shot84 does) and run a probe script in the page: the script's text is a function
// body given G.T as T; what it returns is printed as JSON.  usage: node harness/probe84.js PAGE NAME probe.js  (env DIR)
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, NAME, PROBE] = process.argv.slice(2), DIR = process.env.DIR || path.join(path.dirname(PAGE), 'real');
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(800);
  const raw = fs.readFileSync(path.join(DIR, NAME + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8');
  await page.evaluate(([txt, pre]) => { if (pre) (new Function(pre))(); if (G.state !== 'menu') toMenu(); const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS[0]); startRun(); }, [txt, process.env.PRE || '']); // (round 85: env PRE, a script run in the page first)
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 600000 }); await sleep(500);
  const r = await page.evaluate(src => { const T = G.T; return (new Function('T', src))(T); }, fs.readFileSync(PROBE, 'utf8'));
  console.log(typeof r === "string" ? r : JSON.stringify(r));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
