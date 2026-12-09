// open a course as the menu does (laps) and run a probe
const L = require('/home/claude/sr86/harness/lib46'), fs = require('fs');
(async () => { const [PAGE, ID, PR] = process.argv.slice(2), H = await L.open(PAGE, { w: 640, h: 360, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
  await page.evaluate(() => Rally.setMode('real'));
  const out = await page.evaluate(async (id, src) => { const p = RW_PRESETS.find(q => q.id === id); await RealUI.preset(p); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(r => setTimeout(r, 100)); await new Promise(r => setTimeout(r, 1000)); const T = G.T; return (new Function('T', src))(T); }, ID, fs.readFileSync(PR, 'utf8'));
  console.log(out); await H.close(); process.exit(0); })().catch(e => { console.error(e); process.exit(1); });
