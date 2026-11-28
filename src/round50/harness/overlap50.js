// Round 50: courses that run over their own roads again - built from the map in the page (rwBuildPack, the game's own
// builder) on the Col de Turini's road: out and back past the start (two passes), out, back and out again (three), and
// out, back and off up a side road (a new road after a pass driven again). Kept in work/r50/test/<name>.json.
const L = require('./lib50'), fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '../work/r50/test');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(path.join(__dirname, '../work/site50/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rwBuildPack === 'function' && typeof rwShare === 'function', { timeout: 120000 });
  const spec = await H.page.evaluate(async (SA) => {
    const K = await (await fetch('real/turini.json')).json(), F = rwFrame(K.o[0], K.o[1]), R = K.r, cum = [0]; for (let k = 1; k < R.x.length; k++) cum.push(cum[k - 1] + Math.hypot(R.x[k] - R.x[k - 1], R.z[k] - R.z[k - 1]));
    const at = s => { let k = 1; while (k < cum.length - 1 && cum[k] < s) k++; const f = (s - cum[k - 1]) / (cum[k] - cum[k - 1] || 1), x = R.x[k - 1] + (R.x[k] - R.x[k - 1]) * f, z = R.z[k - 1] + (R.z[k] - R.z[k - 1]) * f; return F.ll(x, z).map(v => +v.toFixed(6)); };
    // (a side road off the stretch near the start: a junction there, 150 m along its way)
    let C = null; const sA = SA; for (const J of K.jn) { const W = K.ways[J.way]; if (!W) continue; const jx = W.x[J.at], jz = W.z[J.at]; let best = 1e9, sj = 0; for (let k = 1; k < R.x.length; k++) { const d = Math.hypot(R.x[k] - jx, R.z[k] - jz); if (d < best) { best = d; sj = cum[k]; } }
      if (best > 3 || sj < sA - 1200 || sj > sA + 300 || !/^(tertiary|unclassified|residential|secondary|road)$/.test(String(W.t.highway))) continue; let k = J.at, d = 0; while (k + J.dir >= 0 && k + J.dir < W.x.length && d < 150) { d += Math.hypot(W.x[k + J.dir] - W.x[k], W.z[k + J.dir] - W.z[k]); k += J.dir; } if (d < 80) continue; C = F.ll(W.x[k], W.z[k]).map(v => +v.toFixed(6)); break; }
    return { A: at(sA), B: at(sA + 350), A2: at(sA - 150), B2: at(sA + 500), C };
  }, +(process.env.SA || 1800));
  console.log('points', JSON.stringify(spec));
  const runs = [['ov_back', 'p2p', [spec.A, spec.B, spec.A2]], ['ov_three', 'p2p', [spec.A, spec.B, spec.A2, spec.B2]]];
  if (spec.C) runs.push(['ov_mid', 'p2p', [spec.A, spec.B, spec.A2, spec.C]]);
  for (const [name, kind, wp] of runs.filter(r => !process.env.ONLY || process.env.ONLY.split(',').includes(r[0]))) {
    const r = await H.page.evaluate(async (wp, kind) => { try { const K = await rwBuildPack({ wp, kind, laps: 1 }, null, 'en'); return { ok: 1, txt: rwPackOut(K), len: K.len, sv: K.sv }; } catch (e) { return { ok: 0, err: String(e && e.stack || e).slice(0, 300) }; } }, wp, kind);
    if (!r.ok) { console.log(name, 'failed', r.err); continue; }
    fs.writeFileSync(path.join(OUT, name + '.json'), r.txt); console.log(name, 'built', r.len, 'm', JSON.stringify(r.sv), (r.txt.length / 1e6).toFixed(2), 'MB');
  }
  console.log('net', JSON.stringify(L.stats), 'errors', H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)); await H.close();
})();
