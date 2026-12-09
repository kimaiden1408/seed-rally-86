// Round 83 (from round 82's): a course made the way the map editor makes one, on the build given by PAGE (rwBuildPack, with the map fetched live through the harness's
// proxy), then driven: what its pack keeps of the map's plants and signs (rw82Extras), what the stage plants and signs,
// pictures along it. usage: node harness/editor82.js NAME KIND "lat,lon;lat,lon" [fractions]
const L = require('./lib50'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [name, kind, pts, frs] = process.argv.slice(2), wp = pts.split(';').map(s => s.split(',').map(Number)), fr = (frs || '0.25,0.5,0.75').split(',').map(Number);
  const H = await L.open(path.resolve(process.env.PAGE || path.join(__dirname, '../work/art83/index.html')), { w: 1280, h: 720, net: true }), page = H.page;
  await page.waitForFunction(() => typeof rwBuildPack === 'function' && typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  const out = await page.evaluate(async (wp, kind) => { const t0 = performance.now();
    try { const K = await rwBuildPack({ wp, kind, laps: 1 }, () => { }, 'en'); window._K = K;
      const sg = {}; for (const q of K.sg || []) sg[q.k] = (sg[q.k] || 0) + 1; const pts = {}; for (const q of K.pt || []) pts[q.k] = (pts[q.k] || 0) + 1;
      return { ok: true, ms: Math.round(performance.now() - t0), ptKeys: [...new Set((K.pt || []).flatMap(q => Object.keys(q)))].sort().join(','), nPt: (K.pt || []).length, nPw: (K.pw || []).length, wt: (K.wt || []).length, lm: (K.lm || []).length, name: K.name, cc: K.cc, len: K.len, vg: (K.vg || []).length, vgLeaf: (K.vg || []).filter(a => a.lt || a.cy).length, tr: (K.tr || []).length, trTagged: (K.tr || []).filter(t => t.g || t.h).length, trw: (K.trw || []).length, sg, pts, nt: Object.keys(K.nt || {}).length, ntSpeed: Object.values(K.nt || {}).filter(o => o.ms).length };
    } catch (e) { return { ok: false, err: String(e && e.stack || e).slice(0, 600) }; } }, wp, kind);
  console.log('built', JSON.stringify(out));
  if (out.ok) {
    const txt = await page.evaluate(() => rwPackOut(window._K)); fs.writeFileSync(path.join(__dirname, '../data83/built', name + '.json'), txt);
    await page.evaluate(() => { Gfx.pref = 'high'; Gfx.level = 'high'; if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(rwPackOut(window._K)), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo') || CARS[0]); startRun(); });
    await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 240000 }); await sleep(1500);
    const st = await page.evaluate(() => ({ signs: G.T.rwSigns82, n: G.T.pts.length }));
    console.log('stage', JSON.stringify(st));
    for (const f of fr) { await page.evaluate(async f => { placeCar(Math.round(G.T.pts.length * f)); G.camMode = 0; G.car.u = 0; await new Promise(z => setTimeout(z, 2000)); }, f); const file = path.join(__dirname, '../results/r83/editor_' + name + '_' + Math.round(f * 100) + '.png'); await page.screenshot({ path: file }); console.log('shot', file); }
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
