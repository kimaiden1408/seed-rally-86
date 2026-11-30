// Round 61: a build on tyres of its own on a stage, as the game draws it there (its wheels at each axle's own size): the
// car at the start of a real course, from beside and from a front three-quarter, for each design given.
// node harness/pics61.js [pack] [OUT]   env PAGE (default work/site61/index.html), BODY (default carrack_24)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
const A = (con, W, AR, rim, rw, pat, td, rub, whl) => [con, W, AR, rim, rw, pat, td, rub, whl].join(',');
const LIST = [
  ['rally', null, null],
  ['veteran', A('canvas', 75, 100, 24, 1.75, 'smooth', 6, 'nat', 'wood'), A('canvas', 90, 100, 23, 2, 'smooth', 6, 'nat', 'wood')],
  ['gp1950s', A('xply', 140, 95, 16, 4, 'rib', 8, 'race30', 'wirea'), A('xply', 165, 95, 16, 4.5, 'rib', 8, 'race30', 'wirea')],
  ['f1_1975', A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), A('xply', 410, 40, 13, 17.75, 'slick', 4, 'race70', 'castmg')],
  ['gt3', A('race', 300, 37, 18, 12.5, 'slick', 4, 'slkM', 'forged'), A('race', 310, 41, 18, 13, 'slick', 4, 'slkM', 'forged')]
];
(async () => {
  const pack = process.argv[2] || 'inje', OUT = process.argv[3] || 'work/r61/pics', PAGE = process.env.PAGE || 'work/site61/index.html'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 960, h: 600, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function' && typeof ty61Code === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = [];
  for (const [name, f, r] of LIST) {
    const P = await H.page.evaluate((txt, f, r, body, name) => {
      if (G.state !== 'menu') toMenu();
      Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const S0 = cuBody(body), B = cuStockBuild(S0); B.name = 'Tyre test'; B.tyd = f ? ty61Code([ty61Axle(f), ty61Axle(r || f)]) : '';
      const S = cuRegister('cu_p61' + name.replace(/[^a-z0-9]/g, ''), B); if (!S) return { err: 'no build' }; pickCar(S); startRun();
      const c = G.car, h = Math.atan2(c.fx || 0, c.fz || 1); return { x: c.x, y: c.y, z: c.z, R: G.phys.tyRAx || null, dims: G.phys.tyreSize, state: G.state };
    }, txt, f, r, process.env.BODY || 'carrack_24', name);
    await new Promise(r => setTimeout(r, 3500));
    // (the camera: beside the car, level with its wheels, and from ahead of it to one side)
    const C = await H.page.evaluate(() => { const m = G.mesh && G.mesh.root; m.updateMatrixWorld(true); const e = m.matrixWorld.elements, fx = e[8], fz = e[10], lx = e[0], lz = e[2], p = m.position; return { x: p.x, y: p.y, z: p.z, fx, fz, lx, lz }; });
    await shot(H.page, { x: C.x + C.lx * 5.2, y: C.y + 0.55, z: C.z + C.lz * 5.2, tx: C.x, ty: C.y + 0.4, tz: C.z, fov: 42, nofog: 1 }, `${OUT}/stage61_${name}_side.jpg`);
    await shot(H.page, { x: C.x + C.fx * 4.6 + C.lx * 2.6, y: C.y + 0.9, z: C.z + C.fz * 4.6 + C.lz * 2.6, tx: C.x, ty: C.y + 0.35, tz: C.z, fov: 46, nofog: 1 }, `${OUT}/stage61_${name}_front.jpg`);
    out.push(Object.assign({ name }, P)); console.log(JSON.stringify(Object.assign({ name }, P)));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
