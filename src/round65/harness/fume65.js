// Round 65: where a hot engine's fumes come out, as the game draws them: each car at the start of a real course, its
// engine held hot (its temperature set high every 30 ms, as the game's own engine step would leave it after a long
// overheat), then pictures from its side, a rear three-quarter and a front three-quarter once the fumes have built up.
// node harness/fume65.js OUT [only: tag,tag]   env PAGE (default work/site65/index.html), PACK (default gp)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
const LIST = [
  ['ketch', 'ketch_30', null, 140], ['tasman', 'tasman_6r', null, 140], ['vee', 'ballista_v10', 'vee', 140],
  ['katana', 'katana_evo', null, 125], ['halberd', 'halberd_x4', null, 125], ['formula', 'ballista_v10', null, 125]
];
(async () => {
  const OUT = process.argv[2] || 'work/r65/pics/fume', ONLY = process.argv[3] ? process.argv[3].split(',') : null, PAGE = process.env.PAGE || 'work/site65/index.html', pack = process.env.PACK || 'gp';
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 960, h: 600, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = [];
  for (const [tag, body, cls, temp] of LIST) { if (ONLY && !ONLY.includes(tag)) continue;
    const P = await H.page.evaluate((txt, tag, body, cls) => {
      if (window.__hot65) { clearInterval(window.__hot65); window.__hot65 = null; }
      if (G.state !== 'menu') toMenu(); Damage.mode = 'real';
      Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      let S = CARS.find(q => q.id === body); if (cls) { const B = fm63Class(cuClean(cuStockBuild(S)), cls); S = cuRegister('cu_f65' + tag, B, true); if (!S) return { err: 'no build' }; }
      pickCar(S); startRun(); const E = engLayout(G.phys);
      return { name: G.phys.name, cool: E.cool, pos: E.pos, epos: G.phys.epos || null, bay: E.bay, rad: E.rad, dmg: G.car.dmg && G.car.dmg.mode };
    }, txt, tag, body, cls);
    if (P.err) { console.log(tag, JSON.stringify(P)); continue; }
    await new Promise(r => setTimeout(r, 3500));
    await H.page.evaluate((temp) => { window.__hot65 = setInterval(() => { const c = G.car; if (c && c.es) { c.es.Tc = temp; if (c.dmg) c.dmg.temp = temp; } }, 30); }, temp);
    await new Promise(r => setTimeout(r, 2600));
    const C = await H.page.evaluate(() => { const m = G.mesh, r = m.root; r.updateMatrixWorld(true); const e = r.matrixWorld.elements, p = r.position; return { x: p.x, y: p.y, z: p.z, fx: e[8], fz: e[10], lx: e[0], lz: e[2], temp: G.car.dmg.temp, eng: G.car.dmg.eng, fume: typeof cool65Fume === 'function' ? cool65Fume(G.car.dmg) : null }; });
    const v = (f, l, y) => ({ x: C.x + C.fx * f + C.lx * l, y: C.y + y, z: C.z + C.fz * f + C.lz * l });
    for (const [nm, f, l, y, fov] of [['side', 0, 6.2, 1.5, 44], ['rear', -5.2, 3.4, 2.1, 46], ['front', 5.2, 3.4, 2.1, 46]]) { const q = v(f, l, y);
      await shot(H.page, Object.assign(q, { tx: C.x, ty: C.y + 0.9, tz: C.z, fov, nofog: 1 }), `${OUT}/${tag}_${nm}.jpg`); }
    await H.page.evaluate(() => { if (window.__hot65) { clearInterval(window.__hot65); window.__hot65 = null; } });
    const o = Object.assign({ tag, temp }, P, { held: +C.temp.toFixed(1), eng: +C.eng.toFixed(3), fume: C.fume }); out.push(o); console.log(JSON.stringify(o));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6))); fs.writeFileSync(path.join(OUT, 'fume65.json'), JSON.stringify(out, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
