// Round 63: the Workshop on the single-seater as a player sees it - its tabs (the ones that do not apply hidden), each
// class made in one step with the car drawn, the tabs of its own, free builds by the controls themselves (segments and
// sliders), a build saved and its code read back; on a desktop and a phone's screen; and in each language, the texts
// of every tab still as in English. Pictures to OUT.
// node harness/ws63.js [PAGE] [OUT] [quick]
const { open } = require('./lib'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site63/index.html', OUT = process.argv[3] || 'work/r63/pics', QUICK = process.argv[4] === 'quick';
  fs.mkdirSync(OUT, { recursive: true });
  const H = await open(PAGE, { w: 1280, h: 800 }); await H.page.waitForFunction(() => typeof Gfx !== 'undefined' && typeof Workshop !== 'undefined' && typeof I18N !== 'undefined' && typeof fm63Class === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 3000));
  const ev = (f, ...a) => H.page.evaluate(f, ...a), wait = ms => new Promise(r => setTimeout(r, ms));
  const snap = async (name, view) => { await ev(v => { Workshop.goal = v || { yaw: 1.2, pitch: 0.16, zoom: 0.95 }; Workshop.idle = 0; }, view || null); await wait(1700); await H.page.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 82 }); };
  const out = { classes: {}, tabs: {}, same: {} };
  await ev(() => { Gfx.level = 'high'; I18N.set('en'); Workshop.open({ body: 'ballista_v10' }); }); await wait(2500);
  const tabs = () => ev(() => [...document.querySelectorAll('#workshop .wsTabs button')].map(b => [b.id.replace('wsTab_', ''), b.hidden, b.textContent]));
  out.tabList = await tabs(); const TABS = out.tabList.filter(t => !t[1]).map(t => t[0]);
  const texts = () => ev(() => { const L = [], walk = n => { for (const c of n.childNodes) { if (c.nodeType === 3) { const t = c.textContent.trim(); if (t) L.push(t); } else if (c.nodeType === 1 && c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE' && !c.hidden) { for (const a of ['aria-label', 'title']) if (c.hasAttribute(a)) L.push('@' + c.getAttribute(a)); walk(c); } } };
    walk(document.querySelector('#workshop')); return L; });
  const figs = () => ev(() => { const S = Workshop.S; return { mass: Math.round(S.mass), aero: S.aero.map(v => +v.toFixed(3)), wb: S.wb, track: S.track, tyres: S.tyreSize, fm: S.fm && { fw: S.fm.fw, rw: S.fm.rw, floor: S.fm.floor, susp: S.fm.susp, brk: S.fm.brk, dash: S.fm.dash }, head: (document.querySelector('#workshop .wsFigs') || { textContent: '' }).textContent.slice(0, 300) }; });
  const cls = async (i) => { await ev(() => Workshop.pickTab('body')); await wait(700); await ev(i => { const b = document.querySelector('#workshop .fm63Cls').querySelectorAll('button')[i]; b.click(); }, i); await wait(2600); };
  // (each class by its button, the car as it then stands, its tabs)
  const names = ['gp', 'f3000', 'f3', 'ff', 'vee'];
  for (let i = QUICK ? 3 : 0; i < (QUICK ? 4 : 5); i++) { await cls(i); await snap('ws63_' + names[i]); out.classes[names[i]] = Object.assign(await figs(), { pressed: await ev(() => [...document.querySelector('#workshop .fm63Cls').querySelectorAll('button')].map(b => b.getAttribute('aria-pressed'))) });
    for (const t of ['aero', 'chassis', 'engine', 'drive', 'tyres']) { await ev(t => Workshop.pickTab(t), t); await wait(1200); if ((i === 0 || i === 3) && !QUICK) await snap(`ws63_${names[i]}_${t}`); out.tabs[names[i] + '_' + t] = await ev(() => [...document.querySelectorAll('#workshop .wsRow')].length); } }
  // (a build of one's own by the controls: from the Formula Ford, four-wheel drive, a ground-effect floor, a rear wing set high and wide)
  await cls(3);
  const segc = async (k, v) => ev((k, v) => { const e = [...document.querySelectorAll(`#workshop [data-k="${k}"]`)]; const b = e.flatMap(x => x.tagName === 'BUTTON' ? [x] : [...x.querySelectorAll('button')]).find((b, i) => typeof v === 'number' ? i === v : b.textContent === v); if (b) { b.click(); return true; } return e.length ? 'no button ' + e[0].outerHTML.slice(0, 200) : 'no control'; }, k, v);
  const slide = async (k, v) => ev((k, v) => { const e = document.querySelector(`#workshop input[data-k="${k}"]`); if (!e) return 'no slider'; e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return +e.value; }, k, v);
  out.free = [];
  await ev(() => Workshop.pickTab('aero')); await wait(900); out.free.push(await segc('fmRW', 'Grand Prix')); await wait(900); out.free.push(await slide('fmRWh', 1200), await slide('fmRWs', 180)); await wait(600); out.free.push(await segc('fmFloor', 'Ground effect')); await wait(900);
  await ev(() => Workshop.pickTab('chassis')); await wait(900); out.free.push(await slide('fmWb', 330), await slide('fmRhF', 120), await slide('fmRhR', 120)); await wait(600);
  await ev(() => Workshop.pickTab('drive')); await wait(900); out.free.push(await segc('drive', 2)); await wait(1500);
  out.freeB = await ev(() => { const B = Workshop.B; return { fmRW: B.fmRW, fmRWh: B.fmRWh, fmRWs: B.fmRWs, fmFloor: B.fmFloor, fmWb: B.fmWb, fmRhF: B.fmRhF, drive: B.drive }; }); out.freeS = await figs(); await snap('ws63_free');
  // (saved to the garage, its code read back as the same build)
  out.save = await ev(() => { const B = Object.assign({}, Workshop.B, { name: 'Test special' }), code = cuCode(B), back = cuDecode(code); return { len: code.length, same: !!back && cuCode(back) === code, reg: !!cuRegister('cu_ws63x', B, true) }; });
  // (a phone's screen)
  if (!QUICK) { await H.page.setViewport({ width: 780, height: 360, deviceScaleFactor: 2 }); await wait(1500); for (const t of ['body', 'aero', 'chassis']) { await ev(t => Workshop.pickTab(t), t); await wait(1300); await H.page.screenshot({ path: path.join(OUT, `ws63_phone_${t}.jpg`), type: 'jpeg', quality: 82 }); }
    out.phone = await ev(() => { const w = document.querySelector('#workshop'), r = w.getBoundingClientRect(); return { w: innerWidth, h: innerHeight, over: [...w.querySelectorAll('.wsRow, .wsBodyBtn')].filter(e => { const q = e.getBoundingClientRect(); return q.right > innerWidth + 1 || q.left < -1; }).length }; });
    await H.page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 }); await wait(1000); }
  // (in each language, every tab: the texts still as in English)
  if (QUICK) { out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8); console.log(JSON.stringify({ free: out.free, freeB: out.freeB, freeS: out.freeS, save: out.save, errors: out.errors }, null, 1)); await H.close(); process.exit(0); }
  await cls(0); const EN = {}; for (const t of TABS) { await ev(t => { I18N.set('en'); Workshop.pickTab(t); }, t); await wait(900); EN[t] = await texts(); }
  // (the other choices' hints too: each class's own tabs)
  const EN2 = {}; for (const i of [1, 3, 4]) { await cls(i); for (const t of ['aero', 'chassis', 'engine', 'drive', 'body']) { await ev(t => Workshop.pickTab(t), t); await wait(700); EN2[i + t] = await texts(); } }
  for (const l of QUICK ? [] : ['ko', 'ja', 'zh', 'es', 'fr', 'de']) { const same = new Set();
    await ev(() => I18N.set('en')); await cls(0); await ev(l => I18N.set(l), l);
    for (const t of TABS) { await ev(t => Workshop.pickTab(t), t); await wait(900); const X = await texts(); if (X.length !== EN[t].length) same.add(`(${t}: ${X.length} texts against ${EN[t].length})`); else X.forEach((x, i) => { if (x === EN[t][i] && /[A-Za-z]{3,}/.test(x)) same.add(x); }); if (l === 'ko' && (t === 'aero' || t === 'chassis' || t === 'body')) await snap('ws63_ko_' + t); }
    for (const i of [1, 3, 4]) { await ev(() => I18N.set('en')); await cls(i); await ev(l => I18N.set(l), l); for (const t of ['aero', 'chassis', 'engine', 'drive', 'body']) { await ev(t => Workshop.pickTab(t), t); await wait(700); const X = await texts(), E = EN2[i + t]; if (X.length !== E.length) same.add(`(${i}${t}: ${X.length} texts against ${E.length})`); else X.forEach((x, k) => { if (x === E[k] && /[A-Za-z]{3,}/.test(x)) same.add(x); }); } }
    out.same[l] = [...same]; }
  await ev(() => I18N.set('en'));
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'ws63.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify({ tabList: out.tabList, classes: out.classes, tabs: out.tabs, free: out.free, freeB: out.freeB, freeS: out.freeS, save: out.save, phone: out.phone, same_ko: out.same.ko, errors: out.errors }, null, 1).slice(0, 9000)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
