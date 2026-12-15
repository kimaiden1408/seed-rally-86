// (round 104: the panel's own benchmark as a player runs it - its button, its message, the report copied - and what the
// analyser costs when on: the game's own smoothed frame work (Gfx.busy) with it off and on)
const L = require('../../harness/lib89'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.argv[2], { w: 960, h: 540, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof Perf === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 300000 }); await sleep(1500);
  await page.evaluate(() => { Gfx.set('vlow'); COND.time = 'midday'; COND.wx = 'clear'; FIRST.stage = false; COND.reg = ''; COND.sss = false; setSeed('303', { force: true }); pickCar(CARS[0]); startRun(); });
  await page.waitForFunction(() => G.state === 'run', { timeout: 300000 }); await sleep(3000);
  // (the analyser's cost: the game's own frame work, smoothed, sampled for 12 s off, then 12 s on, then off again)
  const busy = async () => page.evaluate(async () => { const v = []; for (let k = 0; k < 48; k++) { await new Promise(r => setTimeout(r, 250)); v.push(Gfx.busy); } v.sort((a, b) => a - b); return +v[v.length >> 1].toFixed(2); });
  const off1 = await busy(); await page.evaluate(() => Perf.start()); const on = await busy(); await page.evaluate(() => Perf.stop()); const off2 = await busy();
  console.log('own frame work (ms, median of the smoothed): off', off1, 'on', on, 'off again', off2);
  // (the panel's button)
  await page.evaluate(() => { document.querySelector('#menu') && 0; Perf.hud(true); }); await sleep(800);
  await page.click('#pf_bench'); await sleep(1500); console.log('message', await page.evaluate(() => document.querySelector('#pf_msg').textContent));
  await page.waitForFunction(() => /^Done/.test(document.querySelector('#pf_msg').textContent) || !Perf.busy, { timeout: 400000, polling: 1000 }).catch(() => {});
  console.log('message', await page.evaluate(() => document.querySelector('#pf_msg').textContent));
  await page.click('#pf_copy'); await sleep(1200);
  const c = await page.evaluate(() => { const ta = document.querySelector('#perf104 textarea'); return { msg: document.querySelector('#pf_msg').textContent, ta: ta ? ta.value.length : 0, head: ta ? ta.value.slice(0, 400) : '' }; });
  console.log('copy', JSON.stringify(c));
  await page.screenshot({ path: process.argv[3] });
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
