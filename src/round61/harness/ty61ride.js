// Round 61: the body's height over the road on tyres of different sizes - the car let settle at the start of a stage,
// standing, on the rally sets, on veteran tyres 760 mm across and on 1975 Formula One slicks (510 mm front, 660 mm rear);
// for each, each axle's radius, the body's height (its reference point over the road) and each corner's strut length,
// spring compression and load. node harness/ty61ride.js [PAGE]
const L = require('./lib46'), fs = require('fs');
(async () => { const H = await L.open(process.argv[2] || 'work/site61/index.html', { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof ty61Code === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(require('path').join(require('path').dirname(process.argv[2] || 'work/site61/index.html'), 'real', 'inje.json'), 'utf8');
  const R = await H.page.evaluate(txt => { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); const out = [];
    const A = (...a) => a.join(',');
    for (const [name, f, r] of [['rally', null, null], ['veteran 760 mm', A('canvas', 75, 100, 24, 1.75, 'smooth', 6, 'nat', 'wood'), A('canvas', 90, 100, 23, 2, 'smooth', 6, 'nat', 'wood')], ['1975 F1 510 / 660', A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), A('xply', 410, 40, 13, 17.75, 'slick', 4, 'race70', 'castmg')]]) {
      const S0 = cuBody('carrack_24'), B = cuStockBuild(S0); B.name = 'Ride test'; B.tyd = f ? ty61Code([ty61Axle(f), ty61Axle(r)]) : ''; const S = cuRegister('cu_ride' + out.length, B), env = stageEnv(T), E = setupSpec(S, setupFor(S, env), env);
      const c = makeCar(E, T, T.startIdx); for (let i = 0; i < 240 * 3; i++) { stepCar(c, E, { throttle: 0, brake: 1, steer: 0, handbrake: false }, 1 / 240, T, { hold: true }); }
      const g = groundY(T, c.x, c.z) || 0; out.push({ name, R: E.tyRAx || [wheelOf(E).R, wheelOf(E).R], y: +(c.y - g).toFixed(4), keys: Object.keys(c).filter(k => /^(h|yb|hy|z0|bodyY|by|lift|ride)/.test(k)), w: c.w.map(w => [+(w.L || 0).toFixed(4), +(w.comp || 0).toFixed(4), Math.round(w.Fz || 0)]) }); }
    return out; }, txt);
  console.log(JSON.stringify(R, null, 0)); await H.close(); process.exit(0); })().catch(e => { console.error(e); process.exit(1); });
