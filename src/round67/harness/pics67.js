// Round 67: pictures. The Real roads menu as a player sees it (all the kinds, one kind, in Korean), and the start of a
// few courses as the game lays them out: the car on its start line, seen from behind and above, looking down the road.
// node harness/pics67.js BUILD.html OUT [ids...]
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2], OUT = process.argv[3]; fs.mkdirSync(OUT, { recursive: true });
  const ids = process.argv.length > 4 ? process.argv.slice(4) : ['spa', 'nordschleife', 'stelvio', 'pikespeak'];
  const H = await L.open(PAGE, { w: 430, h: 900 });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const menu = async (cat, lang, file) => {
    await H.page.evaluate((cat, lang) => { I18N.set(lang, true); Rally.setMode('real'); RealUI.opt.cat = cat; RealUI.render(); }, cat, lang); await new Promise(r => setTimeout(r, 1500));
    await H.page.evaluate(() => { const e = $('#realCatRow'); if (e) e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); }); await new Promise(r => setTimeout(r, 600));
    await H.page.screenshot({ path: `${OUT}/${file}`, type: 'jpeg', quality: 85 }); };
  await menu('all', 'en', 'menu_all_en.jpg'); await menu('touge', 'en', 'menu_touge_en.jpg'); await menu('circuit', 'ko', 'menu_circuits_ko.jpg'); await menu('rally', 'ja', 'menu_rally_ja.jpg');
  await H.page.evaluate(() => I18N.set('en', true)); await H.page.setViewport({ width: 1180, height: 680 });
  for (const id of ids) {
    const r = await H.page.evaluate(async id => { if (G.state !== 'menu') toMenu(); Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); RealUI.busy = false;
      await RealUI.preset(RW_PRESETS.find(p => p.id === id)); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50));
      startRun(); return { state: G.state, start: G.T.startIdx }; }, id);
    await new Promise(z => setTimeout(z, 4000));
    const C = await H.page.evaluate(() => { const P = G.T.pts, a = P[G.T.startIdx], b = P[Math.min(P.length - 1, G.T.startIdx + 40)], c = G.car; return { x: c.x, z: c.z, y: c.yb, ax: a.x, az: a.z, bx: b.x, bz: b.z, h: a.h }; });
    const fx = Math.sin(C.h), fz = Math.cos(C.h);
    await shot(H.page, { x: C.ax - fx * 22, y: C.y + 9, z: C.az - fz * 22, tx: C.ax + fx * 30, ty: C.y, tz: C.az + fz * 30, fov: 50, nofog: 1 }, `${OUT}/start_${id}.jpg`);
    console.log(id, JSON.stringify(r));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
