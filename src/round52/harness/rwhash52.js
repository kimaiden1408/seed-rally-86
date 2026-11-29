// Round 52: the game's real courses laid out by two builds (run from /home/claude/sr86), each course's points hashed: the
// same course for the same laps gives the same figures.
const L = require('./lib46');
(async () => { for (const b of ['site51', 'site52']) { const H = await L.open('work/' + b + '/index.html', { offline: true }); const page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 });
  const r = await page.evaluate(async () => { const out = {}, R = x => Math.round(x * 100) / 100;
    for (const [id, laps] of [['inje', 3], ['inje', 1], ['turini', 0], ['monaco', 2]]) { const p = RW_PRESETS.find(q => q.id === id), rr = await fetch(p.file), K = rwPackIn(await rwGunzip(await rr.arrayBuffer())); if (laps) K.laps = laps;
      const T = rwStageOf(K, {}); out[id + laps] = (strHash(JSON.stringify(T.pts.map(p => [R(p.x), R(p.z), R(p.y), R(p.w), p.surf]))) >>> 0).toString(16) + ' n' + T.pts.length + ' L' + T.rwLaps; }
    return out; });
  console.log(b, JSON.stringify(r)); await H.close(); } })();
