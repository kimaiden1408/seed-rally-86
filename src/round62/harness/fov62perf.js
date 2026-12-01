// Round 62: what the driver's own field of view (120 degrees across, the default now) costs to draw against life-size
// (the default before), in the driver's seat of a rally car standing on the start line of a stage: the game's whole
// render() timed over a few hundred frames for each lens, taken in turns (four turns of each) so that both meet the same
// conditions; and what the World's culling then leaves to draw (draw calls, triangles).
// Software rendering (SwiftShader): for comparing the two lenses, not the real speed on a graphics card.
// usage: PAGE=work/site62/index.html node harness/fov62perf.js [pack] [car] [OUT.json]
const L = require('./lib46'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const pack = process.argv[2] || 'turini', car = process.argv[3] || 'vireo_4t', OUT = process.argv[4] || 'work/r62/results/fov62perf.json', PAGE = process.env.PAGE || 'work/site62/index.html';
  const H = await L.open(PAGE, { offline: true, w: 960, h: 540 }), page = H.page;
  await page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 240000 }); await sleep(2000);
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8');
  await page.evaluate((txt, car) => { Gfx.pref = 'medium'; Gfx.level = 'medium'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    pickCar(CARS.find(q => q.id === car)); startRun(); G.camMode = 2;
    // (each frame's render() timed to the end of its drawing - a pixel read back waits for it - with every pass's draw
    // calls and triangles added up)
    window.__rt = []; window.__tri = []; window.__calls = []; const r0 = render, gl = renderer.getContext(), px = new Uint8Array(4), rr = renderer.render;
    window.render = render = function () { let tri = 0, calls = 0; renderer.render = function (s, c) { rr.call(renderer, s, c); tri += renderer.info.render.triangles; calls += renderer.info.render.calls; };
      const t = performance.now(); try { r0(); } finally { renderer.render = rr; } gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); window.__rt.push(performance.now() - t); window.__tri.push(tri); window.__calls.push(calls); }; }, txt, car);
  await page.waitForFunction(() => G.state === 'countdown' || G.state === 'run', { timeout: 120000, polling: 200 }); await sleep(3000);
  const stat = a => { const s = a.slice().sort((x, y) => x - y), n = s.length, m = s.reduce((x, y) => x + y, 0) / Math.max(1, n); return { n, mean: +m.toFixed(1), p50: +(s[Math.floor(n * 0.5)] || 0).toFixed(1) }; };
  const all = { driver: [], auto: [] }, info = {};
  for (let turn = 0; turn < 4; turn++) for (const lens of ['auto', 'driver']) {
    await page.evaluate(l => { View.s.fov = l; G.camMode = 2; window.__rt.length = 0; }, lens); await sleep(1200);
    await page.evaluate(() => { window.__rt.length = 0; window.__tri.length = 0; window.__calls.length = 0; });
    await page.waitForFunction(() => window.__rt.length >= 40, { timeout: 600000, polling: 300 });
    const r = await page.evaluate(() => ({ t: window.__rt.slice(), fov: camera.fov, calls: window.__calls[window.__calls.length - 1], tris: window.__tri[window.__tri.length - 1], state: G.state }));
    all[lens].push(...r.t); info[lens] = { fov: +r.fov.toFixed(2), calls: r.calls, triangles: r.tris, state: r.state };
    if (turn === 0) await page.screenshot({ path: OUT.replace(/\.json$/, '_' + lens + '.jpg'), type: 'jpeg', quality: 80 }); }
  const out = { pack, car, auto: Object.assign(stat(all.auto), info.auto), driver: Object.assign(stat(all.driver), info.driver) };
  out.ratio = +(out.driver.mean / out.auto.mean).toFixed(3);
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5);
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1)); console.log(JSON.stringify(out)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
