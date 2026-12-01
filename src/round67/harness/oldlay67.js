// Round 67: the courses round 66 had, laid out on a build (each from the build's own real/ pack): the laid points to the
// centimetre (x, z, height, width, surface) hashed, the course's length, its start line (latitude, longitude) and how many
// points it has. Run on round 66's build and round 67's to see what moved. node harness/oldlay67.js BUILD.html
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2], H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof RW_PRESETS === 'object', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  for (const [id, f] of [['turini', 'turini'], ['bollene_rt', 'bollene_rt'], ['monaco', 'monaco'], ['spa', 'spa'], ['inje', 'inje'], ['nordschleife', 'nordschleife'], ['nring_gp', 'gp'], ['nring_24h', 'n24h']]) {
    let buf = fs.readFileSync(path.join(path.dirname(PAGE), 'real', f + '.json')); if (buf[0] === 0x1f) buf = require('zlib').gunzipSync(buf);
    const r = await H.page.evaluate(txt => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt); if (K.kind === 'loop') K.laps = 3; const T = rwStageOf(K), R = x => Math.round(x * 100) / 100;
      const F = rwFrame(K.o[0], K.o[1]), a = T.pts[T.startIdx], n = K.kind === 'loop' ? T.rwLoopM : T.pts.length;
      const pts = T.pts.slice(0, n).map(p => [R(p.x), R(p.z), R(p.y), R(p.w), p.surf].join(','));
      // (the laid points as a set too, so a loop laid from another start but otherwise the same hashes the same)
      return { n, startIdx: T.startIdx, finishIdx: T.finishIdx, km: +((K.kind === 'loop' ? T.rwLoopL : (T.finishIdx - T.startIdx) * STEP) / 1000).toFixed(3), start: F.ll(a.x, a.z).map(v => +v.toFixed(7)),
        h: (strHash(pts.join('|')) >>> 0).toString(16), hset: (strHash(pts.slice().sort().join('|')) >>> 0).toString(16), surface: T.surface, code: K.code.slice(0, 10) }; }, buf.toString('utf8'));
    console.log(id.padEnd(13), JSON.stringify(r)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
