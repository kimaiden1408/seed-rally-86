// Round 89: the Earth at a place (env LAT, LON, NAME): the Earth's stage started there as the place picker starts it
// (EARTH.start, then startRun), then a probe script run in the page - an async function body given T; what it returns is
// printed as JSON (a data:image/png string is written to env OUT). env OFF=1: answers from the harness's cache only.
// usage: node harness/e89probe.js PAGE probe.js
const L = require('./lib89'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, PROBE] = process.argv.slice(2);
  const H = await L.open(PAGE, { w: +(process.env.W || 960), h: +(process.env.H || 540), net: true, offline: !!process.env.OFF, log: !!process.env.LOG }), page = H.page;
  await page.waitForFunction(() => typeof EARTH === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(600); if (!process.env.PACKED) await page.evaluate(() => { window.SR86_ARTIFACT = false; });
  if (process.env.TIME) await page.evaluate(t => { window.__TIME = t; }, process.env.TIME);
  const b = await page.evaluate(async (lat, lon, name, lv) => { const t0 = performance.now(); Gfx.pref = lv; Gfx.level = lv; COND.time = window._time || (window.__TIME || 'midday'); COND.wx = window._wx || 'clear'; if (G.state !== 'menu') toMenu(); const P = [];
    const r0 = renderer.render.bind(renderer); renderer.render = (sc, c) => { const o = window.__co; if (o && c === camera) { c.position.set(o.p[0], o.p[1], o.p[2]); c.lookAt(o.l[0], o.l[1], o.l[2]); c.updateMatrixWorld(); } r0(sc, c); };
    try { const sp = await EARTH.start(lat, lon, name, (f, t) => P.push([+f.toFixed(2), t, Math.round(performance.now() - t0)])); pickCar(CARS[0]); startRun(); return { ok: true, ms: Math.round(performance.now() - t0), spot: sp, prog: P.filter((p, i) => i % 10 === 0 || p[0] >= 1), nodes: EARTH.nodes.size, tiles: EARTH.tiles.size, stats: EARTH.stats }; }
    catch (e) { return { ok: false, err: String(e && e.stack || e), prog: P.slice(-5) }; } }, +(process.env.LAT || 35.6467), +(process.env.LON || 139.6727), process.env.NAME || 'Test', process.env.LV || 'high');
  console.log('start', JSON.stringify(b));
  if (b.ok) {
    await page.waitForFunction(() => G.state === 'run', { timeout: 60000 }).catch(() => {}); await sleep(300);
    if (process.env.PRE) await page.evaluate(require('fs').readFileSync(process.env.PRE, 'utf8'));
    const r = await page.evaluate(async src => { const T = G.T; return await (new (Object.getPrototypeOf(async function () {}).constructor)('T', src))(T); }, fs.readFileSync(PROBE, 'utf8')).catch(e => 'probe error: ' + e.message);
    if (typeof r === 'string' && r.startsWith('data:image/') && process.env.OUT) { fs.writeFileSync(process.env.OUT, Buffer.from(r.slice(r.indexOf(',') + 1), 'base64')); console.log('picture', process.env.OUT); } else console.log(typeof r === 'string' ? r : JSON.stringify(r));
    if (process.env.SHOT) { await sleep(+(process.env.WAIT || 1500)); await page.screenshot({ path: process.env.SHOT }); console.log('shot', process.env.SHOT); }
  }
  console.log('net', JSON.stringify(L.stats), 'errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
