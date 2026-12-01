// Round 66: what each car's aero can be built from - its researched totals, its body's plan and cross-sections, its
// parts, its wheels and where its engine and radiator sit. node harness/survey66.js PAGE OUT.json
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site65/index.html', OUT = process.argv[3] || 'work/r66/results/survey.json';
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof stepCar === 'function' && typeof carSetup === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const R = await H.page.evaluate(() => {
    const out = [];
    for (const S of CARS) {
      const o = { id: S.id, name: S.name, cls: S.cls, formula: !!S.formula, aero: S.aero, len: S.len, width: S.width, height: S.height, wb: S.wb, wf: S.wf, track: S.track, sideA: S.sideA, sideZ: S.sideZ };
      try { const K = carSetup(S); o.m = Math.round(K.m); o.a = +K.a.toFixed(3); o.b = +K.b.toFixed(3); o.hcg = K.sp.hcg; o.W = K.W.map(G => ({ lx: G.lx, lz: G.lz, R: G.R || G.r || G.rad })); o.Wkeys = Object.keys(K.W[0]).slice(0, 40); } catch (e) { o.err1 = String(e).slice(0, 200); }
      try { o.hull = carShape(S); } catch (e) { o.err2 = String(e).slice(0, 200); }
      try { const E = engLayout(S); o.eng = { pos: E.pos, cool: E.cool, ic: E.ic, rad: E.rad, radZ: E.radZ, keys: Object.keys(E).slice(0, 60) }; } catch (e) { o.err3 = String(e).slice(0, 200); }
      try { const D = factoryFor(S.id).fittedDesign(S.id); if (D) { o.parts = (D.aero || []).map(([k, p]) => [k, p || {}]); o.ribs = (D.ribs || []).map(r => [r.z, r.f, r.b, r.wb, r.r, r.wr].map(v => v == null ? null : +(+v).toFixed(3))); o.fit = D.fit ? { L: D.fit.L, W: D.fit.W, H: D.fit.H } : null; o.flare = D.flare; o.rearLid = D.rearLid; o.hullBox = D.hullBox || null; } } catch (e) { o.err4 = String(e).slice(0, 200); }
      out.push(o);
    }
    return out;
  });
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  console.log(R.length, 'cars; errors', JSON.stringify(H.errors.slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
