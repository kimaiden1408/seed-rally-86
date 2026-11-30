// Round 61: each axle's wheels rolling at the road's speed on tyres of their own, front and rear of different sizes -
// a car held at a steady speed along the stage by the game's crew driver's steering (its throttle held to the speed
// here), and for each axle the wheels' tread speed (omega times the axle's radius) against the car's; on four-wheel
// drive, the centre coupling's slip (the two axles' speeds through their final drives) and the torque it carries.
// node harness/ty61roll.js [pack] [out.json]   env PAGE, KMH (default 80)
const L = require('./lib46'), fs = require('fs'), path = require('path');
const A = (con, W, AR, rim, rw, pat, td, rub, whl) => [con, W, AR, rim, rw, pat, td, rub, whl].join(',');
const LIST = [
  ['4WD viscous centre: rally sets', null, null, 'halberd_x4'],
  ['4WD viscous centre: F1 2017-21, 672 / 672 mm', A('race', 305, 56, 13, 12, 'slick', 3.5, 'slkM', 'forgedmg'), A('race', 405, 42, 13, 13.75, 'slick', 3.5, 'slkM', 'forgedmg'), 'halberd_x4'],
  ['4WD viscous centre: GT3, 679 / 711 mm', A('race', 300, 37, 18, 12.5, 'slick', 4, 'slkM', 'forged'), A('race', 310, 41, 18, 13, 'slick', 4, 'slkM', 'forged'), 'halberd_x4'],
  ['4WD viscous centre: 1975 F1, 510 / 660 mm', A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), A('xply', 410, 40, 13, 18, 'slick', 4, 'race70', 'castmg'), 'halberd_x4'],
  ['4WD 50:50: 1975 F1, 510 / 660 mm', A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), A('xply', 410, 40, 13, 18, 'slick', 4, 'race70', 'castmg'), 'ardent_5t'],
  ['rear drive: 1975 F1, 510 / 660 mm', A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), A('xply', 410, 40, 13, 18, 'slick', 4, 'race70', 'castmg'), 'carrack_24'],
  ['front drive: road 225/45 R17 front, 1970s radial rear', A('radS', 225, 45, 17, 7.5, 'road', 8, 'road', 'cast'), A('radT', 165, 80, 13, 4.5, 'road', 8, 'syn', 'steel'), null]
];
(async () => {
  const pack = process.argv[2] || 'inje', PAGE = process.env.PAGE || 'work/site61/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof ty61Code === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = [];
  for (const [name, f, r, body] of LIST) {
    const R = await H.page.evaluate((txt, name, f, r, body, kmh) => {
      COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      // (a front-drive body for the last: the first in the entry list driven by its front wheels alone)
      const bd = body || (CARS.find(S => S.fs >= 0.999 && S.cls !== 'SP') || CARS[0]).id;
      const S0 = cuBody(bd), B = cuStockBuild(S0); B.name = 'Roll test'; B.tyd = f ? ty61Code([ty61Axle(f), ty61Axle(r || f)]) : '';
      const S = cuRegister('cu_r61' + Math.floor(Math.random() * 1e6), B), env = { surface: T.surface, air: 20, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false };
      const su = setupRec(S, env), E = setupSpec(S, su, env), dt = STAGE_AI.dt, RX = E.tyRAx || [wheelOf(E).R, wheelOf(E).R];
      resetStones(T); const a = StageAI.make(T, E, { pace: 0.5, aggr: 0.2, err: 0 }, 'real', mulberry32(61)), c = a.c; a.ev = []; a.pace = 0.5; let thinkT = 0;
      const Rref = E.fs > 0 && E.fs < 1 ? E.fs * RX[0] + (1 - E.fs) * RX[1] : null, gF = Rref ? RX[0] / Rref : 1, gR = Rref ? RX[1] / Rref : 1, vT = kmh / 3.6, S1 = [];
      while (a.t < 150) {
        const I = StageAI.drive(a, dt), sp = Math.hypot(c.u, c.v); I.throttle = clamp((vT - sp) * 0.6, 0, 0.7); I.brake = sp > vT + 2 ? clamp((sp - vT - 2) * 0.2, 0, 0.5) : 0; I.handbrake = false;
        const I2 = driveHelp(c, E, I, a.H, dt, a.A); stepCar(c, E, I2, dt, T, {}); c.ev.length = 0; a.t += dt; if ((thinkT -= dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); }
        const L0 = locate(T, c.x, c.z, c.hint | 0);
        if (a.t > 20 && Math.abs(sp - vT) < 1.5 && Math.abs(c.r || 0) < 0.02 && Math.abs(L0.lat) < L0.w / 2 - 0.3 && Math.round(a.t * 240) % 12 === 0) {
          const w = c.w, ws = (w[0].omega + w[1].omega + w[2].omega + w[3].omega) / 4, dC = (gF * (w[0].omega + w[1].omega) - gR * (w[2].omega + w[3].omega)) / 2;
          S1.push([(w[0].omega + w[1].omega) / 2 * RX[0] / sp, (w[2].omega + w[3].omega) / 2 * RX[1] / sp, dC / Math.max(1, gF * (w[0].omega + w[1].omega) / 2), Math.abs((c.dfT || [0, 0, 0])[2])]); }
        if (c.dmg && c.dmg.dead) break; }
      const av = k => S1.length ? S1.reduce((s, x) => s + x[k], 0) / S1.length : null, r4 = v => v == null ? null : Math.round(v * 10000) / 10000;
      return { name, body: bd, fs: E.fs, centre: (E.diff && E.diff.c) ? (E.diff.c.kind || E.diff.c.type || JSON.stringify(E.diff.c).slice(0, 40)) : null, radii: RX, gA: [r4(gF), r4(gR)], samples: S1.length,
        roll: [r4(av(0)), r4(av(1))], centreSlip: r4(av(2)), centreNm: S1.length ? Math.round(av(3)) : null, centreHeat: c.dfE ? Math.round(c.dfE[1]) : null, t: Math.round(a.t) };
    }, txt, name, f, r, body, +(process.env.KMH || 80));
    out.push(R); console.log(JSON.stringify(R)); }
  const errors = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errors.slice(0, 4)));
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ runs: out, errors }, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
