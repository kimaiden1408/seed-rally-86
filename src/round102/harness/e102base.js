// Round 102: what Overture's base tile (z13) and transportation tile (z14) hold round a place - each layer's classes and
// geometry types, and samples of their tags. env LAT, LON, PAGE (default work/art102/index.html), Q (a class to sample)
const L = require('./lib89'), fs = require('fs');
(async () => {
  const PAGE = process.env.PAGE || 'work/art102/index.html', s = fs.readFileSync(PAGE, 'utf8'), a = s.indexOf('<script type="text/plain" id="sr86earthw">'), b = s.indexOf('</script>', a);
  const add = `
self.addEventListener('message', async e => { const d = e.data; if (d.k !== 'dump102') return; const out = {};
  try { const B = await baseTile(d.x13, d.y13); for (const [ln, Ly] of Object.entries(B || {})) { const c = {}; for (const Fe of Ly.feats) { const p = props(Ly, Fe), k = (p.subtype || '') + '/' + (p.class || '') + ':' + Fe.type; c[k] = (c[k] || 0) + 1; } out['base.' + ln] = c; }
    const Q = d.q ? new RegExp(d.q) : null; if (Q && B) { const sm = []; for (const [ln, Ly] of Object.entries(B)) for (const Fe of Ly.feats) { const p = props(Ly, Fe); if (Q.test(p.class || '') && sm.length < 40) { let c = null; try { const G = Fe.type === 3 ? polys(Fe)[0][0] : geom(Fe)[0]; let sx = 0, sy = 0, n = 0; for (let i = 0; i + 1 < G.length; i += 2) { sx += G[i]; sy += G[i + 1]; n++; } const fx = d.x13 + sx / n / Ly.ext, fy = d.y13 + sy / n / Ly.ext, N = 2 ** 13; c = [+(Math.atan(Math.sinh(Math.PI * (1 - 2 * fy / N))) * 180 / Math.PI).toFixed(6), +(fx / N * 360 - 180).toFixed(6), n]; } catch (err) { c = String(err); } sm.push([ln, Fe.type, p, c]); } } out.samples = sm; }
  } catch (err) { out.err = String(err); }
  try { const T = await pmTile('transportation', 14, d.x14, d.y14); if (T) { const V = mvt(T); for (const [ln, Ly] of Object.entries(V)) { const c = {}, keys = {}; for (const Fe of Ly.feats) { const p = props(Ly, Fe), k = (p.subtype || '') + '/' + (p.class || '') + '/' + (p.subclass || '') + ':' + Fe.type; c[k] = (c[k] || 0) + 1; for (const kk of Object.keys(p)) keys[kk] = (keys[kk] || 0) + 1; } out['tr.' + ln] = c; out['trkeys.' + ln] = keys; } } } catch (err) { out.err2 = String(err); }
  postMessage({ k: 'dump102', out }); });
`;
  fs.writeFileSync('work/r102/wtest/w.js', s.slice(s.indexOf('>', a) + 1, b) + add);
  const r0 = s.indexOf('const RW_RGD = {'), r1 = s.indexOf('return m; })();', r0) + 'return m; })();'.length;
  fs.writeFileSync('work/r102/wtest/index.html', '<!DOCTYPE html><html><body><script>\n' + s.slice(r0, r1) + '\nwindow.W = new Worker("w.js"); window.res = null; window.errs = [];\nW.onmessage = e => { const m = e.data; if (m.k === "err") errs.push(m); else if (m.k === "dump102") res = m.out; };\nW.onerror = e => errs.push({ msg: "onerror " + e.message });\nW.postMessage({ k: "init", cfg: { pack: 0, rg: { D: RW_RGD, G: RW_RG, C: RW_RGC }, cch: [] } });\n</script></body></html>');
  const H = await L.open('work/r102/wtest/index.html', { net: true }), page = H.page;
  const lat = +(process.env.LAT || 48.137), lon = +(process.env.LON || 11.575);
  const r = await page.evaluate(async (lat, lon, q) => {
    const RE = 6378137, HALF = Math.PI * RE, mx = lon * Math.PI / 180 * RE, my = RE * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)), t = z => [Math.floor((mx + HALF) / (2 * HALF) * 2 ** z), Math.floor((HALF - my) / (2 * HALF) * 2 ** z)];
    const [x13, y13] = t(13), [x14, y14] = t(14); W.postMessage({ k: 'dump102', x13, y13, x14, y14, q });
    for (let i = 0; i < 600 && !res; i++) await new Promise(r => setTimeout(r, 100)); return res || { errs };
  }, lat, lon, process.env.Q || '');
  console.log(JSON.stringify(r, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
