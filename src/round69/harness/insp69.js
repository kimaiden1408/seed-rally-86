// Round 69: each of the game's courses opened as the Real roads menu opens it, then inspected (insp69_page.js): the
// road's line, other parts of the course near it, what the wheels find, what is drawn on the asphalt, what stands in it,
// water over it. node harness/insp69.js PAGE OUT id...   -> OUT/<id>.json
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const [PAGE, OUT] = [process.argv[2], process.argv[3]], ids = process.argv.slice(4); fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof RW_PRESETS === 'object', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  await H.page.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'insp69_page.js'), 'utf8') });
  for (const id of ids) {
    const t0 = Date.now();
    const R = await H.page.evaluate(async (id, kink) => { if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); RealUI.busy = false;
      await RealUI.preset(RW_PRESETS.find(p => p.id === id)); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50));
      try { return INSP69({ kink }); } catch (e) { return { error: String(e && e.stack || e).slice(0, 600) }; } }, id, +(process.env.KINK || 0.04));
    fs.writeFileSync(path.join(OUT, id + '.json'), JSON.stringify(R));
    const s = R.sum || {}; console.log(id, ((Date.now() - t0) / 1000).toFixed(0) + 's', R.error || JSON.stringify({ L: s.L, w: [s.wMin, s.wMax], folds: s.folds, geo: R.geo.length, near: R.near.length, kinks: s.kinks, kinkBy: s.kinkBy, landOver: s.landOver, landNear: s.landNear, stripOver: s.stripOver, spurOver: s.spurOver, inRoad: s.solidsInRoad, barrierHits: s.barrierHits, water: s.water }));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
