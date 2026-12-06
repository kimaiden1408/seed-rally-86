// Round 75: a pack given the survey's own reading of its road (r75Survey: hf, hq, xf, ho every hd m along the map's
// line, from the finest tiles the survey has there), written to OUT. Packs the survey has no fine tile for are left.
// node harness/enrich75.js pack...   env PAGE (a round 75 build), PACKS, OUT, Z (the finest zoom asked: 17)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const IN = process.env.PACKS || 'work/art74/real', OUT = process.env.OUT || 'work/r75/packs'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(process.env.PAGE || 'work/art75/index.html', { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof r75Survey === 'function' && typeof rwPackIn === 'function', { timeout: 120000 });
  for (const name of process.argv.slice(2)) {
    const raw = fs.readFileSync(path.join(IN, name + '.json')), gz = raw[0] === 0x1f && raw[1] === 0x8b, txt = (gz ? require('zlib').gunzipSync(raw) : raw).toString('utf8'), t0 = Date.now();
    const r = await H.page.evaluate(async (txt, Z) => { try { const K = rwPackIn(txt), F = rwFrame(K.o[0], K.o[1]); R75Dem.got = 0;
        const X = await r75Survey(F, K.r.x, K.r.z, K.ways, K.r.w, { z: Z, net: K.net }); if (!X) return { ok: true, none: true };
        K.hf = X.hf.map(h => h - K.y0); K.hq = X.hq; K.xf = X.xf; K.ho = X.ho; K.hd = X.hd; K.hz = X.hz; K.hs = X.hs;
        if (!/Mapterhorn/.test(K.src || '')) K.src = (K.src || '') + '; heights: Mapterhorn';
        let nq = 0, sq = 0, mo = 0, no = 0; for (let q = 0; q < X.hf.length; q++) if (X.hf[q] === X.hf[q]) { nq++; sq += X.hq[q]; mo += Math.abs(X.ho[q]); if (Math.abs(X.ho[q]) > 1.5) no++; }
        return { ok: true, txt: rwPackOut(K), n: X.hf.length, hz: X.hz, hs: X.hs, hq: +(sq / nq).toFixed(3), off: +(mo / nq).toFixed(2), off15: +(no / nq).toFixed(3), tiles: R75Dem.got };
      } catch (e) { return { ok: false, err: String(e && e.stack || e) }; } }, txt, +(process.env.Z || 17));
    if (!r.ok) { console.log(name, 'failed', r.err); continue; }
    if (r.none) { console.log(name, JSON.stringify({ none: true })); continue; }
    fs.writeFileSync(path.join(OUT, name + '.json'), gz ? require('zlib').gzipSync(Buffer.from(r.txt, 'utf8'), { level: 9 }) : r.txt); r.raw = r.txt.length; delete r.txt; r.s = Math.round((Date.now() - t0) / 1000); r.bytes = fs.statSync(path.join(OUT, name + '.json')).size; console.log(name, JSON.stringify(r));
  }
  console.log('net', JSON.stringify(L.stats), 'errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
