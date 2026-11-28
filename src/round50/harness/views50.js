// Round 50: pictures along a real course (round 46's views, any build and packs): at each distance given (m from its
// start, along the run as driven), one from a driver's height and one from above. node harness/views50.js <pack> <m,m,...> [tag]
// env PAGE, PACKS (default work/r50/packs), OUT (default results)
const L = require('./lib50'), { shot } = require('./shot46'), fs = require('fs');
(async () => {
  const [name, list, tag] = process.argv.slice(2), at = list.split(',').map(Number), OUT = process.env.OUT || 'results';
  const H = await L.open(process.env.PAGE || 'work/site50/index.html', { w: 960, h: 540 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 2000));
  const txt = fs.readFileSync((process.env.PACKS || 'work/r50/packs') + '/' + name + '.json', 'utf8');
  const P = await H.page.evaluate((txt, at) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); const N = T.pts.length;
    return at.map(d => { const i = Math.min(N - 2, T.startIdx + Math.round(d / STEP)), p = T.pts[i], b = T.pts[Math.max(0, i - 14)], q = T.pts[Math.min(N - 1, i + 10)]; return { i, hid: p.rwhide ? 1 : 0, x: p.x, z: p.z, h: p.h, y: p.y, w: p.w, bx: b.x, bz: b.z, by: b.y, qx: q.x, qz: q.z, qy: q.y }; }); }, txt, at);
  await H.page.mouse.click(480, 270); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 4000));
  for (let k = 0; k < at.length; k++) { const p = P[k], lx = Math.cos(p.h), lz = -Math.sin(p.h);
    await shot(H.page, { x: p.bx + lx * p.w * 0.2, y: p.by + 1.6, z: p.bz + lz * p.w * 0.2, tx: p.qx, ty: p.qy + 1.2, tz: p.qz, fov: 62, nofog: 0 }, `${OUT}/${tag || name}_${at[k]}.jpg`);
    await shot(H.page, { x: p.x - Math.sin(p.h) * 40 + lx * 25, y: p.y + 32, z: p.z - Math.cos(p.h) * 40 + lz * 25, tx: p.x, ty: p.y, tz: p.z, fov: 55, nofog: 1 }, `${OUT}/${tag || name}_${at[k]}_air.jpg`); }
  console.log(JSON.stringify(P.map(p => ({ i: p.i, hid: p.hid, w: +p.w.toFixed(1) })))); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
