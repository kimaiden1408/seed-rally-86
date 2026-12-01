// Round 64: the Workshop's Tyres tab as a player uses it: tyres of one's own, a class picked, then one of its tyres, for
// a list of classes on two bodies; the car drawn on them (pictures), the sheet's lines, the build's code read back; a
// phone-sized window; and (LANGS) each language's texts still as in English.
// node harness/ws64.js [PAGE] [OUT] [langs]
const { open } = require('./lib'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site64/index.html', OUT = process.argv[3] || 'work/r64/pics', LANGS = process.argv[4] ? process.argv[4].split(',') : [];
  fs.mkdirSync(OUT, { recursive: true });
  const H = await open(PAGE, { w: 1280, h: 800 }); await H.page.waitForFunction(() => typeof Gfx !== 'undefined' && typeof Workshop !== 'undefined' && typeof I18N !== 'undefined' && typeof TY64_SER !== 'undefined', { timeout: 240000 }); await new Promise(r => setTimeout(r, 3000));
  const ev = (f, ...a) => H.page.evaluate(f, ...a), wait = ms => new Promise(r => setTimeout(r, ms)), out = { picks: [], same: {} };
  const snap = async (name, view) => { await ev(v => { Workshop.goal = v; Workshop.idle = 0; }, view || { yaw: 1.05, pitch: 0.1, zoom: 1.5 }); await wait(1700); await H.page.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 84 }); };
  const selBy = (label, pred) => ev((label, src) => { const s = [...document.querySelectorAll('#workshop select')].find(x => x.getAttribute('aria-label') === label); if (!s) return 'no select ' + label; const f = new Function('t', 'i', 'return ' + src), o = [...s.options].find((o, i) => f(o.textContent, i)); if (!o) return 'no option'; s.value = o.value; s.dispatchEvent(new Event('change')); return o.textContent; }, label, pred);
  const pick = async (body, cls, tyre, name, view) => {
    if (body) { await ev(b => { Gfx.level = 'high'; I18N.set('en'); if (Workshop.on) Workshop.close && Workshop.close('back'); }, body); await wait(600); await ev(b => Workshop.open({ body: b }), body); await wait(2200); await ev(() => Workshop.pickTab('tyres')); await wait(1200);
      await ev(() => { const b = [...document.querySelectorAll('#workshop button')].find(x => x.textContent === 'Tyres of my own design'); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); }); await wait(1500); }
    const a = await selBy('Racing class', `t.startsWith(${JSON.stringify(cls)})`); await wait(1200); const b = await selBy('Start from a real tyre', `t.startsWith(${JSON.stringify(tyre)})`); await wait(2600);
    const r = await ev(() => { const S = Workshop.S, B = Workshop.B, D = ty61Parse(B.tyd), code = cuCode(B), back = cuDecode(code); return { tyd: B.tyd, size: S.tyreSize, R: S.tyRAx && S.tyRAx.map(v => +v.toFixed(3)), blanket: S.blanket || null, back: !!back && cuCode(back) === code, rows: [...document.querySelectorAll('#workshop .wsEngF')].slice(0, 1).map(f => [...f.children].map(d => d.textContent).join(' | ').slice(0, 700)), over: [...document.querySelectorAll('#workshop .wsRow')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).length }; });
    out.picks.push(Object.assign({ body, cls: a, tyre: b }, r)); if (name) await snap(name, view); };
  await pick('ballista_v10', 'Formula One, 2022-25', 'C3', 'ws64_f1c3'); await pick(null, 'Formula One, 2022-25', 'Full wet', 'ws64_f1wet'); await pick(null, 'Formula One, 2022-25', 'Intermediate', 'ws64_f1int'); await pick(null, 'Formula One, 1998-2008', 'Dry, grooved', 'ws64_gp4');
  await pick(null, 'Indy car', 'Alternate', 'ws64_indy'); await pick(null, 'Formula E', 'All-weather', 'ws64_fe'); await pick(null, 'Top Fuel', 'Fuel slick', 'ws64_drag', { yaw: 2.2, pitch: 0.12, zoom: 1.2 }); await pick(null, 'Kart', 'Soft', 'ws64_kart'); await pick(null, 'Sprint car', 'Medium', 'ws64_sprint', { yaw: 2.2, pitch: 0.12, zoom: 1.2 });
  await pick('halberd_x4', 'GT3', 'Slick', 'ws64_gt3'); await pick(null, 'GT3', 'Wet', 'ws64_gtwet'); await pick(null, 'Stock car, Cup', 'Superspeedway', 'ws64_stock'); await pick(null, 'Rally1', 'Tarmac, rain', 'ws64_rwet'); await pick(null, 'Rallycross', 'Dry', 'ws64_rx');
  await pick(null, 'Cross-country', 'All-terrain', 'ws64_xc'); await pick(null, 'Truck racing', 'Control tyre', 'ws64_truck'); await pick(null, 'Formula Ford', 'Control tyre', 'ws64_ff'); await pick(null, 'Road and historic', 'Balloon 6.00-16', 'ws64_old'); await pick(null, 'Le Mans Hypercar ·', 'Medium', 'ws64_hyper');
  // (the tab itself, top and sheet; a phone-sized window)
  await ev(() => { const p = document.querySelector('#workshop .wsBody'); if (p) p.scrollTop = 0; }); await wait(500); await H.page.screenshot({ path: path.join(OUT, 'ws64_tab_top.jpg'), type: 'jpeg', quality: 84 });
  await ev(() => { const p = document.querySelector('#workshop .wsBody'); if (p) p.scrollTop = p.scrollHeight; }); await wait(600); await H.page.screenshot({ path: path.join(OUT, 'ws64_tab_sheet.jpg'), type: 'jpeg', quality: 84 });
  out.rubGroups = await ev(() => { const s = [...document.querySelectorAll('#workshop select')].find(x => x.getAttribute('aria-label') === 'Rubber compound'); return s ? [...s.querySelectorAll('optgroup')].map(g => g.label + ':' + g.children.length) : null; });
  await H.page.setViewport({ width: 780, height: 360, deviceScaleFactor: 2 }); await wait(1500); await ev(() => { const p = document.querySelector('#workshop .wsBody'); if (p) p.scrollTop = 0; }); await wait(500); await H.page.screenshot({ path: path.join(OUT, 'ws64_phone.jpg'), type: 'jpeg', quality: 84 });
  out.phoneOver = await ev(() => [...document.querySelectorAll('#workshop .wsRow, #workshop select')].filter(e => { const q = e.getBoundingClientRect(); return q.right > innerWidth + 1 || q.left < -1; }).length);
  await H.page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 }); await wait(800);
  // (each language: the tab's texts against the English ones in their places)
  const texts = () => ev(() => { const L = [], walk = n => { for (const c of n.childNodes) { if (c.nodeType === 3) { const t = c.textContent.trim(); if (t) L.push(t); } else if (c.nodeType === 1 && c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE' && !c.hidden) { if (c.tagName === 'OPTGROUP') L.push('@' + c.label); walk(c); } } }; walk(document.querySelector('#workshop .wsBody') || document.querySelector('#workshop')); return L; });
  if (LANGS.length) { await ev(() => { I18N.set('en'); Workshop.pickTab('tyres'); }); await wait(1500); const EN = await texts();
    for (const l of LANGS) { await ev(l => { I18N.set(l); Workshop.pickTab('tyres'); }, l); await wait(1800); const X = await texts(); out.same[l] = X.length !== EN.length ? [`(${X.length} texts against ${EN.length})`] : [...new Set(X.filter((t, i) => t === EN[i] && /[A-Za-z]{3,}/.test(t)))]; if (l === 'ko') await H.page.screenshot({ path: path.join(OUT, 'ws64_ko.jpg'), type: 'jpeg', quality: 84 }); }
    await ev(() => I18N.set('en')); }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'ws64.json'), JSON.stringify(out, null, 1));
  for (const p of out.picks) console.log([p.body || '', (p.cls || '').slice(0, 30), (p.tyre || '').slice(0, 40), JSON.stringify(p.size), p.blanket, p.back, p.over, (p.rows[0] || '').slice(-190)].join(' | '));
  console.log('rubber groups', JSON.stringify(out.rubGroups).slice(0, 600)); console.log('phone over', out.phoneOver, 'errors', JSON.stringify(out.errors)); for (const l in out.same) console.log(l, out.same[l].length, JSON.stringify(out.same[l]).slice(0, 1500));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
