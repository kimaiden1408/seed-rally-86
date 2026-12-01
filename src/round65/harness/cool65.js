// Round 65: how hot each engine runs. Two ways, on the game's own physics (stepCar with its engine system):
//  plane: a level plane of dry tarmac (as fm63phys), the car held at each speed of a list for a while, the gearbox left
//    to its automatic shifts (or a gear given), then flat out; every 5 s its engine's temperature (coolant, or oil for
//    an air-cooled engine), revs, power and speed;
//  course: the game's own stage driver (StageAI, as fm62drive) on a real course for a lap or up to a time.
// node harness/cool65.js plane|course OUT.json   env PAGE, CARS (JSON list of {id, cls, b, tag}), PACK (course), AIR (C),
//   SECS (course: most seconds), PACE (course), PLAN (plane: JSON list of [km/h or 'max', seconds, gear or 0, full]; full 1: flat out, held at that speed as on a long climb)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const MODE = process.argv[2] || 'plane', OUT = process.argv[3] || 'work/r65/results/cool.json', PAGE = process.env.PAGE || 'work/site64/index.html';
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof StageAI !== 'undefined', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const PACK = process.env.PACK || (MODE === 'plane' ? 'gp' : 'spa'), txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', PACK + '.json'), 'utf8');
  const CARS = JSON.parse(process.env.CARS || '[{"id":"ketch_30"},{"id":"ballista_v10","cls":"vee","tag":"vee"},{"id":"ballista_v10"},{"id":"halberd_x4"}]');
  const O = { air: +(process.env.AIR || 25), secs: +(process.env.SECS || 600), pace: +(process.env.PACE || 0.94), plan: JSON.parse(process.env.PLAN || '[[60,240,0],[100,240,0],[140,240,0],["max",240,0]]') };
  const out = { mode: MODE, pack: PACK, air: O.air, runs: [] };
  for (const car of CARS) {
    const R = await H.page.evaluate((txt, car, O, MODE) => {
      COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); T.air = O.air;
      let S0 = CARS.find(q => q.id === car.id); if (car.cls || car.b) { let B = cuClean(cuStockBuild(S0)); if (car.cls) B = fm63Class(B, car.cls); if (car.b) B = cuClean(Object.assign({}, B, car.b)); S0 = cuRegister('cu_cool65' + (car.tag || 'x').replace(/[^a-z0-9]/g, ''), B, true); if (!S0) return { err: 'no build' }; }
      const env = MODE === 'plane' ? { surface: 'tarmac', air: O.air, wet: 0, lay: null, safari: false } : { surface: T.surface, air: O.air, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, su = setupRec(S0, env), S = setupSpec(S0, su, env), E = engLayout(S);
      const o = { tag: car.tag || car.id, name: S.name, cool: E.cool, pos: E.pos, Pmax: Math.round(E.Pmax / 1000), UA0: Math.round(E.UA0), Cc: E.Cc, red: S.redline, log: [], err: null };
      if (E.ac) o.cs = JSON.parse(JSON.stringify(E.ac)); o.tl = E.tl || null;
      const dt = 1 / 240, rd = (c, t, extra) => { const es = c.es || {}; return Object.assign({ t: Math.round(t), kmh: Math.round(Math.hypot(c.u, c.v) * 3.6), rpm: Math.round(c.rpm), gear: c.gear, Tc: +((es.Tc || 0).toFixed(1)), kW: Math.round((es.P || 0) / 1000), fan: es.fan ? 1 : 0, air: es.cAir != null ? +es.cAir.toFixed(3) : undefined, D: c.dmg ? +c.dmg.temp.toFixed(1) : null, eng: c.dmg ? +c.dmg.eng.toFixed(3) : null }, extra || {}); };
      let orig = null;
      try {
        if (MODE === 'plane') {
          const p0 = T.pts[T.startIdx + 5], Y0 = p0.y; orig = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, bodyCars, hedgeDrag, surfMix };
          let hold = 0; surfaceY = function () { return Y0; }; roadSurfY = function () { return Y0; }; barrierAt = () => null; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {};
          hedgeDrag = function (c2) { if (hold > 0) { const V = c2.V, sp = Math.hypot(V[0], V[2]); if (sp > hold) { V[0] *= hold / sp; V[2] *= hold / sp; } } };
          const sm0 = surfMix; surfMix = function (T2, surf, onR, dist, lat, w, MX, x, z) { return sm0(T2, 'tarmac', true, dist, 0, Math.max(w || 12, 12), MX, x, z, null); };
          const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('real'); initTyres(c, T, S, 0); c.psi = p0.h; c.u = 0;
          let t = 0, nextLog = 0, sumP = 0, nP = 0; const seg = [];
          for (const [v, secs, gear, full] of O.plan) { const s0 = { v, Tc0: c.es ? c.es.Tc : null, t0: t, full: full ? 1 : 0 }; let pk = 0; hold = full ? v / 3.6 : 0;
            for (let k = 0; k < secs / dt; k++) { const sp = Math.hypot(c.u, c.v), want = v === 'max' ? 1e9 : v / 3.6;
              const thr = v === 'max' || (full && sp > want - 3) ? 1 : clamp((want - sp) * 0.35 + 0.18, 0, 1), brk = !full && sp > want + 1.5 ? 0.25 : 0;
              stepCar(c, S, { steer: 0, throttle: thr, brake: brk, handbrake: false, auto: true }, dt, T, {}); t += dt;
              if (c.es) { sumP += c.es.P; nP++; pk = Math.max(pk, c.es.Tc); }
              if (t >= nextLog) { o.log.push(rd(c, t)); nextLog += 5; }
              if (!isFinite(c.u)) { o.err = 'nan'; break; } }
            s0.Tc1 = c.es ? +c.es.Tc.toFixed(1) : null; s0.peak = +pk.toFixed(1); s0.kmh = Math.round(Math.hypot(c.u, c.v) * 3.6); s0.rpm = Math.round(c.rpm); s0.gear = c.gear; s0.kW = Math.round(sumP / Math.max(1, nP) / 1000); sumP = 0; nP = 0; seg.push(s0); }
          o.seg = seg; o.dmg = { eng: +c.dmg.eng.toFixed(3), news: (c.dmg.news || []).slice(0, 6) };
        } else {
          resetStones(T); const R0 = mulberry32(61), a = StageAI.make(T, S, { pace: O.pace, aggr: 0.4, err: 0 }, 'real', R0), c = a.c; let thinkT = 0, nextLog = 0, prI = T.startIdx, sumV = 0, n = 0, hot = null, pk = 0;
          a.ev = []; a.pace = O.pace;
          while (a.t < O.secs) { const I = StageAI.drive(a, dt), I2 = driveHelp(c, S, I, a.H, dt, a.A); stepCar(c, S, I2, dt, T, {}); c.ev.length = 0; a.t += dt;
            if ((thinkT -= dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); }
            if (c.hint > prI && c.hint <= prI + 30) prI = c.hint; sumV += Math.hypot(c.u, c.v); n++;
            if (c.es) { pk = Math.max(pk, c.es.Tc); if (hot == null && c.dmg && c.dmg.temp > 112) hot = +a.t.toFixed(1); }
            if (a.t >= nextLog) { o.log.push(rd(c, a.t)); nextLog += 10; }
            if (!isFinite(c.x)) { o.err = 'nan at ' + a.t.toFixed(2) + ' hint ' + c.hint + ' u ' + c.u; break; } if ((c.dmg && c.dmg.dead) || a.rec > STAGE_AI.maxRec || prI >= T.finishIdx) break; }
          o.km = +((prI - T.startIdx) * STEP / 1000).toFixed(2); o.t = +a.t.toFixed(1); o.avgKmh = Math.round(sumV / Math.max(1, n) * 3.6); o.peak = +pk.toFixed(1); o.hot112 = hot; o.done = prI >= T.finishIdx;
          o.dmg = { eng: +c.dmg.eng.toFixed(3), news: (c.dmg.news || []).slice(0, 8), dead: c.dmg.dead || null };
        }
      } catch (e) { o.err = String(e && e.stack || e).slice(0, 500); }
      finally { if (orig) { surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; barrierAt = orig.barrierAt; edgeAt = orig.edgeAt; bodySolids = orig.bodySolids; bodyCars = orig.bodyCars; hedgeDrag = orig.hedgeDrag; surfMix = orig.surfMix; } }
      return o;
    }, txt, car, O, MODE);
    out.runs.push(R); console.log(JSON.stringify(Object.assign({}, R, { log: (R.log || []).filter((q, i) => i % 6 === 0) })).slice(0, 2400));
  }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6); console.log('errors', JSON.stringify(out.errors));
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(out, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
