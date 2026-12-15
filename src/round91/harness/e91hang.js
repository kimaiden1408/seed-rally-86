// Round 91: where the Earth's worker spends its time on a square that never comes back - the worker alone (as
// e90wtest.js sets it up from the built page), a square asked for at LAT, LON, then after WAIT s the worker paused
// through the debugger every second, SAMPLES times: each pause's stack (function, line, column, the code there).
// env LAT, LON, PAGE (default work/site90/index.html), WAIT (default 20), SAMPLES (default 6)
const L = require('./lib89'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const PAGE = process.env.PAGE || 'work/site90/index.html', s = fs.readFileSync(PAGE, 'utf8'), a = s.indexOf('<script type="text/plain" id="sr86earthw">'), b = s.indexOf('</script>', a);
  fs.mkdirSync('work/r91/hang', { recursive: true });
  const WSRC = s.slice(s.indexOf('>', a) + 1, b); fs.writeFileSync('work/r91/hang/w.js', WSRC);
  const r0 = s.indexOf('const RW_RGD = {'), r1 = s.indexOf('return m; })();', r0) + 'return m; })();'.length;
  fs.writeFileSync('work/r91/hang/index.html', '<!DOCTYPE html><html><body><script>\n' + s.slice(r0, r1) + '\nwindow.W = new Worker("w.js"); window.res = {}; window.errs = [];\nW.onmessage = e => { const m = e.data; if (m.k === "err") errs.push(m); else res[m.id] = m; };\nW.onerror = e => errs.push({ msg: "onerror " + e.message });\nW.postMessage({ k: "init", cfg: { pack: 0, rg: { D: RW_RGD, G: RW_RG, C: RW_RGC }, cch: [] } });\n</script></body></html>');
  L.served = []; const H = await L.open('work/r91/hang/index.html', { net: true }), page = H.page;
  const lat = +(process.env.LAT || 37.5512), lon = +(process.env.LON || 126.9882);
  await page.evaluate((lat, lon) => {
    const RE = 6378137, HALF = Math.PI * RE, mx = lon * Math.PI / 180 * RE, my = RE * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)), kB = Math.cos(lat * Math.PI / 180);
    const z = 14, x = Math.floor((mx + HALF) / (2 * HALF) * 2 ** z), y = Math.floor((HALF - my) / (2 * HALF) * 2 ** z); window.t0 = performance.now();
    W.postMessage({ k: 'tile', id: 1, x, y, kB, opt: { lamps: true, trees: true, win: true } });
  }, lat, lon);
  for (let k = 0; k < 100 && !page.workers().length; k++) await sleep(100); const cdp = page.workers()[0].client;
  await cdp.send('Debugger.enable');
  const lines = WSRC.split('\n');
  const WAIT = +(process.env.WAIT || 20), N = +(process.env.SAMPLES || 6);
  for (let k = 0; k < WAIT * 2; k++) { await sleep(500); const done = await page.evaluate(() => !!res[1] || errs.length); if (done) { console.log('done after', k / 2, 's', JSON.stringify(await page.evaluate(() => ({ ms: res[1] && res[1].ms, errs })))); await H.close(); process.exit(0); } }
  for (let i = 0; i < N; i++) {
    const p = new Promise(res => cdp.once('Debugger.paused', res));
    await cdp.send('Debugger.pause'); const ev = await p;
    const st = ev.callFrames.slice(0, 9).map(f => { const ln = f.location.lineNumber, cn = f.location.columnNumber, L0 = lines[ln] || ''; return (f.functionName || '(anon)') + ' @' + (ln + 1) + ':' + cn + '  ' + L0.slice(Math.max(0, cn - 60), cn + 80).replace(/\s+/g, ' '); });
    console.log('--- sample', i + 1, '\n  ' + st.join('\n  '));
    await cdp.send('Debugger.resume'); await sleep(1000);
  }
  if (process.env.SERVED) for (const q of L.served) console.log('served', q.status, q.method, q.range || '', q.url.slice(0, 150));
  console.log('net', JSON.stringify(L.stats), 'errors', JSON.stringify(H.errors.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
