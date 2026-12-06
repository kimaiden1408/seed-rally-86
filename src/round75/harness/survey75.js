// Round 75: the survey read along a pack's line (r75Survey), on a page that may not have the module yet (it is added).
// node harness/survey75.js pack...   env PAGE, PACKS (dir), OUT (dir), Z (finest zoom asked, default 17)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const IN = process.env.PACKS || 'work/art74/real', OUT = process.env.OUT || 'work/r75/survey'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(process.env.PAGE || 'work/art74/index.html', { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rwCrossFall === 'function', { timeout: 120000 });
  const has = await H.page.evaluate(() => typeof r75Survey === 'function');
  if (!has) await H.page.addScriptTag({ content: fs.readFileSync('patches/r75_survey.js', 'utf8') + '\nwindow.r75Survey = r75Survey; window.R75Dem = R75Dem; window.R75 = R75;' });
  for (const name of process.argv.slice(2)) {
    const raw = fs.readFileSync(path.join(IN, name + '.json')), txt = (raw[0] === 0x1f ? require('zlib').gunzipSync(raw) : raw).toString('utf8'), t0 = Date.now();
    const r = await H.page.evaluate(async (txt, Z) => { try { const K = rwPackIn(txt), F = rwFrame(K.o[0], K.o[1]);
        const X = await r75Survey(F, K.r.x, K.r.z, K.ways, K.r.w, { z: Z }); if (!X) return { ok: true, none: true };
        const A = a => Array.from(a, v => v === v ? Math.round(v * 1000) / 1000 : null);
        return { ok: true, hd: X.hd, hz: X.hz, hs: X.hs, y0: K.y0, hf: A(X.hf), hq: A(X.hq), xf: A(X.xf), ho: A(X.ho), prof: A(K.prof), pds: K.pds, xs: K.xs ? A(K.xs) : null, xd: K.xd, tiles: R75Dem.got };
      } catch (e) { return { ok: false, err: String(e && e.stack || e) }; } }, txt, +(process.env.Z || 17));
    if (!r.ok) { console.log(name, 'failed', r.err); continue; }
    if (r.none) { console.log(name, 'no fine tiles'); continue; }
    fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify(r));
    console.log(name, JSON.stringify({ n: r.hf.length, hz: r.hz, hs: r.hs, tiles: r.tiles, s: Math.round((Date.now() - t0) / 1000) }));
  }
  console.log('net', JSON.stringify(L.stats), 'errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
