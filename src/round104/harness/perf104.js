// Round 104: the game's own performance analyser (Perf) run over modes and settings, a report of each run written.
// usage: node harness/perf104.js PAGE OUTDIR scenario [scenario ...]
//   scenario: seed:N | pack:NAME (a real course in PAGE's real/) | earth:NAME:LAT:LON (from the harness's map cache)
//   env: LV (settings, comma-separated; vlow,high), SECS (the drive, 30), TOP (kinds timed by leaving them out, 10; 0: none),
//        W, H (the window, 960x540), CAR (a car's id), DRIVE=0 (the car left at the start: the same view on each setting)
const L = require('./lib89'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, OUT, ...SC] = process.argv.slice(2), DIR = path.join(path.dirname(PAGE), 'real'), LVS = (process.env.LV || 'vlow,high').split(','), SECS = +(process.env.SECS || 30), TOP = +(process.env.TOP == null ? 10 : process.env.TOP);
  fs.mkdirSync(OUT, { recursive: true }); const all = [];
  for (const sc of SC) {
    const [kind, a, b, c] = sc.split(':'), earth = kind === 'earth';
    const H = await L.open(PAGE, { w: +(process.env.W || 960), h: +(process.env.H || 540), net: earth, offline: true }), page = H.page;
    await page.waitForFunction(() => typeof Perf === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 300000 }); await sleep(1500);
    let txt = null; if (kind === 'pack') { const raw = fs.readFileSync(path.join(DIR, a + '.json')); txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8'); }
    for (const lv of LVS) {
      const t0 = Date.now();
      const st = await page.evaluate(async (kind, a, b, c, txt, lv, car) => { if (G.state !== 'menu') toMenu(); Gfx.set(lv); COND.time = 'midday'; COND.wx = 'clear'; Perf.start(); Perf.loads.length = 0;
        try { if (kind === 'earth') { window.SR86_ARTIFACT = false; await EARTH.start(+b, +c, a, () => {}); }
          else if (kind === 'pack') { const T = rwStageOf(rwPackIn(txt)); rwUseStage(T); }
          else { FIRST.stage = false; COND.reg = ''; COND.sss = false; setSeed(String(a), { force: true }); }
          pickCar(CARS.find(q => q.id === car) || CARS.find(q => q.id === 'katana_evo') || CARS[0]); startRun(); return { ok: true }; } catch (e) { return { ok: false, err: String(e && e.stack || e).slice(0, 600) }; } }, kind, a, b, c, txt, lv, process.env.CAR || '');
      if (!st.ok) { console.log(sc, lv, 'failed to start', st.err); continue; }
      await page.waitForFunction(() => G.state === 'run', { timeout: 300000 }).catch(() => {});
      // (the Earth: its pieces round the start built before the drive, as a player waits for them)
      if (earth) await page.evaluate(async () => { const t0 = performance.now(); let calm = 0; while (performance.now() - t0 < 300000) { await new Promise(r => setTimeout(r, 500)); if (EARTH.ready && !EARTH.jobs.size && !(EARTH.e103Q || []).length) { if (++calm >= 8) return; } else calm = 0; } });
      await sleep(3000); const loadS = +((Date.now() - t0) / 1000).toFixed(1);
      const r = await page.evaluate(async (secs, top, drive) => { try { const r = await Perf.bench({ secs, ablate: top > 0, top, drive }); return { r, text: Perf.text(r) }; } catch (e) { return { err: String(e && e.stack || e) }; } }, SECS, TOP, process.env.DRIVE !== '0');
      if (r.err) { console.log(sc, lv, 'bench failed', r.err); continue; }
      r.r.loadS = loadS; const base = path.join(OUT, sc.replace(/[:.]/g, '_') + '_' + lv); fs.writeFileSync(base + '.json', JSON.stringify(r.r, null, 1)); fs.writeFileSync(base + '.txt', r.text + '\n');
      all.push({ sc, lv, r: r.r }); const R = r.r;
      console.log(`${sc} ${lv}: loaded ${loadS} s; ${R.fps} fps, own work ${R.cpu.p50} ms (p90 ${R.cpu.p90}), between ${R.interval && R.interval.p50} ms; ${R.draw.calls} calls ${R.draw.tris} tris; drove ${R.drove && R.drove.km} km ${R.drove && R.drove.err || ''}`);
      console.log('   kinds of work: ' + Object.entries(R.cats).sort((x, y) => y[1] - x[1]).map(([k, v]) => k + ' ' + v).join(', '));
      console.log('   top parts: ' + R.parts.filter(p => p.part !== 'frame').slice(0, 8).map(p => p.part + ' ' + p.self).join(', '));
      if (R.ablation) console.log('   left out (saves between frames / own work): ' + R.ablation.rows.map(w => w.k + ' ' + w.saves.iv + '/' + w.saves.cpu).join(', '));
    }
    const errs = H.errors.filter(e => !/WebSocket/.test(e)); if (errs.length) console.log('page errors', JSON.stringify(errs.slice(0, 4)));
    await H.close();
  }
  fs.writeFileSync(path.join(OUT, 'all.json'), JSON.stringify(all.map(x => ({ sc: x.sc, lv: x.lv, fps: x.r.fps, cpu: x.r.cpu, interval: x.r.interval, draw: x.r.draw, cats: x.r.cats, parts: x.r.parts.slice(0, 20), ablation: x.r.ablation, memory: x.r.memory, memTrend: x.r.memTrend && x.r.memTrend.perMin, longTasks: x.r.longTasks, drove: x.r.drove, loads: x.r.loads, env: x.r.env, loadS: x.r.loadS, scene: x.r.scene })), null, 1));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
