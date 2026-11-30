// Round 61: the Workshop's Tyres tab as a player sees it - the rally sets, then tyres of one's own from the body's own
// sizes, then real tyres to start from (veteran, 1950s Grand Prix, 1975 Formula One, GT3), each with the car drawn on
// them and the sheet of what they give; the same in Korean, with any English left in the tab listed; and the setup
// screen's line for a build on its own tyres, in each language. Pictures to OUT (default work/r61/pics).
// node harness/ws61.js [PAGE] [body] [OUT]
const { open } = require('./lib'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site61/index.html', body = process.argv[3] || 'carrack_24', OUT = process.argv[4] || 'work/r61/pics';
  fs.mkdirSync(OUT, { recursive: true });
  const H = await open(PAGE, { w: 1280, h: 800 }); await H.page.waitForFunction(() => typeof Gfx !== 'undefined' && typeof Workshop !== 'undefined' && typeof I18N !== 'undefined' && typeof ty61Code === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 3000));
  const ev = (f, ...a) => H.page.evaluate(f, ...a), wait = ms => new Promise(r => setTimeout(r, ms));
  const snap = async (name, scrollEnd) => { await ev(() => { Workshop.goal = { yaw: 1.75, pitch: 0.06, zoom: 0.95 }; Workshop.idle = 0; }); await wait(1800); await ev(e => { const p = document.querySelector('#workshop .wsBody') || document.querySelector('#workshop'); const sc = [...document.querySelectorAll('#workshop *')].find(x => x.scrollHeight > x.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(x).overflowY)); if (sc) sc.scrollTop = e ? sc.scrollHeight : 0; }, !!scrollEnd);
    await wait(900); await H.page.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 82 }); };
  const out = { steps: [] };
  await ev(b => { Gfx.level = 'high'; I18N.set('en'); Workshop.open({ body: b }); }, body); await wait(1500);
  await ev(() => Workshop.pickTab('tyres')); await wait(2500); await snap('ws61_rally');
  out.steps.push(await ev(() => ({ tyd: Workshop.B.tyd, rows: [...document.querySelectorAll('#workshop .wsRow')].map(r => r.textContent.slice(0, 120)) })));
  // (tyres of its own: the body's own sizes to start from)
  await ev(() => { const b = [...document.querySelectorAll('#workshop button')].find(x => x.textContent === 'Tyres of my own design'); b.click(); }); await wait(2500); await snap('ws61_own'); await snap('ws61_own_sheet', true);
  out.steps.push(await ev(() => ({ tyd: Workshop.B.tyd, spec: Workshop.S && { tyres: Workshop.S.tyres, size: Workshop.S.tyreSize, R: Workshop.S.tyRAx } })));
  // (real tyres to start from)
  const pick = async (i, name) => { await ev(i => { const s = [...document.querySelectorAll('#workshop select')].find(x => x.getAttribute('aria-label') === 'Start from a real tyre'); s.value = String(i); s.dispatchEvent(new Event('change')); }, i);
    await wait(3000); await snap(name); await snap(name + '_sheet', true);
    out.steps.push(await ev(() => { const S = cuSpec(Workshop.B, 'x'); return { tyd: Workshop.B.tyd, R: S.tyRAx, size: S.tyreSize, sheet: [...document.querySelectorAll('#workshop .wsEngF')].map(f => f.textContent.slice(0, 400)) }; })); };
  await pick(0, 'ws61_veteran'); await pick(5, 'ws61_gp1950s'); await pick(9, 'ws61_f1_1975'); await pick(14, 'ws61_gt3');
  // (one axle on its own: the rear only, a wider rim)
  await ev(() => { const b = [...document.querySelectorAll('#workshop button')].find(x => x.textContent === 'Rear'); b.click(); }); await wait(1200);
  out.steps.push(await ev(() => ({ ax: Workshop.ty61ax, pressed: [...document.querySelectorAll('#workshop .wsSeg button[aria-pressed="true"]')].map(b => b.textContent) })));
  // (in each language: the tab, and what of it is still as in English - each text of the panel against the English one in
  // its place, a text with words in it left the same)
  const texts = () => ev(() => { const L = [], walk = n => { for (const c of n.childNodes) { if (c.nodeType === 3) { const t = c.textContent.trim(); if (t) L.push(t); } else if (c.nodeType === 1 && c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE') walk(c); } };
    walk(document.querySelector('#workshop')); return L; });
  await ev(() => { I18N.set('en'); Workshop.pickTab('tyres'); }); await wait(1800); const EN = await texts();
  for (const l of ['ko', 'ja', 'zh', 'es', 'fr', 'de']) {
    await ev(l => { I18N.set(l); Workshop.pickTab('tyres'); }, l); await wait(1800);
    if (l === 'ko') { await snap('ws61_gt3_ko'); await snap('ws61_gt3_ko_sheet', true); }
    const X = await texts(); out['same_' + l] = X.length !== EN.length ? ['(not the same number of texts: ' + X.length + ' against ' + EN.length + ')'] : X.filter((t, i) => t === EN[i] && /[A-Za-z]{3,}/.test(t));
  }
  await ev(() => { I18N.set('en'); });
  // (the setup screen's line for a build on its own tyres: its compound, its sizes and its era, in each language)
  out.setup = await ev(() => { const B = Object.assign({}, Workshop.B); B.name = 'Tyre test'; const S = cuRegister('cu_ws61x', B, true), k = tyreFor({ surface: 'tarmac', air: 20 }, S), C = TYRE_C[k]; const r = {};
    for (const l of ['en', 'ko', 'ja', 'zh', 'es', 'fr', 'de']) { I18N.set(l); r[l] = [I18N.text(C.name), I18N.text(C.note), I18N.text(tyreFitLine(S, k))]; } I18N.set('en'); return { key: k, r }; });
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'ws61.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1).slice(0, 6000)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
