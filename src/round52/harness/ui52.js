// Round 52: the menu as a player uses it. The Real roads and Rallycross tabs reached from each other tab (the stage
// setup - facts, map, time of day, weather - there or not); on Real roads a circuit's laps picked on the menu, kept for
// the next circuit and after the page is opened again, hidden for a course that is not a circuit; the boards each run
// goes on; a time of day and weather picked there and the stage driven in them; the map with no laps of its own; the
// words in Korean. Pictures of the tab, wide and phone-sized.
// usage: PAGE=work/site52/index.html node ui52.js OUTDIR
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const OUT = process.argv[2] || 'results/ui52'; fs.mkdirSync(OUT, { recursive: true });
const res = {};
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site52/index.html', { offline: true, w: 1100, h: 900 });
  const page = H.page; await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 180000 }); await sleep(2000);
  const vis = () => page.evaluate(() => { const v = e => { if (!e) return null; const r = e.getBoundingClientRect(); return !!(e.getClientRects().length) && r.width > 0 && r.height > 0; };
    return { mode: Rally.mode, setup: v($('#stageSetup')), time: v($('#selTime')), wx: v($('#selWx')), dyn: v($('#selDyn')), map: v($('#mapPrev')), facts: v(document.querySelector('#stageSetup .facts')) }; });
  // ---- 1. the tabs: Real roads and Rallycross from each of the others ----
  res.tabs = [];
  for (const to of ['real', 'rx']) for (const from of ['stage', 'rally', 'rx', 'mp', 'real']) { if (from === to) continue;
    await page.click('#mode_' + from); await sleep(1800); await page.click('#mode_' + to); await sleep(2200); res.tabs.push(Object.assign({ from, to }, await vis())); await page.click('#mode_stage'); await sleep(1500); }
  for (const t of res.tabs) console.log('tab', JSON.stringify(t));
  // ---- 2. a circuit's laps on the menu ----
  await page.click('#mode_mp'); await sleep(1500); await page.click('#mode_real'); await sleep(1500);
  const pick = async re => { await page.evaluate(src => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => new RegExp(src).test(e.innerText)); b.click(); }, re); await page.waitForFunction(src => G.T && G.T.real && new RegExp(src).test(G.T.real.name || G.T.label || ''), { timeout: 180000 }, re); await sleep(2000); };
  const real = () => page.evaluate(() => { const T = G.T, row = $('#realLapsRow'), list = $('#realList'), r = e => e ? Math.round(e.getBoundingClientRect().top) : null;
    return { name: T.real.name, kind: T.rwKind, laps: T.rwLaps, own: T.rwLaps0, km: Math.round(T.length) / 1000, row: !row.hidden, pressed: [...row.querySelectorAll('button')].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent), buttons: [...row.querySelectorAll('button')].map(b => b.textContent),
      rowAboveList: r(row) != null && r(list) != null ? r(row) < r(list) : null, note: $('#realNote').innerText.replace(/\s+/g, ' '), type: $('#stageType').textContent, len: $('#stageLen').textContent, opt: JSON.parse(localStorage.getItem('sr86.realopt') || 'null'), board: runKey(T.seed) }; });
  await pick('Inje'); res.inje0 = await real(); console.log('inje', JSON.stringify(res.inje0));
  await page.evaluate(() => $('#real_lp_5').click()); await page.waitForFunction(() => G.T && G.T.rwLaps === 5, { timeout: 120000 }); await sleep(1500); res.inje5 = await real(); console.log('inje 5 laps', JSON.stringify(res.inje5));
  await page.screenshot({ path: OUT + '/real_inje5.png' });
  await pick('Nordschleife'); res.nords = await real(); console.log('nordschleife', JSON.stringify(res.nords));
  await pick('Turini'); res.turini = await real(); console.log('turini', JSON.stringify(res.turini));
  await page.evaluate(() => $('#realSnow').click()); await page.waitForFunction(() => G.T && G.T.real && G.T.rwSnow, { timeout: 120000 }); await sleep(1000); res.turiniSnow = await real(); console.log('turini under snow', JSON.stringify(res.turiniSnow));
  await page.evaluate(() => $('#realSnow').click()); await page.waitForFunction(() => G.T && G.T.real && !G.T.rwSnow, { timeout: 120000 }); await sleep(800);
  await pick('Inje'); await page.evaluate(() => $('#real_lp_3').click()); await page.waitForFunction(() => G.T && G.T.rwLaps === 3, { timeout: 120000 }); await sleep(1000); res.inje3 = await real(); console.log('inje 3 laps', JSON.stringify(res.inje3));
  await page.evaluate(() => $('#real_lp_5').click()); await page.waitForFunction(() => G.T && G.T.rwLaps === 5, { timeout: 120000 }); await sleep(800);
  // (the page opened again: the laps kept)
  await page.reload({ waitUntil: 'load' }); await page.waitForFunction(() => typeof RealUI === 'object' && G.T && G.T.real, { timeout: 180000 }); await sleep(2500); res.reopened = await real(); console.log('reopened', JSON.stringify(res.reopened));
  // ---- 3. a time of day and weather picked on the tab, and the stage driven in them ----
  await page.evaluate(() => { const set = (id, v) => { const e = $(id); e.value = v; e.dispatchEvent(new Event('change')); }; set('#selTime', 'night'); set('#selWx', 'rain'); }); await sleep(1500);
  res.cond = await page.evaluate(() => ({ time: $('#selTime').value, wx: $('#selWx').value, note: $('#condNote').textContent, board: runKey(G.T.seed) })); console.log('conditions picked', JSON.stringify(res.cond));
  await page.screenshot({ path: OUT + '/real_night_rain.png' });
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 180000 }); await sleep(6000);
  await page.keyboard.down('ArrowUp'); await sleep(4000); await page.keyboard.up('ArrowUp');
  res.drive = await page.evaluate(() => ({ state: G.state, real: !!(G.T && G.T.real), laps: G.T.rwLaps, cond: Atmos.cond ? { time: Atmos.cond.time, wx: Atmos.cond.wx } : null, dark: Math.round(Atmos.dark * 100) / 100, rain: Atmos.W ? Math.round((Atmos.W.rain || 0) * 100) / 100 : null, wet: Math.round((G.T.wet || 0) * 100) / 100, speed: G.car ? Math.round(Math.hypot(G.car.u || 0, G.car.v || 0) * 3.6) : null, board: runKey(G.T.seed) }));
  console.log('driven', JSON.stringify(res.drive)); await page.screenshot({ path: OUT + '/real_drive_night_rain.png' });
  await page.evaluate(() => toMenu()); await sleep(2500);
  await page.evaluate(() => { const set = (id, v) => { const e = $(id); e.value = v; e.dispatchEvent(new Event('change')); }; set('#selTime', ''); set('#selWx', ''); }); await sleep(800);
  // ---- 4. the map: no laps of its own ----
  if (!(await page.evaluate(() => rwOffline()))) {
    await page.evaluate(() => $('#realEdit').click()); await sleep(1500);
    res.map = await page.evaluate(() => { const M = RWMap.el; return { open: !M.hidden, kind: RWMap.kind, laps: RWMap.laps, lapsRow: !!M.querySelector('#rmLaps'), note: !M.querySelector('#rmLapNote').hidden, noteText: M.querySelector('#rmLapNote').textContent }; });
    await page.evaluate(() => RWMap.el.querySelector('#rmK_p2p').click()); await sleep(300); res.map.noteP2p = await page.evaluate(() => !RWMap.el.querySelector('#rmLapNote').hidden);
    await page.evaluate(() => RWMap.el.querySelector('#rmK_loop').click()); await sleep(300);
    await page.evaluate(() => I18N.set('ko', true)); await sleep(800); res.map.ko = await page.evaluate(() => RWMap.el.querySelector('#rmLapNote').textContent);
    await page.screenshot({ path: OUT + '/map_loop_ko.png' }); await page.evaluate(() => RWMap.close()); console.log('map', JSON.stringify(res.map));
  } else res.map = 'offline (the map does not open here)';
  await page.evaluate(() => I18N.set('ko', true)); await sleep(800);
  res.ko = await page.evaluate(() => ({ laps: $('#realLapsRow span').textContent, season: $('#realSnow').textContent, note: $('#realNote').innerText.replace(/\s+/g, ' '), time: $('#selTime').closest('label').firstChild.textContent, say: I18N.say('race|watching the replay') }));
  console.log('ko', JSON.stringify(res.ko)); await page.screenshot({ path: OUT + '/real_ko.png' });
  await page.evaluate(() => I18N.set('en', true)); await sleep(500);
  res.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8); console.log('errors', JSON.stringify(res.errors));
  await H.close();
  // ---- 5. phone-sized ----
  const P = await L.open(process.env.PAGE || 'work/site52/index.html', { offline: true, w: 412, h: 915 });
  await P.page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  await P.page.evaluate(() => { localStorage.setItem('sr86.mode', JSON.stringify('mp')); localStorage.setItem('sr86.realLast', JSON.stringify('inje')); localStorage.setItem('sr86.realopt', JSON.stringify({ snow: false, laps: 2 })); });
  await P.page.reload({ waitUntil: 'load' }); await P.page.waitForFunction(() => typeof RealUI === 'object' && Rally.mode === 'mp', { timeout: 180000 }); await sleep(1500);
  await P.page.click('#mode_real'); await P.page.waitForFunction(() => G.T && G.T.real, { timeout: 180000 }); await sleep(2500);
  res.phone = await P.page.evaluate(() => { const y = e => Math.round(e.getBoundingClientRect().top); return { setup: !$('#stageSetup').hidden, laps: G.T.rwLaps, yTime: y($('#selTime')), yPlate: y(document.querySelector('#realSetup .plate')), yLaps: y($('#realLapsRow')), yList: y($('#realList')), lapsW: Math.round($('#realLapsRow').getBoundingClientRect().height) }; });
  console.log('phone', JSON.stringify(res.phone));
  await P.page.evaluate(() => { document.querySelector('#realSetup .plate').scrollIntoView({ block: 'start' }); }); await sleep(600); await P.page.screenshot({ path: OUT + '/phone_real.png' });
  res.errorsPhone = P.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8); console.log('errors (phone)', JSON.stringify(res.errorsPhone));
  fs.writeFileSync(OUT + '/ui52.json', JSON.stringify(res, null, 1)); await P.close(); process.exit(0);
})();
