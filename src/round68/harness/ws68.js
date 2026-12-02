// Round 68: the Workshop's Body tab on the single-seater as a player uses it - each class pressed (the shape's row then
// shows that class's shape, the car redrawn), the shape changed by its own row under another class's parts, the
// wheelbase slider's ends; a phone-sized window; and the tab read in each language (what is left in English).
// node harness/ws68.js [PAGE] [OUT]
const { open } = require('./lib'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site68/index.html', OUT = process.argv[3] || 'work/r68/ws'; fs.mkdirSync(OUT, { recursive: true });
  const H = await open(PAGE, { w: 1280, h: 800 }); await H.page.waitForFunction(() => typeof Gfx !== 'undefined' && typeof Workshop !== 'undefined' && typeof I18N !== 'undefined' && typeof fm68Rig === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 3000));
  const ev = (f, ...a) => H.page.evaluate(f, ...a), wait = ms => new Promise(r => setTimeout(r, ms)), out = { classes: {}, shapes: {}, lang: {} };
  const snap = async name => { await ev(() => { Workshop.goal = { yaw: 1.2, pitch: 0.16, zoom: 0.95 }; Workshop.idle = 0; }); await wait(1700); await H.page.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 82 }); };
  await ev(() => { Gfx.level = 'high'; I18N.set('en'); Workshop.open({ body: 'ballista_v10' }); }); await wait(2500);
  const state = () => ev(() => { const W = Workshop, B = W.B, seg = [...document.querySelectorAll('#workshop [data-k="fmShape"]')].flatMap(x => x.tagName === 'BUTTON' ? [x] : [...x.querySelectorAll('button')]);
    return { shape: B.fmShape, wb: B.fmWb, pressedClass: [...document.querySelector('#workshop .fm63Cls').querySelectorAll('button')].map(b => b.getAttribute('aria-pressed') === 'true'), shapeRow: seg.map(b => [b.textContent, b.getAttribute('aria-pressed') || b.getAttribute('aria-checked') || b.className]), note: (document.querySelector('#workshop [data-k="fmShape"]') || {}).closest ? document.querySelector('#workshop [data-k="fmShape"]').closest('.wsRow').textContent.slice(0, 160) : null,
      code: cuCode(B).length, wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
  const names = ['gp', 'f3000', 'f3', 'ff', 'vee'];
  for (let i = 0; i < 5; i++) { await ev(() => Workshop.pickTab('body')); await wait(600); await ev(i => document.querySelector('#workshop .fm63Cls').querySelectorAll('button')[i].click(), i); await wait(2400); out.classes[names[i]] = await state(); if (i) await snap('ws68_' + names[i]); }
  // (the shape's own row: the Formula Ford's body under the Formula 3000 class's parts; then the Vee's, and the wheelbase's ends)
  await ev(() => document.querySelector('#workshop .fm63Cls').querySelectorAll('button')[1].click()); await wait(2200);
  const pick = async v => ev(v => { const e = [...document.querySelectorAll('#workshop [data-k="fmShape"]')].flatMap(x => x.tagName === 'BUTTON' ? [x] : [...x.querySelectorAll('button')]); const b = e.find(b => b.dataset.v === v || b.value === v) || e[['gp', 'f3000', 'f3', 'ff', 'vee'].indexOf(v)]; if (!b) return 'no button'; b.click(); return b.textContent; }, v);
  out.shapes.pickFf = await pick('ff'); await wait(2400); out.shapes.ffOnF3000 = await state(); await snap('ws68_ff_on_f3000');
  out.shapes.pickVee = await pick('vee'); await wait(2200); await ev(() => Workshop.pickTab('chassis')); await wait(700);
  const slide = async (k, v) => ev((k, v) => { const e = document.querySelector(`#workshop input[data-k="${k}"]`); if (!e) return 'no slider'; e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return [e.min, e.max, e.step, e.value]; }, k, v);
  out.shapes.wbMin = await slide('fmWb', 200); await wait(1800); out.shapes.atMin = await ev(() => ({ wb: Workshop.B.fmWb, len: cuSpec(Workshop.B, 'cu_ws68').len })); await snap('ws68_vee_200');
  out.shapes.wbMax = await slide('fmWb', 340); await wait(1800); out.shapes.atMax = await ev(() => ({ wb: Workshop.B.fmWb })); 
  // (a phone-sized window)
  await H.page.setViewport({ width: 390, height: 780, deviceScaleFactor: 2 }); await wait(800); await ev(() => Workshop.pickTab('body')); await wait(900); out.phone = await state(); await H.page.screenshot({ path: path.join(OUT, 'ws68_phone.jpg'), type: 'jpeg', quality: 80 });
  await H.page.setViewport({ width: 1280, height: 800 }); await wait(500);
  // (each language: the Body tab's texts that are still as in English)
  const texts = () => ev(() => [...document.querySelectorAll('#workshop .wsBody *')].filter(e => e.children.length === 0 && e.textContent.trim().length > 1).map(e => e.textContent.trim()));
  await ev(() => { I18N.set('en'); Workshop.pickTab('body'); }); await wait(900); const EN = await texts();
  for (const l of ['ko', 'ja', 'zh', 'es', 'fr', 'de']) { await ev(l => { I18N.set(l); Workshop.pickTab('body'); }, l); await wait(1000); const T = await texts(); out.lang[l] = { n: T.length, same: T.filter(t => EN.includes(t) && /[A-Za-z]{3}/.test(t) && !/^[#0-9A-Za-z .]{0,14}$/.test(t)).slice(0, 12) }; if (l === 'ko') await H.page.screenshot({ path: path.join(OUT, 'ws68_ko.jpg'), type: 'jpeg', quality: 80 }); }
  await ev(() => I18N.set('en'));
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'ws68.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out).slice(0, 5000)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
