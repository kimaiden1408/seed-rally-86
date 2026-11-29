// Round 52 (from round 51's): the artifact's page (no map reachable): its modules (the ring's ft51.js, the highlights'
// hl52.js), the Real roads tab reached from Race friends (its time and weather there), a circuit's laps picked on the
// menu, a course of the game's opened again from the page's address by its name, and a stage driven in the night's rain
// with its replay opened and closed.
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const OUT = process.argv[2] || 'work/r52/res/art52'; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const H = await L.open(process.env.PAGE || 'work/art52/index.html', { net: false, w: 1000, h: 760 }), page = H.page, res = {};
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 180000 }); await sleep(2000);
  res.boot = await page.evaluate(() => ({ art: !!window.SR86_ARTIFACT, offline: rwOffline(), build: SR86_BUILD, mpv: MP_V, laps: typeof RW_LAPS !== 'undefined' ? RW_LAPS : null, hl: [...document.scripts].map(s => s.src.split('/').pop()).filter(Boolean), hold: typeof MP.hlHold === 'function' && /backDue/.test(String(MP.hlHold)), reelEnd: /!on\) MP\.hlWatch/.test(String(Replay.reelEnd)) }));
  console.log('boot', JSON.stringify(res.boot));
  await page.click('#mode_mp'); await sleep(1500); await page.click('#mode_real'); await sleep(1500);
  await page.evaluate(() => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => /Monaco/.test(e.innerText)); b.click(); });
  await page.waitForFunction(() => G.T && G.T.real && /Monaco/.test(G.T.label || ''), { timeout: 240000 }); await sleep(1500);
  await page.evaluate(() => $('#real_lp_2').click()); await page.waitForFunction(() => G.T && G.T.rwLaps === 2, { timeout: 240000 }); await sleep(1500);
  res.monaco = await page.evaluate(() => ({ setup: !$('#stageSetup').hidden, time: !!$('#selTime').getClientRects().length, laps: G.T.rwLaps, km: (G.T.length / 1000).toFixed(2), facts: $('#stageType').textContent + ' / ' + $('#stageLen').textContent, hash: location.hash, newHidden: $('#realNew').hidden, edit: $('#realEdit').hidden }));
  console.log('monaco', JSON.stringify(res.monaco));
  await page.reload({ waitUntil: 'load' }); await page.waitForFunction(() => typeof RealUI === 'object' && G.T && G.T.real, { timeout: 240000 }); await sleep(2000);
  res.reopened = await page.evaluate(() => ({ name: G.T.label, laps: G.T.rwLaps, hash: location.hash })); console.log('reopened', JSON.stringify(res.reopened));
  await page.evaluate(() => { const set = (id, v) => { const e = $(id); e.value = v; e.dispatchEvent(new Event('change')); }; set('#selTime', 'night'); set('#selWx', 'rain'); }); await sleep(1000);
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 240000 }); await page.keyboard.down('ArrowUp'); await sleep(7000); await page.keyboard.up('ArrowUp');
  res.drive = await page.evaluate(() => ({ cond: Atmos.cond ? [Atmos.cond.time, Atmos.cond.wx] : null, speed: G.car ? Math.round(Math.hypot(G.car.u || 0, G.car.v || 0) * 3.6) : null, laps: G.T.rwLaps }));
  await page.evaluate(() => finishRun()); await page.waitForFunction(() => G.finShown, { timeout: 60000 }); await sleep(1000);
  const opened = await page.evaluate(() => Replay.openReel({})); await sleep(3000); res.replay = await page.evaluate(o => ({ opened: o, on: Replay.on, reel: !!Replay.reel, state: G.state }), opened);
  if (res.replay.reel) await page.evaluate(() => Replay.reelFull()); await sleep(2000); res.replay.full = await page.evaluate(() => ({ on: Replay.on, reel: !!Replay.reel, state: G.state }));
  await page.evaluate(() => Replay.exit()); await sleep(1500); res.replay.after = await page.evaluate(() => ({ on: Replay.on, state: G.state, finish: !$('#finish').hidden }));
  console.log('drive', JSON.stringify(res.drive), 'replay', JSON.stringify(res.replay)); await page.screenshot({ path: OUT + '/art_finish.png' });
  res.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6); res.reqs = H.reqs.length; console.log('errors', JSON.stringify(res.errors), 'reqs', res.reqs);
  fs.writeFileSync(OUT + '/art52.json', JSON.stringify(res, null, 1)); await H.close();
})();
