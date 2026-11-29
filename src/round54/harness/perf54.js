// Round 54: what the HUD costs a frame. A rallycross race against the game's drivers (the most the HUD works out: five
// cars' gaps, the field, the flags), the player's car driven by the game's driver; the time of each call of the whole HUD
// update (updateHud, the classic instruments and the sim HUD together) and of the sim HUD's own part, over some 400
// frames; then the same with the classic HUD chosen (the sim HUD's part then does nothing).
// usage: PAGE=work/site54/index.html node perf54.js OUT.json
const L = require('./lib46'), D = require('./drive54'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { offline: true, w: 1280, h: 720 }), page = H.page;
  await page.waitForFunction(() => typeof G !== 'undefined' && G.T && typeof SimHud === 'object', { timeout: 180000 }); await sleep(1000);
  await page.click('#mode_rx'); await sleep(2500); await page.waitForFunction(() => G.T && G.T.loop, { timeout: 240000 }); await sleep(1000); await page.click('#go');
  await page.waitForFunction(() => RX.on && RX.me && RX.phase === 'green', { timeout: 240000 }); await D.rx(page); await sleep(3000);
  await page.evaluate(() => { window.__pf = { all: [], sim: [] }; const u = updateHud, f = SimHud.frame;
    window.updateHud = updateHud = function (sp) { const t = performance.now(); u(sp); window.__pf.all.push(performance.now() - t); };
    SimHud.frame = function (sp) { const t = performance.now(); f.call(SimHud, sp); window.__pf.sim.push(performance.now() - t); }; });
  const stat = a => { const s = a.slice().sort((x, y) => x - y), n = s.length, m = s.reduce((x, y) => x + y, 0) / Math.max(1, n); return { n, mean: +m.toFixed(3), p50: +(s[Math.floor(n * 0.5)] || 0).toFixed(3), p95: +(s[Math.floor(n * 0.95)] || 0).toFixed(3), max: +(s[n - 1] || 0).toFixed(3) }; };
  const out = {};
  for (const mode of ['sim', 'classic']) {
    await page.evaluate(m => { Ctl.feel.hud = m; SimHud.apply(); window.__pf.all.length = 0; window.__pf.sim.length = 0; }, mode);
    await page.waitForFunction(() => window.__pf.all.length >= 400, { timeout: 600000, polling: 500 });
    const pf = await page.evaluate(() => ({ all: window.__pf.all.slice(), sim: window.__pf.sim.slice(), fps: null }));
    out[mode] = { updateHud: stat(pf.all), simHud: stat(pf.sim) }; console.log(mode + ': ' + JSON.stringify(out[mode]));
    if (mode === 'sim') await page.screenshot({ path: (process.argv[2] || '/tmp/perf54.json').replace(/\.json$/, '_sim.png') });
    else await page.screenshot({ path: (process.argv[2] || '/tmp/perf54.json').replace(/\.json$/, '_classic.png') });
  }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5); console.log('errors ' + JSON.stringify(out.errors));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
  await H.close();
})();
