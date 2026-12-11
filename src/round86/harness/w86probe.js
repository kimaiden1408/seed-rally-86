// Round 86: a Shuto course's stage built with the whole network round it (as the game builds it when the course is
// opened from the menu: the network loaded, the pack marked as the preset), then a probe script run in the page: its text
// is an async function body given T (the stage); what it returns is printed as JSON.
// usage: node harness/w86probe.js PAGE NAME probe.js   (env SHOT=file.png: a picture of the view after the probe; W, H)
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, NAME, PROBE] = process.argv.slice(2), DIR = process.env.DIR || path.join(path.dirname(PAGE), 'real');
  const H = await L.open(PAGE, { w: +(process.env.W || 960), h: +(process.env.H || 540), offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(800);
  const raw = fs.readFileSync(path.join(DIR, NAME + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8');
  const b = await page.evaluate(async ([txt, name, off]) => { const t0 = performance.now(); const N = await W86.load(); if (off) W86.setOn(false); const t1 = performance.now(); Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; if (G.state !== 'menu') toMenu(); const K = rwPackIn(txt); K.preset = name;
    const r0 = renderer.render.bind(renderer); renderer.render = (sc, c) => { const o = window.__co; if (o && c === camera) { c.position.set(o.p[0], o.p[1], o.p[2]); c.lookAt(o.l[0], o.l[1], o.l[2]); c.updateMatrixWorld(); } r0(sc, c); }; const T = rwStageOf(K); rwUseStage(T); pickCar(CARS[0]); startRun(); return { net: !!N, loadMs: Math.round(t1 - t0), stageMs: Math.round(performance.now() - t1), w86: K.w86, on: W86.on, st: W86.st }; }, [txt, NAME, !!process.env.OFF]);
  console.log('built', JSON.stringify(b));
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 600000 }); await sleep(500);
  if (process.env.PRE) await page.evaluate(fs.readFileSync(process.env.PRE, 'utf8'));
  const r = await page.evaluate(async src => { const T = G.T; return await (new (Object.getPrototypeOf(async function () {}).constructor)('T', src))(T); }, fs.readFileSync(PROBE, 'utf8'));
  if (typeof r === 'string' && r.startsWith('data:image/png;base64,') && process.env.OUT) { fs.writeFileSync(process.env.OUT, Buffer.from(r.slice(22), 'base64')); console.log('picture', process.env.OUT); } else console.log(typeof r === 'string' ? r : JSON.stringify(r));
  if (process.env.SHOT) { await sleep(+(process.env.WAIT || 1500)); await page.screenshot({ path: process.env.SHOT }); console.log('shot', process.env.SHOT); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
