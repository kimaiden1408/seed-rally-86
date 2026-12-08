// Round 79: every course of the game's (each build's own list) laid out as the menu lays it, its points, its pit lanes'
// points and its solids hashed: run on round 78's and round 79's builds, the courses this round leaves alone give the
// same figures. node harness/rwhash79.js BUILD.html...
const L = require('./lib46');
(async () => { for (const b of process.argv.slice(2)) { const H = await L.open(b, { offline: true }); const page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 });
  const r = await page.evaluate(async () => { const out = {}, R = x => Math.round(x * 100) / 100;
    for (const p of RW_PRESETS) { try { const rr = await fetch(p.file), K = rwPackIn(await rwGunzip(await rr.arrayBuffer())); K.laps = K.kind === 'loop' ? 2 : K.laps; const T = rwStageOf(K, {});
      const pts = (strHash(JSON.stringify(T.pts.map(q => [R(q.x), R(q.z), R(q.y), R(q.w), q.surf]))) >>> 0).toString(16), pit = (strHash(JSON.stringify((T.pitL || []).map(J => J.pts.map(q => [R(q.x), R(q.z), R(q.y)])))) >>> 0).toString(16),
        box = (strHash(JSON.stringify((T.boxes || []).map(o => [o.i, Array.from(o.q || []).map(R), R(o.top || 0), o.kind]))) >>> 0).toString(16);
      out[p.id] = pts + ' pit ' + pit + ' box ' + box + ' n' + T.pts.length; } catch (e) { out[p.id] = 'ERR ' + String(e).slice(0, 80); } }
    return out; });
  console.log(b, JSON.stringify(r)); await H.close(); } process.exit(0); })();
