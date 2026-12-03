// Round 69: a course opened as the Real roads menu opens it, then a probe run in the page.
// node harness/probe69.js PAGE PROBE.js ARG id...   (PROBE.js defines window.PROBE69 = (T, arg) => result)
// prints one JSON line per course: {id, r}
const L = require('./lib46'), fs = require('fs');
(async () => {
  const [PAGE, PROBE, ARG] = process.argv.slice(2, 5), ids = process.argv.slice(5);
  const H = await L.open(PAGE, { w: +(process.env.W || 480), h: +(process.env.H || 270) });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof RW_PRESETS === 'object', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2000));
  await H.page.addScriptTag({ content: fs.readFileSync(PROBE, 'utf8') });
  for (const id of ids) {
    const r = await H.page.evaluate(async (id, arg) => { if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); RealUI.busy = false;
      await RealUI.preset(RW_PRESETS.find(p => p.id === id)); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50));
      try { return await PROBE69(G.T, arg, id); } catch (e) { return { error: String(e && e.stack || e).slice(0, 800) }; } }, id, ARG);
    console.log(JSON.stringify({ id, r }));
  }
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); if (errs.length) console.log('errors', JSON.stringify(errs.slice(0, 6)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
