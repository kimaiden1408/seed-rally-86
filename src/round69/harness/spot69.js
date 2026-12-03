// Round 69: pictures of a course at given places (metres from its start along the run): for each, a driver's view
// (1.3 m over the road's middle, looking 30 m on), a view from behind and above, and one from straight above.
// node harness/spot69.js PAGE OUT id m[,m...] [views: drv,chase,top,side]   (env TAG: file prefix)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const [PAGE, OUT, id, list] = process.argv.slice(2), views = (process.argv[6] || 'drv,chase,top').split(','), at = list.split(',').map(Number); fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: +(process.env.W || 960), h: +(process.env.H || 540) });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  await H.page.evaluate(async id => { if (G.state !== 'menu') toMenu(); Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); RealUI.busy = false;
    await RealUI.preset(RW_PRESETS.find(p => p.id === id)); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50)); startRun(); }, id);
  await new Promise(z => setTimeout(z, 3500));
  const tag = process.env.TAG || id;
  for (const d of at) {
    const Q = await H.page.evaluate(d => { const T = G.T, P = T.pts, N = P.length, i = clamp(T.startIdx + Math.round(d / STEP), 0, N - 1), p = P[i], b = P[clamp(i - 12, 0, N - 1)], q = P[clamp(i + 15, 0, N - 1)];
      return { x: p.x, y: p.y, z: p.z, h: p.h, w: p.w, bx: b.x, by: b.y, bz: b.z, bh: b.h, qx: q.x, qy: q.y, qz: q.z }; }, d);
    const fx = Math.sin(Q.h), fz = Math.cos(Q.h), lx = Math.cos(Q.h), lz = -Math.sin(Q.h), nm = v => path.join(OUT, `${tag}_${d}_${v}.jpg`);
    for (const v of views) {
      if (v === 'drv') await shot(H.page, { x: Q.bx, y: Q.by + 1.3, z: Q.bz, tx: Q.qx, ty: Q.qy + 0.9, tz: Q.qz, fov: 70 }, nm(v));
      if (v === 'chase') await shot(H.page, { x: Q.x - fx * 18, y: Q.y + 8, z: Q.z - fz * 18, tx: Q.x + fx * 10, ty: Q.y, tz: Q.z + fz * 10, fov: 60, nofog: 1 }, nm(v));
      if (v === 'top') await shot(H.page, { x: Q.x + 0.01, y: Q.y + 55, z: Q.z - 0.01, tx: Q.x, ty: Q.y, tz: Q.z, fov: 60, nofog: 1 }, nm(v));
      if (v === 'side') await shot(H.page, { x: Q.x + lx * 25, y: Q.y + 6, z: Q.z + lz * 25, tx: Q.x, ty: Q.y, tz: Q.z, fov: 55, nofog: 1 }, nm(v));
      if (v === 'low') await shot(H.page, { x: Q.x - fx * 10 + lx * 4, y: Q.y + 2.5, z: Q.z - fz * 10 + lz * 4, tx: Q.x + fx * 6, ty: Q.y, tz: Q.z + fz * 6, fov: 65 }, nm(v)); }
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
