// Round 51: a tyre over a step, on the game's own car and physics. The ground is made a level plane (surfaceY and
// roadSurfY answer it: the course only places the car, on a long straight of a real course with nothing beside it),
// with one obstacle across the left wheels' path (0.2 to 3 m left of the car's line): a step up h high, 4 m long, then
// down again (STEP), or a cleat h high and 12 cm long (CLEAT); or (TELE) the ground under the left wheels jumping h
// higher everywhere at once as the car passes the place - what a course does where its surface is not continuous (a
// seam between two parts of its road, the car found on another part); or (DOWN) the ground under the left wheels dropping
// h for good past the place: the wheels fly off the edge and land at speed. The car is started on the plane at the speed, 60 m before
// it, its line held by a steady driver, and what each wheel takes from 5 m before it to 1.5 s after is kept: its
// hardest load (kN), the suspension's hardest closing speed (m/s, compressing), the bump stops' hardest closing speed
// (stopV, which the damage model reads as a landing), and the blows the damage model was given; Math.random seeded so
// that a run repeats exactly.
// node harness/rig51.js   env PAGE (default work/site50/index.html), PACK (gp), FT (1 ring, 0 classic, default both),
// H (heights, m, comma list), V (speeds, m/s), KIND (step,cleat)
const L = require('./lib46'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site50/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync((process.env.PACKS || 'work/site50/real') + '/' + (process.env.PACK || 'gp') + '.json', 'utf8');
  const Hs = (process.env.H || '0.02,0.04,0.06,0.08,0.1,0.13,0.16').split(',').map(Number), Vs = (process.env.V || '10,20,30,45').split(',').map(Number), KS = (process.env.KIND || 'step,cleat').split(','), FTs = process.env.FT != null ? [process.env.FT === '1'] : [false, true];
  const R = await H.page.evaluate((txt, Hs, Vs, KS, FTs) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    const P = T.pts, cN = T.cN || P.length; let bi = -1, bl = 0;
    for (let i = 0; i < cN - 1;) { let j = i; while (j < cN - 1 && Math.abs(wrapAngle(P[j + 1].h - P[i].h)) < 0.01 && P[j].w > 9) j++; if (j - i > bl) { bl = j - i; bi = i; } i = j + 1; }
    const p0 = P[bi], fx = Math.sin(p0.h), fz = Math.cos(p0.h), lx = Math.cos(p0.h), lz = -Math.sin(p0.h), Y0 = p0.y, U0 = Math.min(bl * STEP - 20, 140);
    const orig = { surfaceY, roadSurfY }; let OB = null;
    const plane = (x, z) => { const u = (x - p0.x) * fx + (z - p0.z) * fz, v = (x - p0.x) * lx + (z - p0.z) * lz; let y = Y0; if (OB && v > 0.2 && v < 3) { if (OB.k === 'step' && u >= U0 && u < U0 + 4) y += OB.h; else if (OB.k === 'cleat' && u >= U0 && u < U0 + 0.12) y += OB.h; else if (OB.k === 'tele' && OB.on) y += OB.h; else if (OB.k === 'down' && u >= U0) y -= OB.h; } return y; };
    surfaceY = function (T2, info, x, z) { return plane(x, z); }; roadSurfY = function (T2, s, lat, w) { const x = p0.x + fx * (s - bi * STEP) + lx * lat, z = p0.z + fz * (s - bi * STEP) + lz * lat; return plane(x, z); };
    const base = CARS.find(s => s.id === G.spec.id) || CARS[0], env = { surface: 'tarmac', air: 15, wet: 0, lay: null, safari: false }, S = setupSpec(base, setupRec(base, env), env); ftPrep(S);
    const out = [], wasR = Math.random, wasHit = dmgHit;
    try {
      for (const ft of FTs) for (const kind of KS) for (const h of Hs) for (const v of Vs) {
        let seed = 12345; Math.random = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
        OB = { k: kind, h }; const i0 = bi + Math.round((U0 - 60) / STEP), c = makeCar(S, T, i0); c.dmg = newDamage('real'); initTyres(c, T, S, 0); c.psi = p0.h; c.u = v; for (const w of c.w) w.omega = v / wheelOf(S).R;
        const hits = []; dmgHit = function (cc, k, x, y, z, nx, ny, nz, dv, w) { if (cc === c) hits.push(k + ':' + (+dv).toFixed(1)); return wasHit.apply(this, arguments); };
        const pk = [0, 1, 2, 3].map(() => ({ F: 0, cl: 0, sv: 0 })), dt = 1 / 240, Fs = S.mass * 9.81 / 4; let t = 0, steer = 0, rec = false, tEnd = 1e9;
        for (; t < 12 && t < tEnd; t += dt) { const u = (c.x - p0.x) * fx + (c.z - p0.z) * fz, vv = (c.x - p0.x) * lx + (c.z - p0.z) * lz, want = wrapAngle(p0.h - c.psi) - vv * 0.08; steer += (clamp(want * 4, -1, 1) - steer) * 0.5;
          const sp = Math.hypot(c.u, c.v); stepCar(c, S, { steer, throttle: sp < v ? clamp((v - sp) * 0.8, 0, 1) : 0, brake: sp > v + 0.5 ? clamp((sp - v) * 0.3, 0, 1) : 0, handbrake: false, auto: true }, dt, T, ft ? { ft: true } : {});
          if (!rec && u > U0 - 5 - 2) rec = true; if (OB.k === 'tele' && !OB.on && u > U0) OB.on = true; if (rec && tEnd > 1e8 && u > U0 + 2) tEnd = t + 1.5; if (rec) { let air = 0; for (const w of c.w) if (!(w.Fz > 0)) air++; c._airS = (c._airS || 0) + (air >= 2 ? dt : 0); }
          if (rec) for (let w = 0; w < 4; w++) { const wh = c.w[w]; pk[w].F = Math.max(pk[w].F, wh.Fz || 0); pk[w].cl = Math.max(pk[w].cl, -(wh.Ld || 0)); pk[w].sv = Math.max(pk[w].sv, wh.stopV || 0); } }
        const D = c.dmg;
        out.push({ ft, kind, h, v, F: pk.map(q => +(q.F / 1000).toFixed(1)), Fx: +(Math.max(...pk.map(q => q.F)) / Fs).toFixed(1), cl: pk.map(q => +q.cl.toFixed(1)), sv: pk.map(q => +q.sv.toFixed(1)), hits: hits.filter(x => !/^scrape/.test(x)), news: D.news.slice(), off: D.w.map(w => w.off ? 1 : 0).join(''), flat: D.w.map(w => w.flat ? 1 : 0).join(''), arm: D.w.map(w => +(w.arm).toFixed(2)), air: +(c._airS || 0).toFixed(3) });
      } } finally { Math.random = wasR; dmgHit = wasHit; surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; }
    return { straight: bl * STEP, U0, out }; }, txt, Hs, Vs, KS, FTs);
  console.log('straight', R.straight, 'obstacle at', R.U0);
  for (const o of R.out) console.log([o.ft ? 'ring   ' : 'classic', o.kind, 'h', o.h, 'v', o.v, 'Fmax/static', o.Fx, 'F kN', o.F.join('/'), 'closing', o.cl.join('/'), 'stopV', o.sv.join('/'), 'flat', o.flat, 'off', o.off, 'air2', o.air, 'hits', o.hits.join(','), o.news.join('; ')].join(' '));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
