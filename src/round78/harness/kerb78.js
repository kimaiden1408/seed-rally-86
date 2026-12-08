// Round 78: a real circuit driven over its kerbs (the steady driver of ride67 with LAT=kerb: onto each kerb 0.6 m past
// the white line) with the game's car and physics in the page; each step, for each wheel on a kerb's paint, the ribs'
// depth the sound model is told (envDsp's kb78: worldInfoTo at the wheel, rwKerbRib) - how often, how deep, at what speed.
// usage: node harness/kerb78.js PAGE course [seconds]
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const page0 = process.argv[2], name = process.argv[3] || 'monza', TM = +(process.argv[4] || 90);
  const H = await L.open(page0, { w: 640, h: 360 }); const page = H.page;
  await page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 180000 });
  let buf = fs.readFileSync(path.join(path.dirname(page0), 'real', name + '.json')); if (buf[0] === 0x1f && buf[1] === 0x8b) buf = require('zlib').gunzipSync(buf); const txt = buf.toString('utf8');
  const R = await page.evaluate((txt, TM) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    const base = CARS.find(s => s.id === G.spec.id) || CARS[0], env = { surface: T.surface, air: 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env);
    const c = makeCar(S, T, T.startIdx); initTyres(c, T, S, 0);
    const P = T.pts, N = P.length, dt = 1 / 240, fin = T.finishIdx, KB = T.rwKb, kap = i => { const a = P[Math.max(0, i - 4)], b = P[Math.min(N - 1, i + 4)]; return Math.abs(wrapAngle(b.h - a.h)) / (8 * STEP); };
    const o = { wi: {} }; let steer = 0, t = 0, steps = 0, paint = 0, on = 0, kbMax = 0, kbSum = 0, vSum = 0, fMin = 1e9, fMax = 0; const hist = {};
    if (!KB) return { err: 'no kerbs on this course' };
    for (; t < TM && c.hint < fin; t += dt) { const i = c.hint | 0, sp0 = Math.hypot(c.u, c.v), k = Math.min(N - 1, i + Math.max(2, Math.round(sp0 * 0.3 / STEP))), q = P[k];
      const kc = k < KB.n ? (KB.k[0][k] > 0 ? 1 : KB.k[1][k] > 0 ? -1 : 0) : 0, lt = kc * ((q.rwlw || q.w) / 2 + 0.6), qx = q.x + Math.cos(q.h) * lt, qz = q.z - Math.sin(q.h) * lt, d = wrapAngle(Math.atan2(qx - c.x, qz - c.z) - c.psi);
      let vt = 90 / 3.6; for (let j = i; j < Math.min(N - 1, i + 60); j += 3) { const kk = kap(j), dist = (j - i) * STEP; if (kk > 1e-4) vt = Math.min(vt, Math.sqrt(2 / kk + 2 * 3 * dist)); }
      const sp = Math.hypot(c.u, c.v); steer += (clamp(d * 3, -1, 1) - steer) * 0.5;
      stepCar(c, S, { steer, throttle: sp < vt ? clamp((vt - sp) * 0.6, 0, 1) : 0, brake: sp > vt + 1 ? clamp((sp - vt) * 0.3, 0, 1) : 0, handbrake: false, auto: true }, dt, T, {}); steps++;
      for (const wh of c.w) { if (!(wh.Fz > 50)) continue; if (wh.surf !== 'paint') continue; paint++; if (!c.info) continue; worldInfoTo(c.info, c, wh.x, wh.z, o); const kb = rwKerbRib(T, o.wi.dist, o.wi.lat);
        if (kb > 2e-4) { on++; kbMax = Math.max(kbMax, kb); kbSum += kb; vSum += sp; const f0 = sp / 0.5; fMin = Math.min(fMin, f0); fMax = Math.max(fMax, f0); const b = (kb * 1000).toFixed(0) + ' mm'; hist[b] = (hist[b] || 0) + 1; } } }
    return { course: T.label || null, secs: +t.toFixed(1), wheelSteps: steps * 4, onPaint: paint, onRibs: on, kbMaxMm: +(kbMax * 1000).toFixed(1), kbMeanMm: on ? +(kbSum / on * 1000).toFixed(1) : 0, speedOnRibs: on ? +(vSum / on * 3.6).toFixed(0) + ' km/h' : null, blowsPerSecond: on ? [Math.round(fMin), Math.round(fMax)] : null, depths: hist };
  }, txt, TM);
  console.log(name, JSON.stringify(R)); const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
