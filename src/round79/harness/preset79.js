// Round 79 (preset67 with the layouts' real starts: their lines as lay79 took them - see notes/r79/layouts.md)
// Round 67: each of the game's courses opened as the Real roads menu opens it (RealUI.preset: its pack fetched from the
// build's real/, read, laid out as the stage behind the menu), with no server but the page's own reachable (lib46 answers
// nothing else: no map, no heights). For each: the time from the tap to the stage being laid out, its length as the menu
// gives it and as laid, its surface as the game takes it, and where the laid stage's start line and finish lie (the pack's
// own frame, as latitude and longitude) against the real ones below.
// node harness/preset67.js BUILD.html [id...]
const L = require('./lib46');
// the real start (and, where it is elsewhere, finish) of each: see notes/r67/starts.md
const REAL = {
  ouninpohja: [[61.7535764, 24.9090288], [61.7948899, 25.1595994]], elcondor: [[-31.61128, -64.76821], [-31.558819, -64.697238]],
  lydden: [[51.177357, 1.198216]], loheac: [[47.862184, -1.894827]], haruna: [[36.471614, 138.883715], [36.499594, 138.917985]],
  akagi: [[36.54307, 139.167762], [36.517834, 139.130078]], usui: [[36.352139, 138.715019], [36.344597, 138.650802]],
  irohazaka: [[36.7431541, 139.5061493], [36.7389672, 139.5270738]], hakone: [[35.242355, 139.13982], [35.184051, 139.04853]],
  dragon: [[35.473879, -83.920829], [35.52482, -83.993306]], stelvio: [[46.5517064, 10.5095096], [46.52862, 10.45321]],
  transfagarasan: [[45.6374685, 24.6066531], [45.602476, 24.614009]], pikespeak: [[38.922058, -105.036244], [38.83982, -105.04485]],
  monaco: [[43.735027, 7.421265]], spa: [[50.4440566, 5.9651695]], inje: [[38.0022267, 128.2913955]], nordschleife: [[50.3378159, 6.9507078]], nring_gp: [[50.3339987, 6.9452952]], nring_24h: [[50.3339987, 6.9452952]],
  silverstone: [[52.069337, -1.022152]], brands: [[51.360238, 0.260075]], bathurst: [[-33.439265, 149.558242]], imola: [[44.344406, 11.714017]],
  monza: [[45.6162, 9.28078]], monza_junior: [[45.6162007, 9.2807705]], monza_moto: [[45.6162007, 9.2807705]],
  silverstone_international: [[52.0693366, -1.0221521]], silverstone_national: [[52.078812, -1.0152295]], silverstone_stowe: [[52.0699505, -1.0163704]], brands_indy: [[51.3602384, 0.260075]],
  nring_sprint: [[50.3339987, 6.9452952]], nring_noarena: [[50.3339987, 6.9452952]], nring_muellenbach: [[50.3281337, 6.9378577]], spielberg_south: [[47.2200148, 14.7651981]], spielberg_moto: [[47.2200148, 14.7651981]],
  inje_north: [[38.0022267, 128.2913955]], inje_south: [[37.9970197, 128.291021]], zandvoort: [[52.389453, 4.541185]], spielberg: [[47.220015, 14.765198]], interlagos: [[-23.703747, -46.69998]]
};
const hav = (a, b) => { const r = Math.PI / 180, p1 = a[0] * r, p2 = b[0] * r, h = Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 2 * 6371008.8 * Math.asin(Math.sqrt(h)); };
(async () => {
  const H = await L.open(process.argv[2], { w: 960, h: 540 });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof RW_PRESETS === 'object' && typeof rwStageOf === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 2500));
  const offPage = []; H.page.on('request', q => { const u = q.url(); if (!/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(u) && !/three(\.min)?\.js/.test(u)) offPage.push(u.slice(0, 120)); });
  const ids = process.argv.length > 3 ? process.argv.slice(3) : await H.page.evaluate(() => RW_PRESETS.map(p => p.id));
  await H.page.evaluate(() => { COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); });
  const out = [];
  for (const id of ids) {
    const r = await H.page.evaluate(async id => {
      const p = RW_PRESETS.find(q => q.id === id), t0 = performance.now(); RealUI.busy = false;
      const ok = await RealUI.preset(p); const t1 = performance.now();
      for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50));
      const t2 = performance.now(), T = G.T; if (!T || !T.real || T.real.preset !== id) return { id, ok, fail: RealUI && $('#realNote') ? $('#realNote').textContent : 'not laid' };
      const K = T.real, F = rwFrame(K.o[0], K.o[1]), P = T.pts, a = P[T.startIdx], b = P[T.finishIdx];
      const loop = K.kind === 'loop', laid = loop ? T.rwLoopL : (T.finishIdx - T.startIdx) * STEP;
      return { id, ok, ms: Math.round(t2 - t0), fetchRead: Math.round(t1 - t0), kind: K.kind, km: p.km, rwKm: +rwKm(K).toFixed(3), laidKm: +(laid / 1000).toFixed(3), surface: T.surface, want: p.surf, laps: K.laps,
        start: F.ll(a.x, a.z).map(v => +v.toFixed(7)), finish: loop ? null : F.ll(b.x, b.z).map(v => +v.toFixed(7)), hd: +(Math.atan2(P[T.startIdx + 3].x - a.x, P[T.startIdx + 3].z - a.z) * 180 / Math.PI).toFixed(0), code: K.code.slice(0, 12) };
    }, id);
    const R = REAL[id];
    if (R && r.start) { r.startOff = +hav(r.start, R[0]).toFixed(2); if (R[1] && r.finish) r.finishOff = +hav(r.finish, R[1]).toFixed(2); }
    out.push(r); console.log(JSON.stringify(r));
  }
  const bad = out.filter(r => !r.start || (r.startOff != null && r.startOff > 3) || (r.finishOff != null && r.finishOff > 3));
  console.log('opened', out.filter(r => r.start).length, 'of', out.length, '; slowest', Math.max(...out.map(r => r.ms || 0)), 'ms; starts off by more than 3 m:', JSON.stringify(bad.map(r => r.id)));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6)), 'requests off the page', offPage.length, JSON.stringify(offPage.slice(0, 4)));
  await H.close();
})();
