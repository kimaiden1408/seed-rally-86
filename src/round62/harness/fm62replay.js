// Round 62: the single-seater's replay with its driver the crew's own model: driven off the line on Spa, finished, the
// replay opened and each camera asked for in turn (onboard: over the driver's helmet; the camera facing the crew, which
// a driver alone does not have: the replay takes the chase camera instead), then the highlights reel; which camera
// each gave, any crew error and any page error.
// node harness/fm62replay.js [pack]   env PAGE (default work/site62/index.html)
const L = require('./lib46'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const pack = process.argv[2] || 'spa', PAGE = process.env.PAGE || 'work/site62/index.html', OUT = 'work/r62/results';
  const H = await L.open(PAGE, { w: 960, h: 540, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function' && typeof Replay === 'object', { timeout: 240000 }); await sleep(2000);
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), res = {};
  await page.evaluate(txt => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'ballista_v10')); startRun(); }, txt);
  await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 120000, polling: 100 }); await page.keyboard.down('ArrowUp'); await sleep(7000); await page.keyboard.up('ArrowUp');
  await page.evaluate(() => finishRun()); await page.waitForFunction(() => G.finShown, { timeout: 60000 }).catch(() => {}); await sleep(1000);
  res.open = await page.evaluate(() => { try { Replay.open(); return { on: Replay.on, state: G.state }; } catch (e) { return String(e).slice(0, 200); } }); await sleep(2500);
  res.cams = {};
  for (const k of ['onboard', 'crew', 'wheel', 'bonnet', 'chase', 'heli']) {
    await page.evaluate(k => Replay.setKind(k), k); await sleep(2200);
    res.cams[k] = await page.evaluate(() => ({ asked: Replay.kind, got: Replay.camKind(), fov: +camera.fov.toFixed(1) }));
    if (k === 'onboard') await page.screenshot({ path: path.join(OUT, 'fm62replay_onboard.jpg'), type: 'jpeg', quality: 80 }); }
  await page.evaluate(() => Replay.exit()); await sleep(1500);
  res.reel = await page.evaluate(() => { try { return Replay.openReel({}); } catch (e) { return String(e).slice(0, 200); } }); await sleep(6000);
  res.reelCam = await page.evaluate(() => ({ on: Replay.on, got: Replay.camKind() })); await page.evaluate(() => Replay.exit()); await sleep(1000);
  res.crewErr = await page.evaluate(() => window.__crewErr || 0);
  res.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6);
  fs.writeFileSync(path.join(OUT, 'fm62replay.json'), JSON.stringify(res, null, 1)); console.log(JSON.stringify(res)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
