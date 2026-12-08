// Round 80 (from live78): also the car's tyres and shell as the sound model is told them (b76s.ty80, b76s.mat80) and a
// squeal heard (the slalom's slides: each frame's wheels' slip speed and grip) - the worklet's errors caught as before.
// Round 78 (from live76): also the crew's wheel work heard (Fix.snd78 over a wheel's job: its fix78 events reach the
// model, which plays them with no error and nothing not finite) and each frame's wheels carrying kb (a kerb's ribs).
// Round 76: the game played live in the page (its audio worklet running the chassis model): a stage started, driven
// (throttle, a slalom of steering, a stop with light braking), the messages reaching the chassis model sampled (each
// frame's body settings, the body description), the model's output listened to through an analyser (level, nothing not
// finite), the worklet's own errors caught; then the replay opened (its recorded events played back) and closed.
// usage: node harness/live76.js PAGE [car id]
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 960, h: 600 }), page = H.page, res = {}, car = process.argv[3] || '';
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(2000);
  res.boot = await page.evaluate(car => {
    window.__m76 = { p: 0, ev: {}, last: null, s: 0, err: null, lv: [], bad: 0 };
    const ci = Snd.chsInit.bind(Snd);
    Snd.chsInit = m => { ci(m); const CH = Snd.CH; if (!CH) return; if (CH.node) CH.node.onprocessorerror = e => (window.__m76.err = String(e && (e.message || e.type)));
      const post = CH.post; CH.post = msg => { const M = window.__m76; if (msg.t === 'p') { M.p++; if (msg.p.b76s) { M.s++; M.b76s = msg.p.b76s; } M.last = msg.p; const W = msg.p.w || []; for (const w of W) { if (w && w.vs > (M.vsMax || 0)) M.vsMax = w.vs; if (w && w.rho > (M.rhoMax || 0)) M.rhoMax = w.rho; } } else if (msg.t === 'ev') M.ev[msg.k] = (M.ev[msg.k] || 0) + 1; post(msg); };
      try { const an = Snd.ctx.createAnalyser(); an.fftSize = 2048; CH.g.connect(an); window.__an76 = an; } catch (e) { window.__m76.anErr = String(e); } };
    if (car && typeof carById === 'function' && carById(car)) { try { G.carId = car; if (typeof pickCar === 'function') pickCar(car); } catch (e) { } }
    return { build: SR86_BUILD, surface: G.T.surface, stage: G.T.label || G.T.type && G.T.type.id, car: G.carId || null };
  }, car);
  console.log('boot', JSON.stringify(res.boot));
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 240000 });
  const listen = async ms => { const t0 = Date.now(); while (Date.now() - t0 < ms) { await page.evaluate(() => { const an = window.__an76; if (!an) return; const b = new Float32Array(an.fftSize); an.getFloatTimeDomainData(b); let e = 0, bad = 0; for (const x of b) { if (!isFinite(x)) bad++; else e += x * x; } window.__m76.lv.push(10 * Math.log10(e / b.length + 1e-20)); window.__m76.bad += bad; }); await sleep(250); } };
  await page.keyboard.down('ArrowUp'); await listen(4000);
  for (let k = 0; k < 6; k++) { const key = k % 2 ? 'ArrowLeft' : 'ArrowRight'; await page.keyboard.down(key); await listen(450); await page.keyboard.up(key); }
  await listen(1500); await page.keyboard.up('ArrowUp');
  await page.keyboard.down('ArrowDown'); await listen(2500); await page.keyboard.up('ArrowDown'); await listen(1500);
  await page.evaluate(() => { const j = { k: 'w0', at: 0, s: 30 }; window.__fx = 0; const T0 = performance.now(); window.__fxI = setInterval(() => { const t = Math.min(30, (performance.now() - T0) / 1000 * 10); Fix.snd78(j, window.__fx, t); window.__fx = t; if (t >= 30) clearInterval(window.__fxI); }, 50); });
  await listen(3800);
  res.live = await page.evaluate(() => { const M = window.__m76, p = M.last || {}, w = p.w && p.w[0] || {};
    return { dsp: Snd.dsp || null, posts: M.p, sent76s: M.s, events: M.ev, err: M.err, anErr: M.anErr || null, bad: M.bad, lv: M.lv.length ? [Math.min(...M.lv).toFixed(1), Math.max(...M.lv).toFixed(1)] : null,
      b76: p.b76 || null, b76s: p.b76s ? Object.keys(p.b76s).length : 'not in the last', ty80: M.b76s ? M.b76s.ty80 : null, mat80: M.b76s ? M.b76s.mat80 : null, key: M.b76s ? M.b76s.key : null, vsMax: M.vsMax, rhoMax: M.rhoMax, wheel0: { bp: w.bp, bt: w.bt, dl: w.dl, fy: w.fy, dv: w.dv, kb: w.kb }, speed: G.car ? Math.round(Math.hypot(G.car.u || 0, G.car.v || 0) * 3.6) : null, brk: G.car && G.car.brk ? G.car.brk.map(t => Math.round(t)) : null, scrK: p.scrK }; });
  console.log('live', JSON.stringify(res.live));
  await page.evaluate(() => finishRun()); await page.waitForFunction(() => G.finShown, { timeout: 60000 }); await sleep(1000);
  const opened = await page.evaluate(() => Replay.openReel({})); await sleep(4000);
  res.replay = await page.evaluate(o => ({ opened: o, on: Replay.on, state: G.state, err: window.__m76.err, posts: window.__m76.p }), opened);
  await page.evaluate(() => Replay.exit()); await sleep(1500);
  console.log('replay', JSON.stringify(res.replay));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
