// Round 80: what the sound model is told of each car's tyres and shell (r76Body's ty80 and mat80), for a spread of cars
// (each class's, a single-seater, a road car, a special vehicle), on its gravel and its tarmac tyres
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 900, h: 600 }), page = H.page;
  await page.waitForFunction(() => typeof CARS !== 'undefined' && typeof r76Body === 'function', { timeout: 240000 });
  const r = await page.evaluate(() => {
    const out = [], pick = [], seen = {};
    for (const S of CARS) { const k = (S.formula ? 'fm' : S.cls || '?') + (S.air ? '-air' : ''); if ((seen[k] = (seen[k] || 0) + 1) <= 2) pick.push(S); }
    for (const S0 of pick) for (const env of ['gravel', 'tarmac']) {
      let S = null, how = 'setupSpec'; try { const E0 = { surface: env }; S = setupSpec(S0, setupFor(S0, E0), E0); } catch (e) { S = null; how = 'err ' + e.message; }
      let B = null; try { B = r76Body(S); } catch (e) { out.push({ id: S0.id, env, err: String(e) }); continue; }
      const t = B.ty80 || [], f = q => q ? [q.w, +q.d.toFixed(3), +q.h.toFixed(3), q.td, q.vd, q.g, +q.fr.toFixed(1), +q.fc.toFixed(0)] : null;
      const fB = q => q ? Math.round(Math.sqrt(q.g * 1e6 / 1150) / (4 * (q.td + 0.003))) : null;
      out.push({ id: S0.id, cls: S0.formula ? 'fm' : S0.cls, env, how, sheet: !!S.tySh, key: B.key, front: f(t[0]), rear: f(t[1]), squealHz: [fB(t[0]), fB(t[1])], mat: B.mat80 });
    }
    return out;
  });
  for (const o of r) console.log(JSON.stringify(o));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
