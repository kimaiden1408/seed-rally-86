// Round 58: a real course's points and pit lanes round a place, as laid (for comparing with the survey).
// node harness/dump58.js <pack> <x> <z> <r> <out.json>   env PAGE
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const [name, X, Z, R, out] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site57/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function', { timeout: 120000 });
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  const r = await H.page.evaluate((txt, X, Z, R) => { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); buildGround(T);
    const near = (x, z) => Math.abs(x - X) < R && Math.abs(z - Z) < R, f = v => Math.round(v * 1000) / 1000;
    const pts = []; T.pts.forEach((p, i) => { if (near(p.x, p.z)) pts.push({ i, x: f(p.x), z: f(p.z), y: f(p.y), w: f(p.w), bank: f(p.bank || 0), tag: p.tag || null, rwv: p.rwv, mb: p.mb ? [0, 1].map(s => p.mb[s] ? { k: p.mb[s].k, u: f(p.mb[s].u) } : null) : null }); });
    const lanes = (T.pitL || []).map(J => ({ ids: J.ids, pts: J.pts.map(q => ({ x: f(q.x), z: f(q.z), y: f(q.y), w: f(q.w), wl: f(q.wl || 0), wr: f(q.wr || 0), wL: q.wL, wR: q.wR, mg: q.mg ? 1 : 0, nb: q.nb ? 1 : 0, mi: q.mi })) }));
    const g = []; for (let x = X - R; x <= X + R; x += 4) for (let z = Z - R; z <= Z + R; z += 4) { const info = locate(T, x, z); g.push([x, z, f(groundY(T, x, z)), f(surfaceY(T, info, x, z))]); }
    return { o: K.pack ? K.pack.o : null, y0: K.pack ? K.pack.y0 : null, base: T.real && T.real.base, pts, lanes, g }; }, txt, +X, +Z, +R);
  fs.writeFileSync(out, JSON.stringify(r)); console.log('pts', r.pts.length, 'lanes', r.lanes.length, 'o', r.o, 'y0', r.y0, 'base', r.base);
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
