// Round 79: each named course's road height along a lap, every 2 m from its start, as a build lays it (for comparing two
// builds' profiles). node harness/prof79.js BUILD.html id,... > out.json
const L = require('./lib46');
(async () => { const [b, ids] = process.argv.slice(2); const H = await L.open(b, { offline: true }); const page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 });
  const r = await page.evaluate(async ids => { const out = {};
    for (const id of ids.split(',')) { const p = RW_PRESETS.find(q => q.id === id), rr = await fetch(p.file), K = rwPackIn(await rwGunzip(await rr.arrayBuffer())); K.laps = K.kind === 'loop' ? 1 : K.laps; const T = rwStageOf(K, {});
      const n = (K.kind === 'loop' ? (T.rwLoopM || T.cN) : (T.finishIdx - T.startIdx)) * STEP, y = []; for (let d = 0; d < n; d += 2) y.push(Math.round(roadYAt(T, T.startIdx * STEP + d) * 1000) / 1000); out[id] = y; }
    return out; }, ids);
  process.stdout.write(JSON.stringify(r)); await H.close(); process.exit(0); })();
