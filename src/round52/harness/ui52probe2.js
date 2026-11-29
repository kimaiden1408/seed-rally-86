// Round 52 probe: the Real roads tab reached from each other tab - is the time and weather there?
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site51/index.html', { offline: true, w: 1100, h: 900 });
  const page = H.page; await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 180000 }); await sleep(2000);
  const vis = () => page.evaluate(() => { const v = e => { if (!e) return null; const r = e.getBoundingClientRect(); return !!(e.getClientRects().length) && r.width > 0 && r.height > 0; };
    return { mode: Rally.mode, stageSetup: v($('#stageSetup')), selTime: v($('#selTime')), selWx: v($('#selWx')), realSetup: v($('#realSetup')), rxSetup: v($('#rxSetup')), mpSetup: v($('#mpSetup')), map: v($('#mapPrev')), facts: v(document.querySelector('#stageSetup .facts')) }; });
  for (const from of ['stage', 'rally', 'rx', 'mp']) {
    await page.click('#mode_' + from); await sleep(2500);
    await page.click('#mode_real'); await sleep(2500);
    console.log(from, '->', 'real', JSON.stringify(await vis()));
    await page.click('#mode_stage'); await sleep(2500);
  }
  for (const from of ['mp']) { await page.click('#mode_' + from); await sleep(2500); await page.click('#mode_rx'); await sleep(2500); console.log(from, '-> rx', JSON.stringify(await vis())); await page.click('#mode_stage'); await sleep(2000); console.log('-> stage', JSON.stringify(await vis())); }
  await H.close();
})();
