// Round 90: the Earth's worker alone (from the built page): a square built round a place with the country rules the page
// sends; what its model has of the roads' parts (r90), its meshes' sizes and its time. env LAT, LON; PAGE (default art90)
const L = require('./lib89'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/art90/index.html', s = fs.readFileSync(PAGE, 'utf8'), a = s.indexOf('<script type="text/plain" id="sr86earthw">'), b = s.indexOf('</script>', a);
  fs.writeFileSync('work/r90/wtest/w.js', s.slice(s.indexOf('>', a) + 1, b));
  const r0 = s.indexOf('const RW_RGD = {'), r1 = s.indexOf('return m; })();', r0) + 'return m; })();'.length;
  fs.writeFileSync('work/r90/wtest/index.html', '<!DOCTYPE html><html><body><script>\n' + s.slice(r0, r1) + '\nwindow.W = new Worker("w.js"); window.res = {}; window.errs = [];\nW.onmessage = e => { const m = e.data; if (m.k === "err") errs.push(m); else res[m.id] = m; };\nW.onerror = e => errs.push({ msg: "onerror " + e.message });\nW.postMessage({ k: "init", cfg: { pack: 0, rg: { D: RW_RGD, G: RW_RG, C: RW_RGC }, cch: [] } });\n</script></body></html>');
  const H = await L.open('work/r90/wtest/index.html', { net: true, offline: !!process.env.OFF }), page = H.page;
  const lat = +(process.env.LAT || 48.137), lon = +(process.env.LON || 11.575);
  const r = await page.evaluate(async (lat, lon) => {
    const RE = 6378137, HALF = Math.PI * RE, mx = lon * Math.PI / 180 * RE, my = RE * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)), kB = Math.cos(lat * Math.PI / 180);
    const z = 14, x = Math.floor((mx + HALF) / (2 * HALF) * 2 ** z), y = Math.floor((HALF - my) / (2 * HALF) * 2 ** z), t0 = performance.now();
    W.postMessage({ k: 'tile', id: 1, x, y, kB, opt: { lamps: true, trees: true, win: true } });
    for (let i = 0; i < 1200 && !res[1] && !errs.length; i++) await new Promise(r => setTimeout(r, 100));
    const n = res[1]; if (!n) return { err: errs, ms: performance.now() - t0 };
    const sz = o => { if (!o) return null; const A = Array.isArray(o) ? o : [o]; let v = 0, t = 0; for (const q of A) { v += q.pos.length / 3; t += q.idx.length / 3; } return { v, t }; };
    return { ms: Math.round(performance.now() - t0), wms: n.ms, r90: n.r90, road: sz(n.road), jun: sz(n.jun), mark: sz(n.mark), mky: sz(n.mky), st: sz(n.st), walk: sz(n.walk), props: sz(n.props), sigl: sz(n.sigl), wires: n.wires ? n.wires.length / 6 : 0, lamps: n.lamps ? n.lamps.length / 4 : 0, trees: n.trees ? n.trees.length / 6 : 0, bld: sz(n.bld), roof: sz(n.roof), ptri: n.ptri.length / 9, walls: n.walls.length / 6 };
  }, lat, lon);
  console.log(JSON.stringify(r, null, 1)); console.log('net', JSON.stringify(L.stats), 'errors', JSON.stringify(H.errors.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
