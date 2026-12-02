// Round 68: (1) the Grand Prix class's spec on this page as JSON (to compare with another page's: node ... PAGE dump OUT);
// (2) each class's contact points and wall boxes: how many, that every figure is a number, their extent (u ahead of the
// front axle, y over the road at rest, x) and the lowest point's clearance. node harness/fm68shell.js [PAGE] [dump OUT]
const { open } = require('./lib'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2] || 'work/site68/index.html', H = await open(PAGE, { w: 800, h: 500 });
  await H.page.waitForFunction(() => typeof carFactory !== 'undefined' && typeof cuRegister === 'function' && typeof CARS !== 'undefined', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1200));
  const R = await H.page.evaluate(() => {
    const S0 = CARS.find(s => s.id === 'ballista_v10'), D = cuClean(cuStockBuild(S0)), out = { cls: {} }, r3 = v => Math.round(v * 1000) / 1000;
    { const Sg = cuRegister('cu_gpd', fm63Class(D, 'gp')); out.gp = JSON.parse(JSON.stringify(Sg, (k, v) => k === 'cuV' || k === 'id' ? undefined : v)); cuUnregister('cu_gpd'); }
    for (const cls of FM63_CLS.map(c => c[0])) { const S = cuRegister('cu_sh68', fm63Class(D, cls)), K = carSetup(S), o = {};
      try { const sh = shellOf(S, K), pts = Array.isArray(sh) ? sh : sh.pts || sh.P || [], aF = S.wb * (1 - S.wf); o.keys = Array.isArray(sh) ? 'array' : Object.keys(sh).join(' ');
        let bad = 0, y0 = 9, u0 = 9, u1 = -9, x1 = 0, nf = 0, ns = 0; for (const p of pts) { const v = p.v || p; if (!v.every(isFinite)) bad++; y0 = Math.min(y0, v[1]); u0 = Math.min(u0, v[2] - aF); u1 = Math.max(u1, v[2] - aF); x1 = Math.max(x1, Math.abs(v[0])); if (p.floor) nf++; if (p.side) ns++; }
        o.pts = { n: pts.length, bad, floor: nf, side: ns, yMin: r3(y0), u: [r3(u0), r3(u1)], xMax: r3(x1) };
        const bx = sh.boxes || sh.B || null; if (bx) { let b2 = 0; for (const b of bx) for (let i = 0; i < 6; i++) if (!isFinite(b[i])) b2++; o.boxes = { n: bx.length, bad: b2, list: bx.slice(0, 7).map(b => Array.from(b).slice(0, 6).map(r3)) }; }
        o.hull = S.hull || null; const Dz = designFor(S.id); o.hullBox = Dz && Dz.hullBox; o.len = S.len; o.width = S.width;
      } catch (e) { o.error = String(e && e.stack || e).slice(0, 400); }
      out.cls[cls] = o; cuUnregister('cu_sh68'); }
    return out; });
  if (process.argv[3] === 'dump') fs.writeFileSync(process.argv[4], JSON.stringify(R.gp, null, 1));
  for (const k in R.cls) console.log(k, JSON.stringify(R.cls[k]).slice(0, 1400));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})().catch(e => { console.error(e); process.exit(1); });
