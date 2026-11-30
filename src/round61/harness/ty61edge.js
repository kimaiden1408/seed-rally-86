// Round 61: designs at the ends of what the Workshop allows, driven by the game's crew driver for a minute on a real
// course (and the car let stand on them first): the biggest tyre it can make (420 mm wide, 110% profile, on a 24 in rim -
// 1.5 m across), the smallest (75 mm, 20%, on 10 in), the narrowest and the widest on a car's own size, and mixed ones;
// for each, anything not a number, the body's height at rest against the rally sets', each axle's radius and rolling.
// node harness/ty61edge.js [pack] [out.json]   env PAGE
const L = require('./lib46'), fs = require('fs'), path = require('path');
const A = (con, W, AR, rim, rw, pat, td, rub, whl) => [con, W, AR, rim, rw, pat, td, rub, whl].join(',');
const LIST = [
  ['rally sets', null, null, 'carrack_24'],
  ['biggest: 420/110 R24 all round', A('radS', 420, 110, 24, 18, 'mt', 15, 'road', 'steel'), null, 'carrack_24'],
  ['smallest: 75/20 R10 all round', A('race', 75, 20, 10, 3, 'slick', 0.5, 'slkS', 'carbon'), null, 'carrack_24'],
  ['narrowest on the body\'s size: 75/100 R15', A('canvas', 75, 100, 15, 1.75, 'smooth', 20, 'nat', 'wood'), null, 'carrack_24'],
  ['widest on the body\'s size: 420/25 R18', A('race', 420, 25, 18, 18, 'slick', 3, 'slkH', 'forgedmg'), null, 'carrack_24'],
  ['tiny front, biggest rear', A('race', 75, 20, 10, 3, 'slick', 0.5, 'slkS', 'carbon'), A('radS', 420, 110, 24, 18, 'mt', 15, 'road', 'steel'), 'carrack_24'],
  ['4WD, tiny front, biggest rear', A('race', 75, 20, 10, 3, 'slick', 0.5, 'slkS', 'carbon'), A('radS', 420, 110, 24, 18, 'mt', 15, 'road', 'steel'), 'ardent_5t'],
  ['4WD, veteran', A('canvas', 75, 100, 24, 1.75, 'smooth', 6, 'nat', 'wood'), A('canvas', 90, 100, 23, 2, 'smooth', 6, 'nat', 'wood'), 'halberd_x4']
];
(async () => {
  const pack = process.argv[2] || 'inje', PAGE = process.env.PAGE || 'work/site61/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof ty61Code === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = [];
  for (const [name, f, r, body] of LIST) {
    const R = await H.page.evaluate((txt, name, f, r, body) => {
      COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const S0 = cuBody(body), B = cuStockBuild(S0); B.name = 'Edge test'; B.tyd = f ? ty61Code([ty61Axle(f), ty61Axle(r || f)]) : '';
      const S = cuRegister('cu_e61' + Math.floor(Math.random() * 1e6), B); if (!S) return { name, err: 'no build' };
      const env = stageEnv(T), E = setupSpec(S, setupFor(S, env), env), RX = E.tyRAx || [wheelOf(E).R, wheelOf(E).R];
      // (at rest: the body's height over the road)
      const c0 = makeCar(E, T, T.startIdx); for (let i = 0; i < 240 * 3; i++) stepCar(c0, E, { throttle: 0, brake: 1, steer: 0, handbrake: false }, 1 / 240, T, { hold: true });
      const rest = +(c0.y - (groundY(T, c0.x, c0.z) || 0)).toFixed(3);
      // (a minute at the crew driver's pace)
      resetStones(T); const a = StageAI.make(T, E, { pace: 0.85, aggr: 0.3, err: 0 }, 'real', mulberry32(7)), c = a.c; a.ev = []; a.pace = 0.85; let thinkT = 0, nan = 0, vmax = 0, roll = [];
      while (a.t < 60) { const I = StageAI.drive(a, STAGE_AI.dt), I2 = driveHelp(c, E, I, a.H, STAGE_AI.dt, a.A); stepCar(c, E, I2, STAGE_AI.dt, T, {}); c.ev.length = 0; a.t += STAGE_AI.dt; if ((thinkT -= STAGE_AI.dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); }
        const sp = Math.hypot(c.u, c.v); vmax = Math.max(vmax, sp);
        if (!isFinite(c.x) || !isFinite(c.y) || !isFinite(c.u) || c.w.some(w => !isFinite(w.omega))) { nan++; break; }
        if (sp > 15 && Math.abs(c.r || 0) < 0.02 && Math.round(a.t * 240) % 24 === 0) roll.push([c.w[0].omega * RX[0] / sp, c.w[2].omega * RX[1] / sp]);
        if (c.dmg && c.dmg.dead) break; }
      const av = k => roll.length ? +(roll.reduce((s, x) => s + x[k], 0) / roll.length).toFixed(3) : null;
      return { name, body, dims: E.tyreSize, R: RX.map(v => +v.toFixed(3)), sheetKg: (E.tySh || []).map(h => +h.mass.toFixed(1)), rest, t: +a.t.toFixed(1), km: +((c.hint - T.startIdx) * STEP / 1000).toFixed(2), vmaxKmh: Math.round(vmax * 3.6), rec: a.rec, nan, roll: [av(0), av(1)], tread: c.tyre.map(q => Math.round(q.T)), damage: (c.dmg.news || []).slice(0, 4) };
    }, txt, name, f, r, body);
    out.push(R); console.log(JSON.stringify(R)); }
  const errors = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errors.slice(0, 4)));
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ runs: out, errors }, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
