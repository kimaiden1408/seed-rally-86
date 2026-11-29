// Round 55 checks on a build: the ring car driven by fixed inputs down a seeded stage, a flashback's copy taken and the
// same 3 s driven twice from it (bit-identical, the ring's new per-wheel state carried in the car), and the cost of a
// ring step against the classic's (ms per car step, a seeded tarmac stage, 2400 steps each). node harness/ft55chk.js PAGE
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2] || 'work/site55/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof stepCar === 'function' && typeof Flash === 'object' && typeof ftPrep === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const R = await H.page.evaluate(() => {
    const out = {}, T = dressRoad(generateStage('41', { type: 'lanes' }), { time: 'midday', wx: 'clear', wet: 0 }, REGIONS.lanes, 12), base = CARS.find(s => s.id === 'vireo_4t');
    const env = { surface: T.surface, air: T.air, wet: 0, lay: null, safari: false }, S = setupSpec(base, setupRec(base, env), env); ftPrep(S); resetStones(T);
    const inpAt = t => ({ steer: 0.12 * Math.sin(t * 0.9), throttle: t % 4 < 3 ? 0.6 : 0, brake: t % 4 < 3 ? 0 : 0.4, handbrake: false, auto: true });
    const drive = (c, t0, n, rec) => { const dt = 1 / 240; for (let s = 0; s < n; s++) { stepCar(c, S, inpAt(t0 + s * dt), dt, T, { ft: true }); c.ev.length = 0; if (rec) rec.push(c.x, c.z, c.yb, c.u, c.w[0].Fz, c.w[0].ftFzS || 0, c.tyre[0].Tb ? c.tyre[0].Tb[2] : c.tyre[0].T); } };
    // (two runs from the same start, the stage's stones put back between them, and a flashback's copy of the car taken
    // half way through the first and driven on: all three the same, step for step)
    const a = [], b = [], f = []; let snap = null, seed = 1; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }, mr = Math.random; Math.random = rnd;
    let sMid = 0;
    { seed = 1; resetStones(T); const c = makeCar(S, T, T.startIdx + 3); c.dmg = newDamage('off'); initTyres(c, T, S, 0); drive(c, 0, 720); snap = Flash.copy(c); sMid = seed; drive(c, 3, 720, a); out.speedA = +(Math.hypot(c.u, c.v) * 3.6).toFixed(1); }
    { seed = 1; resetStones(T); const c = makeCar(S, T, T.startIdx + 3); c.dmg = newDamage('off'); initTyres(c, T, S, 0); drive(c, 0, 720); drive(c, 3, 720, b); }
    { seed = 1; resetStones(T); const c0 = makeCar(S, T, T.startIdx + 3); c0.dmg = newDamage('off'); initTyres(c0, T, S, 0); drive(c0, 0, 720); seed = sMid; const c2 = Flash.copy(snap); drive(c2, 3, 720, f); }
    Math.random = mr;
    const c = { u: 0, v: 0, w: [{}, {}, {}, {}] };
    const cmp = (x, y) => { let same = x.length === y.length, maxd = 0; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); if (d > maxd) maxd = d; if (x[i] !== y[i]) same = false; } return { same, maxd }; };
    out.repeat = cmp(a, b); out.flash = cmp(a, f); out.n = a.length / 7; out.hasFzS = snap.w.map(w => +(w.ftFzS || 0).toFixed(0)); out.inpSteer = 'sin';
    // cost
    const cost = ft => { const c3 = makeCar(S, T, T.startIdx + 3); c3.dmg = newDamage('off'); initTyres(c3, T, S, 0); const dt = 1 / 240; for (let s = 0; s < 480; s++) { stepCar(c3, S, inpAt(s * dt), dt, T, ft ? { ft: true } : {}); c3.ev.length = 0; }
      const t0 = performance.now(); for (let s = 480; s < 2880; s++) { stepCar(c3, S, inpAt(s * dt), dt, T, ft ? { ft: true } : {}); c3.ev.length = 0; } return +((performance.now() - t0) / 2400).toFixed(4); };
    out.costRing = cost(true); out.costClassic = cost(false); out.costRing2 = cost(true);
    const F = ftRing(tyreBuild(S)[0], wheelOf(S), tyrePoptOf(S.tyreC)); out.cache = { modal: F.mc.size, kernels: F.kcache.size };
    return out; });
  console.log(JSON.stringify(R)); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
