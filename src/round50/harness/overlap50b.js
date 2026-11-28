// Round 50: Monaco's streets as a point-to-point course of two laps and a bit (its first stretch driven three times, the
// rest twice): the game's own builder on the map's roads. Kept in work/r50/test/ov_mc.json
const L = require('./lib50'), fs = require('fs'), path = require('path');
(async () => {
  const H = await L.open(path.join(__dirname, '../work/site50/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rwBuildPack === 'function', { timeout: 120000 });
  const wp0 = JSON.parse(fs.readFileSync(path.join(__dirname, '../work/r50/packs/monaco.json'), 'utf8')).wp, wp = wp0.concat(wp0, wp0.slice(0, 15));
  const r = await H.page.evaluate(async (wp) => { try { const K = await rwBuildPack({ wp, kind: 'p2p', laps: 1, name: 'Monaco twice' }, null, 'en'); return { ok: 1, txt: rwPackOut(K), len: K.len }; } catch (e) { return { ok: 0, err: String(e && e.stack || e).slice(0, 300) }; } }, wp);
  if (r.ok) { fs.writeFileSync(path.join(__dirname, '../work/r50/test/ov_mc.json'), r.txt); console.log('ov_mc built', r.len, 'm', (r.txt.length / 1e6).toFixed(2), 'MB'); } else console.log('failed', r.err);
  console.log('net', JSON.stringify(L.stats), 'errors', H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)); await H.close();
})();
