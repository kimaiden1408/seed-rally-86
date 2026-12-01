// Round 66: the game's own stage driver (StageAI, as cool65's course mode) down seeded stages, each car with the parts'
// air and with the old sum: the stage time, the driver's recoveries (off the road and back), the top speed, the damage;
// in still air and in the weather's strong wind (the stage's own wind, as open as the road is to it, gusting).
// node harness/stage66.js OUT.json   env PAGE, CARS (JSON ids), SEEDS (JSON), WX (clear|windy|gale), PACE, SECS
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const OUT = process.argv[2] || 'work/r66/results/stage66.json', PAGE = process.env.PAGE || 'work/site66/index.html';
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof stepCar === 'function' && typeof StageAI !== 'undefined' && typeof generateStage === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const O = { cars: JSON.parse(process.env.CARS || '["ardent_5t","katana_4t","ketch_30"]'), seeds: JSON.parse(process.env.SEEDS || '["1","777"]'), wx: JSON.parse(process.env.WX || '["clear","windy"]'), pace: +(process.env.PACE || 0.9), secs: +(process.env.SECS || 420), modes: JSON.parse(process.env.MODES || '[true,false]') };
  const R = await H.page.evaluate((O) => {
    const out = { rows: [], errs: [] }, dt = 1 / 240, r1 = v => Math.round(v * 10) / 10;
    for (const seed of O.seeds) for (const wx of O.wx) { const T0 = generateStage(seed), T = dressRoad(T0, { time: 'midday', wx, wet: 0 }, REGIONS[T0.type.id] || REGIONS.fast, 12);
      for (const id of O.cars) for (const on of O.modes) { AE66.on = on; const S = CARS.find(q => q.id === id), row = { seed, wx, id, on, wind: T.windV ? r1(Math.hypot(T.windV[0], T.windV[1])) : 0 };
        try { resetStones(T); const R0 = mulberry32(61), a = StageAI.make(T, S, { pace: O.pace, aggr: 0.4, err: 0 }, 'real', R0), c = a.c; a.ev = []; a.pace = O.pace; let thinkT = 0, prI = T.startIdx, vmax = 0;
          const rnd = Math.random; let sd = 12345; Math.random = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
          try { while (a.t < O.secs) { const I = StageAI.drive(a, dt), I2 = driveHelp(c, S, I, a.H, dt, a.A); stepCar(c, S, I2, dt, T, {}); c.ev.length = 0; a.t += dt;
              if ((thinkT -= dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); } if (c.hint > prI && c.hint <= prI + 30) prI = c.hint; vmax = Math.max(vmax, Math.hypot(c.V[0], c.V[2]));
              if (!isFinite(c.x)) { row.err = 'nan at ' + a.t.toFixed(2); break; } if ((c.dmg && c.dmg.dead) || a.rec > STAGE_AI.maxRec || prI >= T.finishIdx) break; } }
          finally { Math.random = rnd; }
          row.done = prI >= T.finishIdx; row.t = r1(a.t); row.km = +((prI - T.startIdx) * STEP / 1000).toFixed(2); row.rec = a.rec; row.vmax = Math.round(vmax * 3.6); row.dmg = c.dmg ? { eng: +c.dmg.eng.toFixed(3), aero: +(c.dmg.aero || 0).toFixed(3), dents: c.dmg.dents.length, dead: c.dmg.dead || null } : null; }
        catch (e) { row.err = String(e && e.stack || e).slice(0, 300); }
        out.rows.push(row); } }
    AE66.on = true; return out; }, O);
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  for (const r of R.rows) console.log(JSON.stringify(r));
  console.log('errs', JSON.stringify(R.errs), 'page errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
