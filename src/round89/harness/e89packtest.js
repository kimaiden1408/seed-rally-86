// Round 89: the artifact's Earth - its page as the artifact has it (no map servers within reach: every request to another
// host refused), a packed place (env PLACE: tokyo, alps, turini) opened from the Earth's own picker as a player would,
// then a probe (an async function body given T); env SHOT: a picture after it
const L = require('./lib89'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, PROBE] = process.argv.slice(2);
  const H = await L.open(PAGE, { w: +(process.env.W || 960), h: +(process.env.H || 540), net: false }), page = H.page; const refused = [];
  page.on('requestfailed', q => { const u = q.url(); if (!u.startsWith('http://127.0.0.1')) refused.push(u.slice(0, 90)); });
  await page.waitForFunction(() => typeof EARTH === 'object' && typeof E89UI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(600);
  await page.evaluate(() => { const r0 = renderer.render.bind(renderer); renderer.render = (sc, c) => { const o = window.__co; if (o && c === camera) { c.position.set(o.p[0], o.p[1], o.p[2]); c.lookAt(o.l[0], o.l[1], o.l[2]); c.updateMatrixWorld(); } r0(sc, c); }; }); // (a camera of a probe's own: window.__co)
  const r0 = await page.evaluate(async (id, lv) => { Gfx.pref = lv; Gfx.level = lv; COND.time = window._time || 'midday'; COND.wx = 'clear'; if (G.state !== 'menu') toMenu(); const t0 = performance.now();
    E89UI.open(); const btn = [...document.querySelectorAll('#emPlaces button')], P = E89_PLACES.find(p => p.id === id), b = btn.find(x => x.textContent === P.name); if (!b) return { err: 'no button', names: btn.map(x => x.textContent) }; b.click();
    const shown = { packed: EARTH.packed(), canvasHidden: getComputedStyle(document.getElementById('emCv')).display === 'none', places: btn.map(x => x.textContent), say: document.getElementById('emSay').textContent };
    document.getElementById('emDrive').click(); for (let k = 0; k < 2400 && !(G.state === 'run' && EARTH.ready); k++) await new Promise(r => setTimeout(r, 100));
    return { shown, state: G.state, ready: EARTH.ready, ms: Math.round(performance.now() - t0), spot: EARTH.spot, err: EARTH.err, say: document.getElementById('emSay').textContent, mapOpen: !document.getElementById('earthMap').hidden }; }, process.env.PLACE || 'alps', process.env.LV || 'high');
  console.log('open', JSON.stringify(r0));
  if (PROBE && r0.state === 'run') { if (process.env.PRE) await page.evaluate(fs.readFileSync(process.env.PRE, 'utf8')); const r = await page.evaluate(async src => { const T = G.T; return await (new (Object.getPrototypeOf(async function () {}).constructor)('T', src))(T); }, fs.readFileSync(PROBE, 'utf8')).catch(e => 'probe error: ' + e.message); console.log(typeof r === 'string' ? r : JSON.stringify(r)); }
  if (process.env.SHOT) { await sleep(+(process.env.WAIT || 1500)); await page.screenshot({ path: process.env.SHOT }); console.log('shot', process.env.SHOT); }
  console.log('refused', refused.length, JSON.stringify([...new Set(refused.map(u => u.split('/').slice(0, 3).join('/')))]), 'errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
