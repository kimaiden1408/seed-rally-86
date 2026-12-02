// Round 68: each class's driver in its own body - where his joints, hands and feet are (u ahead of the front axle, y,
// x) against the tub round them: the nose's inner width and height at his ankles, toes and knees, the cockpit's at his
// hips, elbows and shoulders; his helmet's top against the roll hoop's. node harness/fm68fit.js [PAGE]
const { open } = require('./lib'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2] || 'work/site68/index.html', H = await open(PAGE, { w: 800, h: 500 });
  await H.page.waitForFunction(() => typeof carFactory !== 'undefined' && typeof fm68BuildRig === 'function' && typeof CARS !== 'undefined', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1200));
  const R = await H.page.evaluate(() => {
    const S0 = CARS.find(s => s.id === 'ballista_v10'), out = {};
    for (const cls of ['f3000', 'f3', 'ff', 'vee']) { const B = fm63Class(cuClean(cuStockBuild(S0)), cls), S = cuRegister('cu_fit68', B); const m = buildCarMesh(S, false, false), K = FM68[cls], aF = S.wb * (1 - S.wf), CR = m.crewRig.R, J = CR.J.D, r3 = v => Math.round(v * 1000) / 1000;
      const at = p => p ? [r3(p[0]), r3(p[1]), r3(p[2] - aF)] : null, o = { seat: { a: r3(CR.seat.a * 57.3), Hy: r3(CR.seat.Hy), Hu: r3(CR.seat.Hz - aF), cushion: r3(CR.seat.cushion) }, ank: [r3(CR.ankY), r3(CR.ankZ - aF)], keys: Object.keys(J).join(' ') };
      for (const k of ['H', 'neck', 'helm', 'eye', 'shL', 'shR', 'elL', 'elR', 'haL', 'haR', 'knL', 'knR', 'anL', 'anR', 'toL', 'toR']) if (J[k]) o[k] = at(J[k]);
      o.pedals = CR.pedals.map(p => at(p.pad)); const row = u => fm68Row(K, u).map(r3);
      o.tubAtPedal = row(o.pedals[1][2]); o.tubAtKnee = J.knL ? row(o.knL[2]) : null; o.tubAtHip = row(o.H[2]); o.helmTop = r3(J.helm[1] + 0.145); o.hoop = K.hoop.top; o.wheel = K.swheel;
      out[cls] = o; }
    return out; });
  for (const k in R) console.log(k, JSON.stringify(R[k]));
  console.log('errors', JSON.stringify(H.errors.slice(0, 4))); await H.close();
})().catch(e => { console.error(e); process.exit(1); });
