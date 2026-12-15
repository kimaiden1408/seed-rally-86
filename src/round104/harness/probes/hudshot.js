// (round 104: the analyser's panel on a stage, its settings section; pictures)
const L = require('../../harness/lib89'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.argv[2], { w: 960, h: 540, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof Perf === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 300000 }); await sleep(1500);
  // (the settings: its section, its note)
  const set = await page.evaluate(() => { const h = [...document.querySelectorAll('h2.asth')].map(e => e.textContent); const n = document.querySelector('#pfNote'); return { heads: h, note: n && n.textContent, on: document.querySelector('#pf_on') && document.querySelector('#pf_on').getAttribute('aria-pressed') }; });
  console.log('settings', JSON.stringify(set));
  await page.evaluate(() => { Gfx.set('medium'); COND.time = 'midday'; COND.wx = 'clear'; FIRST.stage = false; COND.reg = ''; COND.sss = false; setSeed('303', { force: true }); pickCar(CARS[0]); startRun(); });
  await page.waitForFunction(() => G.state === 'run', { timeout: 300000 }); await sleep(1500);
  // (the panel by its key, as a player opens it)
  await page.keyboard.down('Shift'); await page.keyboard.press('F8'); await page.keyboard.up('Shift'); await sleep(6000);
  const st = await page.evaluate(() => ({ on: Perf.on, hud: !!document.getElementById('perf104'), pref: localStorage.getItem('sr86.perf'), pressed: document.querySelector('#pf_on').getAttribute('aria-pressed'), note: document.querySelector('#pfNote').textContent.slice(0, 60), body: document.querySelector('#pf_body').textContent.slice(0, 300) }));
  console.log('panel', JSON.stringify(st));
  await page.screenshot({ path: process.argv[3] + '_panel.png' });
  // (closed again: everything unwrapped)
  await page.evaluate(() => Perf.hud(false)); await sleep(500);
  const off = await page.evaluate(() => ({ on: Perf.on, wrapped: !!(window.frame.__perf || window.stepCar.__perf || renderer.render !== Perf.r0 && Perf.r0), addHook: THREE.Object3D.prototype.add === Perf.add0, pref: localStorage.getItem('sr86.perf') }));
  console.log('closed', JSON.stringify(off));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
