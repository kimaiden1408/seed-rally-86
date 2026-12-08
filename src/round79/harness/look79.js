// Round 79: a close look at a course at given places: from 20 m straight over the road's edge on a side (sd 1 left, -1
// right), and from 6 m up beside the road on the other side looking across at that edge.
// node harness/look79.js PAGE OUT id m[,m...] sd   (env TAG: file prefix)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const [PAGE, OUT, id, list, sdA] = process.argv.slice(2), sd = +(sdA || -1), at = list.split(',').map(Number); fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 960, h: 540 });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2000));
  await H.page.evaluate(async id => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); RealUI.busy = false; await RealUI.preset(RW_PRESETS.find(q => q.id === id)); for (let k = 0; k < 1200 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50)); startRun(); }, id);
  await new Promise(z => setTimeout(z, 3000));
  const tag = process.env.TAG || id;
  for (const d of at) {
    const Q = await H.page.evaluate(d => { const T = G.T, P = T.pts, i = clamp(T.startIdx + Math.round(d / STEP), 0, P.length - 1), p = P[i]; return { x: p.x, y: p.y, z: p.z, h: p.h, w: p.w }; }, d);
    const fx = Math.sin(Q.h), fz = Math.cos(Q.h), lx = Math.cos(Q.h), lz = -Math.sin(Q.h), ex = Q.x + lx * sd * Q.w / 2, ez = Q.z + lz * sd * Q.w / 2;
    await shot(H.page, { x: ex + 0.01, y: Q.y + 20, z: ez - 0.01, tx: ex, ty: Q.y, tz: ez, fov: 60, nofog: 1 }, path.join(OUT, `${tag}_${d}_over.jpg`));
    await shot(H.page, { x: Q.x - lx * sd * (Q.w / 2 + 6) - fx * 4, y: Q.y + 4, z: Q.z - lz * sd * (Q.w / 2 + 6) - fz * 4, tx: ex + fx * 6, ty: Q.y, tz: ez + fz * 6, fov: 60, nofog: 1 }, path.join(OUT, `${tag}_${d}_across.jpg`));
  }
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
