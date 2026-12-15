// Round 91: a square's road model from the Earth's worker (the built page's, alone - as e90wtest.js sets it up), plain,
// for the network's workshop tests. env LAT, LON, PAGE (default work/site91/index.html), OUT (the JSON file)
const L = require('./lib89'), fs = require('fs');
(async () => {
  const PAGE = process.env.PAGE || 'work/site91/index.html', s = fs.readFileSync(PAGE, 'utf8'), a = s.indexOf('<script type="text/plain" id="sr86earthw">'), b = s.indexOf('</script>', a);
  fs.mkdirSync('work/r91/mtest', { recursive: true }); fs.writeFileSync('work/r91/mtest/w.js', s.slice(s.indexOf('>', a) + 1, b));
  const r0 = s.indexOf('const RW_RGD = {'), r1 = s.indexOf('return m; })();', r0) + 'return m; })();'.length;
  fs.writeFileSync('work/r91/mtest/index.html', '<!DOCTYPE html><html><body><script>\n' + s.slice(r0, r1) + '\nwindow.W = new Worker("w.js"); window.res = {}; window.errs = [];\nW.onmessage = e => { const m = e.data; if (m.k === "err") errs.push(m); else res[m.id] = m; };\nW.onerror = e => errs.push({ msg: "onerror " + e.message });\nW.postMessage({ k: "init", cfg: { pack: 0, rg: { D: RW_RGD, G: RW_RG, C: RW_RGC }, cch: [] } });\n</script></body></html>');
  const H = await L.open('work/r91/mtest/index.html', { net: true }), page = H.page;
  const lat = +process.env.LAT, lon = +process.env.LON;
  const r = await page.evaluate(async (lat, lon) => {
    const RE = 6378137, HALF = Math.PI * RE, mx = lon * Math.PI / 180 * RE, my = RE * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)), kB = Math.cos(lat * Math.PI / 180);
    const z = 14, x = Math.floor((mx + HALF) / (2 * HALF) * 2 ** z), y = Math.floor((HALF - my) / (2 * HALF) * 2 ** z);
    W.postMessage({ k: 'model', id: 1, x, y, kB });
    for (let i = 0; i < 1800 && !res[1] && !errs.length; i++) await new Promise(r => setTimeout(r, 100));
    return res[1] ? JSON.stringify(Object.assign(res[1], { tx: x, ty: y, kB, lat, lon })) : JSON.stringify({ err: errs });
  }, lat, lon);
  fs.writeFileSync(process.env.OUT, r); console.log(process.env.OUT, r.length, 'bytes', r.slice(0, 120));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
