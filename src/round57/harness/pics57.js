// Round 57: pictures of a real course from cameras of our own. node harness/pics57.js <pack> <views.json> [tag]
// env PAGE (default work/site56/index.html), OUT (default work/r57/pics). views: [{ n, x, z, y, tx, tz, ty, fov, rel, relT, nofog }]
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const [name, vf, tag] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site56/index.html', OUT = process.env.OUT || 'work/r57/pics'; fs.mkdirSync(OUT, { recursive: true });
  const views = JSON.parse(fs.readFileSync(vf, 'utf8'));
  const H = await L.open(PAGE, { w: 1280, h: 720 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 2000));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
  await H.page.mouse.click(640, 360); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 6000));
  for (const v of views) { const f = `${OUT}/${tag || name}_${v.n}.jpg`; await shot(H.page, Object.assign({ fov: 60, nofog: 1, rel: 1, relT: 1 }, v), f); }
  const info = await H.page.evaluate(() => ({ stats: G.T.rwStats, n: G.T.pts.length, lanes: (G.T.pitL || []).map(J => ({ ids: J.ids, n: J.pts.length, w: [Math.min(...J.pts.map(q => q.w)).toFixed(1), Math.max(...J.pts.map(q => q.w)).toFixed(1)], y: [Math.min(...J.pts.map(q => q.y)).toFixed(1), Math.max(...J.pts.map(q => q.y)).toFixed(1)], why: [0, 1, 2, 3, 4, 5, 6].map(v => J.pts.filter(q => q.wL === v).length + '/' + J.pts.filter(q => q.wR === v).length).join(' ') })), bl: G.T.pitB ? G.T.pitB.bl.map(b => ({ name: b.name, pit: b.pit, sb: +(b._pf.sb || 0).toFixed(2), faces: b._pf.faces.length, yF: b._pf.yF && +b._pf.yF.toFixed(1) })) : null, tmp: G.T.pitB ? G.T.pitB.tmp.length : 0, boxes: (G.T.boxes || []).filter(b => b.pitw || b.pitb).length }));
  console.log(JSON.stringify(info).slice(0, 3000)); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
