// Round 54: the look back from the driver's seat, timed. A single stage, the view from the driver's seat, the car held
// still; the look-back held for a second and let go, three times; every frame the head's turn (Cam.lb: 0 looking ahead,
// 1 looking back) with the frame's time. From those: how long the head took to get 90% of the way round, and how long to
// come back to within 10% of looking ahead. Then the same while reversing (the head's own pace, unchanged).
// usage: PAGE=work/site54/index.html node look54.js OUT.json
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { offline: true, w: 960, h: 540 }), page = H.page;
  await page.waitForFunction(() => typeof G !== 'undefined' && G.T, { timeout: 180000 }); await sleep(1000);
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run', { timeout: 180000 }); await sleep(500);
  await page.evaluate(() => { G.camMode = 2; window.__look = false; window.__rev = false; const o = pollInput; window.pollInput = pollInput = function (dt) { o(dt); inp.look = window.__look; inp.sp = null; inp.steer = 0; inp.throttle = 0; inp.handbrake = !window.__rev; inp.brake = window.__rev ? 1 : 0; };
    window.__lb = []; const f = () => { window.__lb.push([performance.now(), Cam.lb || 0]); requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await sleep(1500);
  const out = { runs: [] };
  for (let k = 0; k < 3; k++) {
    await page.evaluate(() => { window.__lb.length = 0; window.__t0 = performance.now(); window.__look = true; }); await sleep(1000);
    await page.evaluate(() => { window.__t1 = performance.now(); window.__look = false; }); await sleep(1200);
    const r = await page.evaluate(() => { const A = window.__lb, t0 = window.__t0, t1 = window.__t1; const up = A.find(q => q[0] >= t0 && q[1] >= 0.9), dn = A.find(q => q[0] >= t1 && q[1] <= 0.1);
      const fr = A.filter(q => q[0] >= t0 && q[0] <= t1 + 1000); let dtMax = 0; for (let i = 1; i < fr.length; i++) dtMax = Math.max(dtMax, fr[i][0] - fr[i - 1][0]);
      return { out90: up ? Math.round(up[0] - t0) : null, back10: dn ? Math.round(dn[0] - t1) : null, maxFrameMs: Math.round(dtMax), frames: fr.length, peak: Math.max(...fr.map(q => q[1])) }; });
    out.runs.push(r); console.log('glance ' + (k + 1) + ': ' + JSON.stringify(r)); }
  // (reversing: the brake held at a standstill selects reverse, the head turns round on its own and back as the car stops)
  await page.evaluate(() => { window.__lb.length = 0; window.__t0 = performance.now(); window.__rev = true; }); await sleep(3500);
  out.reverse = await page.evaluate(() => { const A = window.__lb, t0 = window.__t0, up = A.find(q => q[0] >= t0 && q[1] >= 0.9); return { gear: G.car.gear, out90: up ? Math.round(up[0] - t0) : null, last: Math.round(A[A.length - 1][1] * 100) / 100 }; });
  console.log('reversing: ' + JSON.stringify(out.reverse));
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5); console.log('errors ' + JSON.stringify(out.errors));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
  await H.close();
})();
