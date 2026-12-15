// (round 104: the analyser's words in each language, on the website's page)
const L = require('../../harness/lib89');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.argv[2], { w: 960, h: 540, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof Perf === 'object' && typeof I18N === 'object', { timeout: 300000 }); await sleep(1500);
  for (const l of ['ko', 'ja', 'zh', 'es', 'fr', 'de', 'en']) {
    const r = await page.evaluate(async l => { I18N.set(l, true); Perf.btns(); I18N.flush(); await new Promise(q => setTimeout(q, 100)); const h = [...document.querySelectorAll('h2.asth')].find(e => e.nextElementSibling && e.nextElementSibling.querySelector && e.nextElementSibling.querySelector('#pf_on'));
      Perf.hud(true); I18N.flush(); await new Promise(q => setTimeout(q, 300)); const p = document.getElementById('perf104'); const out = { head: h && h.textContent, note: document.querySelector('#pfNote').textContent.slice(0, 50), bench: p.querySelector('#pf_bench').textContent, copy: p.querySelector('#pf_copy').textContent, close: p.querySelector('#pf_close').textContent, title: p.firstElementChild.textContent, on: document.querySelector('#pf_on').textContent };
      Perf.hud(false); return out; }, l);
    console.log(l, JSON.stringify(r));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
