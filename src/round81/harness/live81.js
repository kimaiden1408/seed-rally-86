// Round 81 (from live80): the space model live in the page - its worklet running beside the engine's and the chassis
// model's, fed by both; a stage started and driven, the views changed (chase, cockpit, bonnet, far), the settings it is
// sent each frame sampled (taps on, combs, late field, cabin, shell), its output listened to through an analyser (level,
// nothing not finite), its processor's errors caught; then the replay opened and closed. Also the place's descriptors
// spaceFrame worked out (SP.last) over the run, and the settings at a few moments saved for the offline renders.
// usage: node harness/live81.js PAGE [car id] [out.json]
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 960, h: 600 }), page = H.page, res = {}, car = process.argv[3] || '', out = process.argv[4];
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(2000);
  if (process.env.SPMODE) await page.evaluate(() => { try { window.AudioWorkletNode = undefined; } catch (e) { } });
  res.boot = await page.evaluate(car => {
    window.__m81 = { p: 0, err: null, chErr: null, lv: [], bad: 0, taps: {}, last: null, saved: [], descr: {}, combs: 0, late: [], cab: 0, ins: 0 };
    const si = Snd.spaceInit.bind(Snd);
    Snd.spaceInit = m => { si(m); const SP = Snd.SP; if (!SP) { window.__m81.noSP = true; return; } if (SP.node) { SP.node.onprocessorerror = e => (window.__m81.err = String(e && (e.message || e.type))); if (SP.node.port) SP.node.port.onmessage = e => { if (e.data && e.data.t === 'stat') { const M = window.__m81; (M.stats || (M.stats = {}))[G.camMode] = (M.stats[G.camMode] || []).concat([e.data.s]); } }; }
      if (Snd.CH && Snd.CH.node) Snd.CH.node.onprocessorerror = e => (window.__m81.chErr = String(e && (e.message || e.type)));
      const post = SP.post; SP.post = msg => { const M = window.__m81; if (msg.t === 'p' && msg.p.t) { M.p++; M.last = msg.p; const t = msg.p.t; for (let k = 0; k < 20; k++) if (t[k * 8] > 0) M.taps[k] = (M.taps[k] || 0) + 1; for (let k = 0; k < 3; k++) if (msg.p.c[k * 5] > 0) M.combs++;
          M.late.push(msg.p.L[3]); if (msg.p.K[0] > 0) M.cab++; if (msg.p.ins) M.ins++; const d = Snd.SP.last; if (d) { const key = [d.set, d.inTun ? 'tun' : '', d.street ? 'street' : '', d.H ? 'deck' : ''].join(''); M.descr[key] = (M.descr[key] || 0) + 1; }
          if (M.p % 90 === 0 && M.saved.length < 12) M.saved.push({ p: JSON.parse(JSON.stringify({ ...msg.p, t: Array.from(msg.p.t), c: Array.from(msg.p.c) })), d: Snd.SP.last, view: G.camMode, x: G.car.x, z: G.car.z }); }
        post(msg); };
      try { const an = Snd.ctx.createAnalyser(); an.fftSize = 2048; SP.g.connect(an); window.__an81 = an; const am = Snd.ctx.createAnalyser(); am.fftSize = 2048; Snd.master.connect(am); window.__anM = am; } catch (e) { window.__m81.anErr = String(e); } };
    if (car && typeof carById === 'function' && carById(car)) { try { G.carId = car; if (typeof pickCar === 'function') pickCar(car); } catch (e) { } }
    return { build: SR86_BUILD, surface: G.T.surface, stage: G.T.label || G.T.type && G.T.type.id, real: !!G.T.real, tunnels: G.T.rwTun ? G.T.rwTun.list.length : 0, car: G.carId || null };
  }, car);
  console.log('boot', JSON.stringify(res.boot));
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 240000 });
  const listen = async ms => { const t0 = Date.now(); while (Date.now() - t0 < ms) { await page.evaluate(() => { const an = window.__an81; if (!an) return; const b = new Float32Array(an.fftSize); an.getFloatTimeDomainData(b); let e = 0, bad = 0; for (const v of b) { if (!Number.isFinite(v)) bad++; else e += v * v; } const M = window.__m81; M.bad += bad; const l = 10 * Math.log10(e / b.length + 1e-12); M.lv.push(l); (M.lvV || (M.lvV = {}))[G.camMode] = (M.lvV[G.camMode] || []).concat([+l.toFixed(1)]); const am = window.__anM; if (am) { const c = new Float32Array(am.fftSize); am.getFloatTimeDomainData(c); let q = 0; for (const v of c) q += v * v; (M.lvM || (M.lvM = {}))[G.camMode] = (M.lvM[G.camMode] || []).concat([+(10 * Math.log10(q / c.length + 1e-12)).toFixed(1)]); } }); await page.evaluate(() => { const SP = Snd.SP; if (SP && SP.node && SP.node.port && Math.random() < 0.25) SP.node.port.postMessage({ t: 'stat' }); }); await sleep(120); } };
  const view = async m => { await page.evaluate(m => { G.camMode = m; }, m); };
  await page.keyboard.down('ArrowUp'); await listen(3500);
  for (const m of [2, 3, 1, 0]) { await view(m); for (let k = 0; k < 3; k++) { const key = k % 2 ? 'ArrowLeft' : 'ArrowRight'; await page.keyboard.down(key); await listen(400); await page.keyboard.up(key); } await listen(1500); }
  await page.keyboard.up('ArrowUp'); await page.keyboard.down('ArrowDown'); await listen(2000); await page.keyboard.up('ArrowDown'); await listen(1500);
  res.live = await page.evaluate(() => { const M = window.__m81, p = M.last || {};
    return { dsp: Snd.dsp || null, sp: !!Snd.SP, noSP: !!M.noSP, posts: M.p, err: M.err, chErr: M.chErr, anErr: M.anErr || null, bad: M.bad, lv: M.lv.length ? [Math.min(...M.lv).toFixed(1), Math.max(...M.lv).toFixed(1)] : null,
      taps: M.taps, combs: M.combs, cabFrames: M.cab, insFrames: M.ins, lateRT: M.late.length ? [Math.min(...M.late).toFixed(2), Math.max(...M.late).toFixed(2)] : null, descr: M.descr, last: Snd.SP && Snd.SP.last, L: p.L, X: p.X, K: p.K, S: p.S, oldRV: !!Snd.RV, oldER: !!Snd.ER, lvV: M.lvV, lvM: M.lvM, stats: M.stats }; });
  console.log('live', JSON.stringify(res.live));
  await page.evaluate(() => finishRun()); await page.waitForFunction(() => G.finShown, { timeout: 60000 }); await sleep(1000);
  const opened = await page.evaluate(() => Replay.openReel({})); await sleep(4000);
  res.replay = await page.evaluate(o => ({ opened: o, on: Replay.on, state: G.state, err: window.__m81.err, posts: window.__m81.p, spOn: Snd.SP && Snd.SP.on }), opened);
  await page.evaluate(() => Replay.exit()); await sleep(1500);
  res.after = await page.evaluate(() => ({ state: G.state, spOn: Snd.SP && Snd.SP.on, err: window.__m81.err }));
  console.log('replay', JSON.stringify(res.replay), 'after', JSON.stringify(res.after));
  if (out) fs.writeFileSync(out, JSON.stringify(await page.evaluate(() => window.__m81.saved)));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
