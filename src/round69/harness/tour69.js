// Round 69: a look along each of the game's courses (opened as the Real roads menu opens them), one picture every D
// metres of the course as driven (a circuit: one lap from its line; a point-to-point: start to finish), from behind and
// above the road's middle looking down it: work/r69/tour/<id>/<id>_<m>.jpg, and where each was taken (index.json).
// node harness/tour69.js PAGE OUT D id...   (env W, H: picture size)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const [PAGE, OUT, D] = [process.argv[2], process.argv[3], +process.argv[4] || 400], ids = process.argv.slice(5);
  const H = await L.open(PAGE, { w: +(process.env.W || 640), h: +(process.env.H || 360) });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  for (const id of ids) {
    const dir = path.join(OUT, id); fs.mkdirSync(dir, { recursive: true });
    const R = await H.page.evaluate(async (id, D) => { if (G.state !== 'menu') toMenu(); Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); RealUI.busy = false;
      await RealUI.preset(RW_PRESETS.find(p => p.id === id)); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50));
      startRun(); const T = G.T, P = T.pts, loop = T.real.kind === 'loop', a = T.startIdx, b = loop ? T.startIdx + (T.rwLoopM || T.cN - 1) : T.finishIdx, out = [];
      for (let i = a; i <= b; i += Math.round(D / STEP)) { const p = P[i]; out.push({ m: Math.round((i - a) * STEP), i, x: p.x, y: p.y, z: p.z, h: p.h, w: p.w }); }
      return { id, loop, n: out.length, L: (b - a) * STEP, at: out }; }, id, D);
    await new Promise(z => setTimeout(z, 3000));
    for (const p of R.at) { const fx = Math.sin(p.h), fz = Math.cos(p.h);
      const ahead = await H.page.evaluate((i) => { const P = G.T.pts, q = P[Math.min(P.length - 1, i + 14)]; return { x: q.x, y: q.y, z: q.z }; }, p.i);
      await shot(H.page, { x: p.x - fx * 16, y: p.y + 7, z: p.z - fz * 16, tx: ahead.x, ty: ahead.y + 0.5, tz: ahead.z, fov: 62, nofog: 0 }, path.join(dir, `${id}_${String(p.m).padStart(5, '0')}.jpg`)); }
    fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(R));
    console.log(id, R.n, 'pictures over', Math.round(R.L), 'm');
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
