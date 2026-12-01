// Round 67: the game's own route planner (RWRoute.plan) on a course's waypoints, without building the pack: the length,
// the roads taken in order (name, ref, class, surface, metres), and the line every ~200 m - to check a stage's waypoints
// follow the stage's roads before building it. node harness/plan67.js <kind> <wpfile|"lat,lon;..."> [out.json]
const L = require('./lib46'), fs = require('fs');
(async () => {
  const [kind, src, out] = process.argv.slice(2), txt = fs.existsSync(src) ? fs.readFileSync(src, 'utf8') : src;
  const wp = txt.trim().split(';').map(s => s.split(',').map(Number));
  const { page, close, stats } = await L.open(process.env.PAGE || 'work/site66/index.html', { net: true, w: 640, h: 360 });
  await page.waitForFunction(() => typeof RWRoute === 'object' && typeof rwBuildPack === 'function', { timeout: 120000 });
  const r = await page.evaluate(async (wp, kind) => { try { RWRoute.live = null; const R = await RWRoute.plan(wp, kind, () => {});
      const seq = []; let len = 0;
      for (let k = 0; k < R.seg.length; k++) { const sg = R.seg[k], a = R.pl[k], b = R.pl[k + 1], d = RWRoute.dist(a[0], a[1], b[0], b[1]); len += d;
        const W = sg.W || sg.syn, t = (W && W.t) || {}, key = [t.name || '', t.ref || '', t.highway || '', t.surface || '', W ? W.id : 0].join('|');
        const last = seq[seq.length - 1]; if (last && last.key === key) last.m += d; else seq.push({ key, m: d, at: Math.round(len - d) }); }
      const pts = []; let acc = 0, next = 0; for (let k = 0; k + 1 < R.pl.length; k++) { const a = R.pl[k], b = R.pl[k + 1]; if (acc >= next) { pts.push([+a[0].toFixed(6), +a[1].toFixed(6), Math.round(acc)]); next += 200; } acc += RWRoute.dist(a[0], a[1], b[0], b[1]); }
      pts.push([+R.pl[R.pl.length - 1][0].toFixed(6), +R.pl[R.pl.length - 1][1].toFixed(6), Math.round(acc)]);
      const line = []; { let d = 0; for (let k = 0; k < R.pl.length; k++) { if (k) d += RWRoute.dist(R.pl[k - 1][0], R.pl[k - 1][1], R.pl[k][0], R.pl[k][1]); line.push([+R.pl[k][0].toFixed(7), +R.pl[k][1].toFixed(7), +d.toFixed(2)]); } }
      return { ok: true, len: Math.round(len), n: R.pl.length, seq: seq.map(s => ({ at: s.at, m: Math.round(s.m), way: s.key })), pts, line };
    } catch (e) { return { ok: false, err: String(e && e.stack || e) }; } }, wp, kind || 'p2p');
  if (!r.ok) { console.log(r.err); } else {
    console.log('length', r.len, 'm; points', r.n);
    // (the roads in order, consecutive pieces of one road merged)
    const M = []; for (const s of r.seq) { const [name, ref, hw, sf] = s.way.split('|'), k = name + '|' + ref; const l = M[M.length - 1]; if (l && l.k === k) { l.m += s.m; l.hw.add(hw); l.sf.add(sf); } else M.push({ k, at: s.at, m: s.m, hw: new Set([hw]), sf: new Set([sf]) }); }
    for (const m of M) console.log(String(m.at).padStart(6), String(m.m).padStart(6), m.k, [...m.hw].join('/'), [...m.sf].join('/'));
    if (out) fs.writeFileSync(out, JSON.stringify(r));
  }
  console.log('net', JSON.stringify(stats)); await close();
})();
