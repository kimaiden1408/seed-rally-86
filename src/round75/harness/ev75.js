// Round 75: a probe run in a page. node harness/ev75.js PAGE PROBE.js [arg]   (PROBE.js: an async function body using `arg`, returning JSON)
const L = require('./lib46'), fs = require('fs');
(async () => { const H = await L.open(process.argv[2], { w: +(process.env.W || 480), h: +(process.env.H || 270), net: !!process.env.NET });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof generateStage === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
  const body = fs.readFileSync(process.argv[3], 'utf8');
  const r = await H.page.evaluate(new Function('arg', 'return (async () => {' + body + '})().catch(e => ({ error: String(e && e.stack || e).slice(0, 1200) }))'), process.argv[4] || '');
  console.log(typeof r === 'string' ? r : JSON.stringify(r)); const errs = H.errors.filter(e => !/WebSocket/.test(e)); if (errs.length) console.log('errors', JSON.stringify(errs.slice(0, 5)));
  await H.close(); process.exit(0); })().catch(e => { console.error(e); process.exit(1); });
