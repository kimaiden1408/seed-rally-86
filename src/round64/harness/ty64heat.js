// Round 64: where a car's tyres settle. On a level plane of dry tarmac at 25 C air (the game's physics, stepCar): a
// lap's worth of work repeated - a straight at vS km/h for tS seconds, then a circle at vC km/h held at share of the
// car's most cornering for tC seconds - for N rounds; each axle's tread temperature at the end of each part, its wear,
// graining and blistering, the grip factor of its compound. BUILD: {body, cls (a single-seater class), b (build
// choices), tyd ([class starts with, tyre name]) or tydCode}. env: MODEL=ring for the flexible ring.
// node harness/ty64heat.js   env PAGE, BUILD, VS, VC, TS, TC, N, SHARE, AIR
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/site64/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof TY64_SER !== 'undefined', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', 'gp.json'), 'utf8'), BUILD = JSON.parse(process.env.BUILD || '{}');
  const O = { vS: +(process.env.VS || 250), vC: +(process.env.VC || 150), tS: +(process.env.TS || 12), tC: +(process.env.TC || 8), N: +(process.env.N || 12), share: +(process.env.SHARE || 0.9), air: +(process.env.AIR || 25), ring: process.env.MODEL === 'ring' };
  const R = await H.page.evaluate((txt, BUILD, O) => {
    COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); T.air = O.air;
    const p0 = T.pts[T.startIdx + 5], Y0 = p0.y, orig = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, bodyCars, hedgeDrag, surfMix };
    surfaceY = function () { return Y0; }; roadSurfY = function () { return Y0; }; barrierAt = () => null; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {}; hedgeDrag = () => {};
    const sm0 = surfMix; surfMix = function (T2, surf, onR, dist, lat, w, MX, x, z) { return sm0(T2, 'tarmac', true, dist, 0, Math.max(w || 12, 12), MX, x, z, null); };
    const out = {};
    try {
      let S0 = CARS.find(q => q.id === (BUILD.body || 'ballista_v10')); let B = cuClean(cuStockBuild(S0)); if (BUILD.cls) B = fm63Class(B, BUILD.cls); if (BUILD.b) B = cuClean(Object.assign({}, B, BUILD.b));
      if (BUILD.tyd) { const g = TY64_SER.find(s => s[0].startsWith(BUILD.tyd[0])), p = g && g[1].find(q => q[0] === BUILD.tyd[1]); if (!p) throw new Error('no such tyre'); B = cuClean(Object.assign({}, B, { tyd: ty61Code([ty61Axle(ty61AxStr(p[1])), ty61Axle(ty61AxStr(p[2]))]) })); }
      S0 = cuRegister('cu_heat64', B, true); if (!S0) throw new Error('no build');
      const env = { surface: 'tarmac', air: O.air, wet: 0, lay: null, safari: false }, su = setupRec(S0, env), S = setupSpec(S0, su, env), dt = 1 / 240, g = 9.81;
      const TC = S.tyreCx || [S.tyreC, S.tyreC]; out.spec = { mass: S.mass, aero: S.aero, tyres: S.tyreSize, comp: TC.map(c => [c.name, c.Topt, c.win, c.x64 || null]), blanket: S.blanket || null, pCold: S.pCold };
      const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('off'); initTyres(c, T, S, 0); c.psi = p0.h; c.u = O.vS / 3.6; for (const w of c.w) w.omega = c.u / wheelOf(S).R;
      out.t0 = c.tyre.map(t => Math.round(t.T));
      const opts = O.ring ? { ft: true } : {}, rd = () => { const t = c.tyre, a = (i, j, k) => (t[i][k] + t[j][k]) / 2; return { T: [Math.round(a(0, 1, 'T')), Math.round(a(2, 3, 'T'))], w: [+(a(0, 1, 'w') * 100).toFixed(1), +(a(2, 3, 'w') * 100).toFixed(1)], gr: [+(((t[0].gr || 0) + (t[1].gr || 0)) / 2).toFixed(2), +(((t[2].gr || 0) + (t[3].gr || 0)) / 2).toFixed(2)], bl: [+(((t[0].bl || 0) + (t[1].bl || 0)) / 2).toFixed(2), +(((t[2].bl || 0) + (t[3].bl || 0)) / 2).toFixed(2)], p: [+a(0, 1, 'p').toFixed(2), +a(2, 3, 'p').toFixed(2)] }; };
      const Rr = S.tyRAx ? S.tyRAx[1] : wheelOf(S).R; let tm = 1; const thr = want => { const srr = c.u > 2 ? Math.max(c.w[2].omega, c.w[3].omega) * Rr / c.u - 1 : 0; tm = clamp(tm + (srr > 0.1 ? -6 : 3) * dt, 0.05, 1); return Math.min(want, tm); };
      // (its most cornering at vC: a second car, warm, the steering raised slowly - as fm63phys's circles)
      { const c2 = makeCar(S, T, T.startIdx + 5); c2.dmg = newDamage('off'); initTyres(c2, T, S, 0); for (const ty of c2.tyre) ty.T = TC[0].Topt; c2.psi = p0.h; c2.u = O.vC / 3.6; for (const w of c2.w) w.omega = c2.u / wheelOf(S).R; const v0 = O.vC / 3.6, aW = []; let aMax = 0;
        for (let t = 0; t < 14; t += dt) { const sp = Math.hypot(c2.u, c2.v); stepCar(c2, S, { steer: 0.6 * t / 14, throttle: clamp((v0 - sp) * 0.5 + 0.25, 0, 1), brake: sp > v0 + 1 ? 0.2 : 0, handbrake: false, auto: true }, dt, T, opts);
          aW.push(Math.abs(c2.r || 0) * sp / g); if (aW.length > 120) aW.shift(); if (aW.length === 120 && Math.abs(sp - v0) < 4) aMax = Math.max(aMax, aW.reduce((x, y) => x + y, 0) / 120); }
        out.latRef = +aMax.toFixed(2); }
      out.rounds = []; let steer = 0, latMax = 0, dist = 0;
      for (let n = 0; n < O.N; n++) {
        for (let t = 0; t < O.tS; t += dt) { const sp = Math.hypot(c.u, c.v), v0 = O.vS / 3.6; steer += (0 - steer) * Math.min(1, dt * 4);
          stepCar(c, S, { steer, throttle: thr(clamp((v0 - sp) * 0.4 + 0.3, 0, 1)), brake: sp > v0 + 2 ? 0.3 : 0, handbrake: false, auto: true }, dt, T, opts); dist += sp * dt; if (!isFinite(c.u)) { out.nan = 'straight ' + n; break; } }
        const a = rd(); let aw = 0; const want = O.share * out.latRef;
        // (the bend: braked to vC, the steering fed in until it corners at the share of its most asked, and held there)
        for (let t = 0; t < O.tC; t += dt) { const sp = Math.hypot(c.u, c.v), v0 = O.vC / 3.6, slow = sp < v0 + 3, lat = Math.abs(c.r || 0) * sp / g; aw += (lat - aw) * Math.min(1, dt * 4);
          steer = clamp(steer + (slow ? 0.06 * (want - aw) : -0.5 * steer) * dt * 4, 0, 0.6);
          stepCar(c, S, { steer, throttle: thr(clamp((v0 - sp) * 0.5 + 0.35, 0, 1)), brake: sp > v0 + 1.5 ? 0.7 : 0, handbrake: false, auto: true }, dt, T, opts); dist += sp * dt; if (aw > latMax) latMax = aw; if (!isFinite(c.u)) { out.nan = 'bend ' + n; break; } }
        const b = rd(); out.rounds.push({ n, straight: a.T, bend: b.T, lat: +aw.toFixed(2), w: b.w, gr: b.gr, bl: b.bl, p: b.p, kmh: Math.round(Math.hypot(c.u, c.v) * 3.6) }); if (out.nan) break; }
      out.km = +(dist / 1000).toFixed(1); out.latMax = +latMax.toFixed(2);
      out.gk = [0, 2].map(i => { const tw = c.tyre[i], C = TC[i ? 1 : 0], dT = (tw.T - C.Topt) / C.win; return +(Math.max(C.gkMin || 0.86, dT < 0 ? 1 - 0.12 * Math.pow(Math.max(0, -dT - 0.35), 2) : 1 - 0.15 * Math.pow(Math.max(0, dT - 0.25), 2)) * (C.x64 ? ty64K(tw, C) : 1)).toFixed(3); });
    } catch (e) { out.err = String(e && e.stack || e).slice(0, 400); }
    finally { surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; barrierAt = orig.barrierAt; edgeAt = orig.edgeAt; bodySolids = orig.bodySolids; bodyCars = orig.bodyCars; hedgeDrag = orig.hedgeDrag; surfMix = orig.surfMix; }
    return out; }, txt, BUILD, O);
  const r = R.rounds || [], last = r[r.length - 1] || {};
  console.log(JSON.stringify({ build: BUILD, spec: R.spec, t0: R.t0, latRef: R.latRef, km: R.km, first: r[0], mid: r[Math.floor(r.length / 2)], last, gk: R.gk, rounds: r.map(q => [q.straight, q.bend, q.lat, q.kmh, q.gr, q.bl, q.w]), nan: R.nan, err: R.err, errors: H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 3) }));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
