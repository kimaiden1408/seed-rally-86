// Round 57: pictures along each pit lane laid on a course: a driver's view at its start, a quarter, half, three
// quarters and near its end (looking along it), and from above at its entry and its exit. node harness/pitpics57.js <pack> [tag]
// env PAGE (default work/site57/index.html), OUT (default work/r57/pics), LANES (indices, default all)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const [name, tag] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site57/index.html', OUT = process.env.OUT || 'work/r57/pics'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 1280, h: 720 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 2000));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
  await H.page.mouse.click(640, 360); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 6000));
  const views = await H.page.evaluate((only) => { const out = []; (G.T.pitL || []).forEach((J, li) => { if (only && !only.includes(li)) return; const Q = J.pts, n = Q.length;
      for (const f of [0.03, 0.25, 0.5, 0.75, 0.93]) { const k = Math.round(f * (n - 1)), q = Q[k], b = Q[Math.min(n - 1, k + 12)]; out.push({ n: `L${li}_drv${Math.round(f * 100)}`, x: q.x, z: q.z, y: q.y + 1.4, tx: b.x, tz: b.z, ty: b.y + 1.0, fov: 70, nofog: 1, rel: 0, relT: 0 }); }
      for (const [nm, k] of [['entry', 6], ['exit', n - 7]]) { const q = Q[Math.max(0, Math.min(n - 1, k))]; out.push({ n: `L${li}_${nm}_air`, x: q.x - Math.sin(q.h) * 45 + Math.cos(q.h) * 25, z: q.z - Math.cos(q.h) * 45 - Math.sin(q.h) * 25, y: q.y + 40, tx: q.x, tz: q.z, ty: q.y, fov: 60, nofog: 1, rel: 0, relT: 0 }); } });
    return out; }, process.env.LANES ? process.env.LANES.split(',').map(Number) : null);
  for (const v of views) await shot(H.page, v, `${OUT}/${tag || name}_${v.n}.jpg`);
  console.log(views.map(v => v.n).join(' ')); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
