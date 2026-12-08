// Round 82: what a real course's trees and signs come to as the game builds them: the planting's counts (plantStage,
// farWoods, rwLines, the signs), the instances flushed, the stage's build time; then the car put at spots along the
// course, the chase view, the frame's draw calls and triangles, a picture of each.
// usage: node harness/veg82.js PAGE PACK OUTPREFIX [fractions comma-separated] [view]
const L = require('./lib46'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const PAGE = process.argv[2], pack = process.argv[3], OUT = process.argv[4], fr = (process.argv[5] || '0.1,0.35,0.6,0.85').split(',').map(Number), view = +(process.argv[6] || 0);
  const GFX = process.env.GFX || '';
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(1500);
  const raw = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? require('zlib').gunzipSync(raw) : raw).toString('utf8');
  const info = await page.evaluate(async (txt, GFX) => {
    const W = window.__v82 = { };
    if (GFX && typeof Gfx === 'object') { Gfx.pref = GFX; Gfx.level = GFX; }
    const wrap = (name, f) => { const o = window[name]; if (typeof o !== 'function') return; window[name] = function (...a) { const t = performance.now(); const r = o.apply(this, a); (W[name] || (W[name] = [])).push({ ms: +(performance.now() - t).toFixed(1), r: f ? f(r) : r }); return r; }; };
    wrap('plantStage', r => r); wrap('farWoods', r => r); wrap('flushPlants', r => r); wrap('rwLines', r => r); wrap('rwScenery59', r => r); wrap('rw59Signs', r => r); wrap('rw82Signs', r => r);
    wrap('buildStage', () => null);
    if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear';
    const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    const S = CARS.find(q => q.id === 'katana_evo') || CARS[0]; pickCar(S); startRun();
    return { n: G.T.pts.length, gfx: typeof Gfx === 'object' ? Gfx.level : null };
  }, txt, GFX);
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 240000 });
  await sleep(2500);
  const W = await page.evaluate(() => { const W = window.__v82; const T = G.T; let colT = 0; for (const a of T.colAt || []) if (a) for (const o of a) if (o.kind === 'tree') colT++;
    return Object.assign({}, W, { signs82: T.rwSigns82 || null, colTrees: colT, rwStats: T.rwStats ? { scn: T.rwStats.scn, signs59: T.rwStats.signs59 } : null, veg: T.veg82 || null }); });
  console.log('stage', pack, JSON.stringify(info), JSON.stringify({ plant: W.plantStage, far: W.farWoods, flush: W.flushPlants, lines: W.rwLines, signs: W.rw82Signs, signs82: W.signs82, build: W.buildStage && W.buildStage.map(b => b.ms), colTrees: W.colTrees, veg: W.veg }));
  const shots = [];
  for (const f of fr) {
    const r = await page.evaluate(async (f, view) => { const N = G.T.pts.length, i = Math.round(N * f); placeCar(i); G.camMode = view; G.car.u = 0; await new Promise(z => setTimeout(z, 2500));
      renderer.info.reset && renderer.info.reset(); await new Promise(z => requestAnimationFrame(() => requestAnimationFrame(z))); const ri = renderer.info.render;
      return { i, calls: ri.calls, tris: ri.triangles, set: G.T.pts[i].set || null }; }, f, view);
    const file = OUT + '_' + Math.round(f * 100) + '.png'; await page.screenshot({ path: file }); r.file = file; shots.push(r); console.log('shot', JSON.stringify(r));
  }
  fs.writeFileSync(OUT + '.json', JSON.stringify({ info, W, shots }));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
