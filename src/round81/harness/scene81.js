// Round 81: the space model's settings where the car stands in chosen places, as the game works them out (spaceFrame):
// a stage loaded (the page's own, or a real course's pack), the car put at road points of each kind of place (the zone's
// setting: forest, farm, village, open, mountain; in a real tunnel, deep in it and by its mouths; under a bridge), driven
// a moment, the view set; each place's posted settings and descriptors kept for the offline renders (harness/space81.js).
// usage: node harness/scene81.js PAGE out.json [pack] [car]
const L = require('./lib46'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const PAGE = process.argv[2], OUT = process.argv[3], spec = process.argv[4] || '', car = process.argv[5] || 'katana_evo', RREF = +(process.env.RREF || 0);
  const typ = /^type=/.test(spec) ? spec.slice(5).split(':') : null, pack = typ ? '' : spec;
  const H = await L.open(PAGE, { w: 800, h: 450, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(2000);
  const raw = pack ? fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json')) : null, txt = raw ? (raw[0] === 0x1f && raw[1] === 0x8b ? require('zlib').gunzipSync(raw) : raw).toString('utf8') : null;
  const info = await page.evaluate((txt, car, typ) => {
    window.__s81 = { last: null };
    const si = Snd.spaceInit.bind(Snd); Snd.spaceInit = m => { si(m); const SP = Snd.SP; if (!SP) return; const post = SP.post; SP.post = msg => { if (msg.t === 'p' && msg.p.t) window.__s81.last = JSON.parse(JSON.stringify({ ...msg.p, t: Array.from(msg.p.t), c: Array.from(msg.p.c) })); post(msg); }; };
    if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear';
    if (txt) { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }
    else if (typ) { FIRST.stage = false; COND.reg = typ[0]; COND.sss = false; setSeed(typ[1] || '88', { force: true }); }
    const S = CARS.find(q => q.id === car) || CARS[0]; pickCar(S); startRun();
    const P = G.T.pts, sets = {}; P.forEach((p, i) => { const k = p.set || 'none'; (sets[k] || (sets[k] = [])).push(i); });
    const U = G.T.rwTun; return { n: P.length, sets: Object.fromEntries(Object.entries(sets).map(([k, v]) => [k, [v.length, v[Math.floor(v.length / 2)]]])), tun: U ? U.list.map(t => ({ a: t.a, b: t.b, Hi: t.Hi, crown: t.crown, arch: !!t.arch, len: t.len })) : [], decks: (() => { const D = sp81Decks(G.T); return D ? [...D.keys()].slice(0, 8) : []; })(), type: G.T.type && G.T.type.id, real: !!G.T.real };
  }, txt, car, typ);
  if (RREF) await page.evaluate(r => { const f = () => { if (Snd.SP) Snd.SP.rRefT = r; else setTimeout(f, 200); }; f(); }, RREF);
  console.log('stage', JSON.stringify(info));
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 120000 }); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 120000 }).catch(() => { });
  const spots = [];
  for (const [k, v] of Object.entries(info.sets)) if (k !== 'none') spots.push({ name: k, i: v[1] });
  if (!spots.length) spots.push({ name: 'start', i: 20 });
  { const t = info.tun.slice().sort((x, y) => y.len - x.len)[0]; if (t) { spots.push({ name: 'tunnel-mid' + (t.arch ? '-arch' : '-box'), i: Math.round((t.a + t.b) / 2) }); spots.push({ name: 'tunnel-in-10m', i: t.a + 5 }); spots.push({ name: 'tunnel-in-3m', i: t.a + 2 }); spots.push({ name: 'before-tunnel', i: Math.max(2, t.a - 25) }); } }
  for (const k of info.decks.slice(0, 2)) spots.push({ name: 'under-deck', i: k });
  const res = [];
  for (const sp of spots) for (const view of [0, 2]) {
    const r = await page.evaluate(async (i, view) => {
      placeCar(i); G.camMode = view; const c = G.car; c.u = 0; // (standing: the camera settled behind it, its running distance too)
      await new Promise(z => setTimeout(z, 3500)); const pE = Snd.N && Snd.N.pE;
      return { rAvg: pE && pE.rAvg, p: window.__s81.last, d: Snd.SP && Snd.SP.last, hint: G.car.hint, set: G.T.pts[G.car.hint | 0].set || null, view: G.camMode, cam: [camera.position.x, camera.position.y, camera.position.z], car: [G.car.x, G.car.y, G.car.z] };
    }, sp.i, view);
    r.name = sp.name; r.i = sp.i; res.push(r);
    const p = r.p || {}; console.log(sp.name, 'view', view, 'rAvg', r.rAvg && r.rAvg.toFixed(2), 'i', sp.i, 'hint', r.hint, 'set', r.set, 'd', JSON.stringify(r.d), 'taps', p.t ? [...Array(20).keys()].filter(k => p.t[k * 8] > 0).join(',') : '-', 'combs', p.c ? [0, 1, 2].filter(k => p.c[k * 5] > 0).join(',') : '-');
  }
  fs.writeFileSync(OUT, JSON.stringify({ info, res }));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
