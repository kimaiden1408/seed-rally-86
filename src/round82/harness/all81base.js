// Round 82: every real course built in one session (offline, the build's own packs): its planting (the woods' trees, the
// map's own trees, rows, orchards, vineyards), its signs by kind (mapped, hung on ways, and those the road tags put),
// the stage's build time, the page's errors; a picture at a point of each where asked. usage: node harness/all82.js PAGE OUT.json [names] [shotFrac]
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const PAGE = process.argv[2], OUT = process.argv[3], DIR = path.join(path.dirname(PAGE), 'real');
  const names = (process.argv[4] || fs.readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).join(',')).split(',').filter(Boolean), shot = process.argv[5] ? +process.argv[5] : null;
  const H = await L.open(PAGE, { w: 960, h: 540, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(1500);
  await page.evaluate(GFX => { Gfx.pref = GFX; Gfx.level = GFX; const W = window.__a82 = {}; const wrap = (n) => { const o = window[n]; if (typeof o !== 'function') return; window[n] = function (...a) { const t = performance.now(); const r = o.apply(this, a); W[n] = { ms: Math.round(performance.now() - t), r }; return r; }; };
    ['plantStage', 'farWoods', 'flushPlants', 'rwLines', 'rw59Signs', 'buildStage'].forEach(wrap); }, process.env.GFX || 'high');
  const res = {};
  for (const name of names) {
    const raw = fs.readFileSync(path.join(DIR, name + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8'), n0 = H.errors.length;
    try {
      await page.evaluate(txt => { for (const k in window.__a82) delete window.__a82[k]; if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo') || CARS[0]); startRun(); }, txt);
      await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 240000 }); await sleep(1200);
      const r = await page.evaluate(() => { const W = window.__a82, T = G.T; let colT = 0; for (const a of T.colAt || []) if (a) for (const o of a) if (o.kind === 'tree') colT++;
        return { cc: T.real && T.real.cc, n: T.pts.length, trees: W.plantStage && W.plantStage.r.trees, plantMs: W.plantStage && W.plantStage.ms, far: W.farWoods && W.farWoods.r.stands, inst: W.flushPlants && W.flushPlants.r, map: W.rwLines && W.rwLines.r.r82, signs: (W.rw59Signs && W.rw59Signs.r) || null, buildMs: W.buildStage && W.buildStage.ms, colT,
          data: { vg: (T.real.vg || []).length, tr: (T.real.tr || []).length, trw: (T.real.trw || []).length, sg: (T.real.sg || []).length } }; });
      if (shot != null) { await page.evaluate(async f => { const i = Math.round(G.T.pts.length * f); placeCar(i); G.camMode = 0; G.car.u = 0; await new Promise(z => setTimeout(z, 1800)); }, shot); await page.screenshot({ path: OUT.replace(/\.json$/, '_' + name + '.png') }); }
      r.errors = H.errors.slice(n0).filter(e => !/WebSocket/.test(e)).slice(0, 3); res[name] = r;
      console.log(name.padEnd(26), JSON.stringify(r).slice(0, 600));
    } catch (e) { res[name] = { fail: String(e).slice(0, 200) }; console.log(name, 'FAIL', String(e).slice(0, 200)); }
  }
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
