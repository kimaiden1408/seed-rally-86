// Round 79: the Real roads menu's circuits, in a language (each circuit with its layouts under it): a picture of the list.
// node harness/menu79.js PAGE OUT lang
const L = require('./lib46');
(async () => {
  const [PAGE, OUT, lang] = process.argv.slice(2);
  const H = await L.open(PAGE, { w: 520, h: 1900, offline: true });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof I18N === 'object' && G.T, { timeout: 180000 }); await new Promise(r => setTimeout(r, 2000));
  const info = await H.page.evaluate(async lang => { I18N.set(lang || 'en', true); Rally.setMode('real'); RealUI.opt.cat = 'circuit'; await RealUI.render(); I18N.flush && I18N.flush();
    const rows = [...document.querySelectorAll('#realList .realRow')].map(r => (r.classList.contains('sub') ? '  - ' : '') + r.querySelector('b').textContent + ' | ' + r.querySelector('small').textContent);
    const el = document.querySelector('#realList'); el.scrollIntoView(); const b = el.getBoundingClientRect(); return { rows, box: [b.x, b.y, b.width, b.height], mpv: MP_V, build: typeof SR86_BUILD !== 'undefined' ? SR86_BUILD : '' }; }, lang);
  await new Promise(r => setTimeout(r, 500));
  const b = info.box; await H.page.screenshot({ path: OUT, clip: { x: Math.max(0, b[0] - 6), y: Math.max(0, b[1] - 6), width: Math.min(520, b[2] + 12), height: Math.min(1880, b[3] + 12) } });
  console.log(JSON.stringify(info, null, 1)); console.log('errors', JSON.stringify(H.errors.slice(0, 4))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
