// Round 62: the single-seater's driver as the crew's own model, and the lens from the driver's seat.
//  f1: the driver as built (seat, joints in the design frame, triangles, the helmet's top) and whether any of him or his
//      pedals stands outside the tub: forward of the cockpit inside the nose's section, in the cockpit inside its walls
//      and over its floor (the head and neck, above the cockpit's sides, are free); then 40 s of driving, a start, a jump,
//      a blow, a roll and the three kinds of finish, moved by the crew's animation (no error; the hands on the rim
//      while driving; the head left out in the driver's own view; the handbrake held does nothing).
//  reg: every other car's crew (Math.random seeded the same): its mesh and rest pose, and 4 s of the same driving
//      moved by the crew's animation, hashed - the same hashes on round 61's build mean those crews are built and move
//      exactly as before.
//  view: the lens chosen for a set of screens (one screen of each shape, three screens) and the old choices kept or not.
// node harness/fm62crew.js PAGE OUT.json [reg-only]
const { open } = require('./lib'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2] || 'work/site62/index.html', OUT = process.argv[3] || 'work/r62/results/crew62.json', regOnly = process.argv[4] === 'reg';
  const H = await open(PAGE, { w: 800, h: 500 });
  await H.page.waitForFunction(() => typeof carFactory !== 'undefined' && typeof CrewAnim === 'function' && typeof View !== 'undefined', { timeout: 180000 });
  await new Promise(r => setTimeout(r, 1500));
  const R = await H.page.evaluate(async regOnly => {
    const out = {};
    const fnv = (h, x) => { const f = new Float32Array([x]), b = new Uint8Array(f.buffer); for (let i = 0; i < 4; i++) h = Math.imul(h ^ b[i], 16777619) >>> 0; return h; };
    const seed = n => { let s = n >>> 0 || 1; Math.random = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) / 16777216; }; };
    const rnd0 = Math.random;
    // the driving each crew is given: frame i of n (60 a second), as crewDrive gives it
    const drive = (S, i, n, extra) => { const t = i / 60, ph = i / n, gears = S.gears ? S.gears.length : 5;
      const s = { steer: Math.sin(t * 1.7) * (S.lock || 0.6) * 0.8, lock: S.lock || 0.6, gear: 1 + Math.floor(t / 1.5) % gears, gears, rpm: 3000 + 4000 * (t % 1.5) / 1.5, redline: S.redline || 7000,
        thr: (t % 3) < 2 ? 0.9 : 0, brk: (t % 3) >= 2 ? 0.8 : 0, hb: (t % 7) > 6.2, speed: 25, slip: 0.1 * Math.sin(t), slide: 0, rough: 0.5, rock: 0, mode: 'run', cd: 0, auto: true,
        talk: (t % 2) < 0.6 ? 1 : 0, talkStart: (i % 120) === 0, cockpit: false, stuck: false, mood: null, air: 0, crank: false };
      if (ph < 0.12) { s.mode = 'grid'; s.cd = 6 - t; s.speed = 0; s.gear = 1; s.thr = 0.3; }
      return Object.assign(s, extra ? extra(t, ph) : {}); };
    const bonesHash = (A, h) => { for (const b of A.B) { if (!b) continue; for (const v of [b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w]) h = fnv(h, v); } return h; };
    // ---- every other car's crew, as before ----
    out.reg = {};
    for (const S of CARS) { if (S.id === 'ballista_v10') continue;
      try { seed(1234); const m = buildCarMesh(S, false, false), C = m.crewRig; if (!C) { out.reg[S.id] = 'no crew'; dropCarMesh(m); continue; }
        let g = 2166136261; for (const M of [C.mesh, C.low]) { const P = M.geometry.attributes.position.array; for (let i = 0; i < P.length; i += 7) g = fnv(g, P[i]); g = fnv(g, P.length); }
        for (const d of C.R.bones) for (const v of d.at) g = fnv(g, v);
        m.root.updateMatrixWorld(true); const A = new CrewAnim(m, S); let h = 2166136261; const n = 240;
        for (let i = 0; i < n; i++) { A.update(1 / 60, drive(S, i, n)); if (i % 60 === 59) h = bonesHash(A, h); }
        out.reg[S.id] = [g.toString(16), h.toString(16)]; dropCarMesh(m); }
      catch (e) { out.reg[S.id] = 'error: ' + String(e && e.stack || e).slice(0, 300); } }
    Math.random = rnd0;
    if (regOnly) return out;
    // ---- the single-seater's driver ----
    const S = CARS.find(q => q.id === 'ballista_v10'), m = buildCarMesh(S, false, false), C = m.crewRig, aF = S.wb * (1 - S.wf), r3 = x => Math.round(x * 1000) / 1000, Pu = p => [r3(p[0]), r3(p[1]), r3(p[2] - aF)];
    const f1 = out.f1 = { crewRig: !!C, eyeCam: Pu(m.eye.position.toArray()), I_head: m.I.head, wheelBone: m.I.wheel && m.I.wheel.name };
    if (C) { const R = C.R, J = R.J.D, ST = R.seat;
      f1.solo = R.solo; f1.noClutch = R.noClutch; f1.people = Object.keys(R.J); f1.bones = R.bones.length; f1.tris = [C.mesh, C.low].map(M => (M.geometry.index ? M.geometry.index.count : M.geometry.attributes.position.count) / 3);
      f1.seat = { reclineDeg: +(ST.a * 180 / Math.PI).toFixed(1), cushion: r3(ST.cushion), hipY: r3(ST.Hy), hipU: r3(ST.Hz - aF), back: r3(ST.back - aF), front: r3(ST.front - aF) };
      f1.joints = {}; for (const k of ['eye', 'helm', 'atlas', 'neck', 'H', 'shL', 'elL', 'wrL', 'hipL', 'knL', 'anL', 'knR', 'anR']) f1.joints[k] = Pu(J[k]);
      f1.pedals = R.pedals.map(p => Pu(p.pad)); f1.rests = R.rests.map(p => Pu(p.c));
      // (each vertex at rest, by the bone it hangs on; the helmet's top: the highest of the head's)
      const G = C.mesh.geometry, P = G.attributes.position.array, SI = G.attributes.skinIndex.array, SW = G.attributes.skinWeight.array, names = R.bones.map(d => d.name);
      const T = FM62.tub, at = u => { for (let i = 0; i < T.length - 1; i++) if (T[i][0] >= u && T[i + 1][0] <= u) { const f = (T[i][0] - u) / (T[i][0] - T[i + 1][0] || 1), A = T[i], B = T[i + 1];
          return A.map((v, j) => j === 0 ? u : v == null || B[j] == null ? (f < 0.5 ? v : B[j]) : v + (B[j] - v) * f); } return null; };
      const inPoly = (x, y, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
      let top = -9; const outN = {}, outMax = {}, outEx = {}, n = P.length / 3;
      for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], u = P[i * 3 + 2] - aF; let bi = SI[i * 4], bw = SW[i * 4]; for (let k = 1; k < 4; k++) if (SW[i * 4 + k] > bw) { bw = SW[i * 4 + k]; bi = SI[i * 4 + k]; }
        const nm = names[bi] || '?'; if (/Head|Jaw|Brow|Mouth/.test(nm)) top = Math.max(top, y);
        const q = at(u); let bad = 0;
        if (!q) bad = u < -2.08 ? 0 : 1;
        else if (q[4] != null) { if (u < -1.8) { if (y < q[5] && !inPoly(x, y, fm62TubLoop(q.slice(1)))) bad = 1; } else if (!inPoly(x, y, fm62TubLoop(q.slice(1)))) bad = 1; }
        else if (y < q[5] - 0.004 && (Math.abs(x) > fm62Wall(q.slice(1), y) - 0.002 || y < q[7] - 0.002)) bad = 1;
        if (bad) { outN[nm] = (outN[nm] || 0) + 1; outMax[nm] = Math.max(outMax[nm] != null ? outMax[nm] : -9, u); const L = outEx[nm] || (outEx[nm] = []); if (L.length < 4) L.push([r3(x), r3(y), r3(u)]); } }
      f1.helmetTop = r3(top); f1.outside = outN; f1.outsideEx = outEx; f1.outsideU = Object.fromEntries(Object.entries(outMax).map(([k, v]) => [k, r3(v)]));
      // ---- driven: the start, laps of steering, a jump, a blow, a roll, the finishes, on show ----
      const A = new CrewAnim(m, S), hand = k => A.bodyPos(A.b('DHand' + k)), rim = () => A.wheel.parent.position;
      let err = null, frames = 0, gap = 0, gapN = 0, headHid = null, hbMoved = 0, wallIn = 0, wallAt = null; const n2 = 60 * 40, root = m.root, WL = R.walls;
      // (how far an arm goes into the cockpit's walls: its shoulder-elbow-wrist line sampled, each point a ball of the arm's
      // radius, below the sides' tops)
      const intoWall = () => { let w = 0, at = null; if (!WL) return [0, null]; for (const k of ['L', 'R']) { const S0 = A.bodyPos(A.b('DArm' + k)), E0 = A.bodyPos(A.b('DFore' + k)), W0 = A.bodyPos(A.b('DHand' + k));
          for (const [P0, P1, r] of [[S0, E0, 0.05], [E0, W0, 0.042]]) for (let q = 0; q <= 8; q++) { const p = [0, 1, 2].map(j => P0[j] + (P1[j] - P0[j]) * q / 8), d = Math.abs(p[0]) + r - WL(p[2], p[1]); if (d > w) { w = d; at = [r3(p[0]), r3(p[1]), r3(p[2] - aF), k]; } } }
        return [w, at]; };
      root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); m.root.updateMatrixWorld(true);
      for (let i = 0; i < n2 && !err; i++) { const t = i / 60;
        let ex = null;
        if (t > 14 && t < 15.5) ex = () => ({ air: t - 14 }); // (over a jump)
        if (t > 22 && t < 22.05) root.position.y += 0.6; // (a blow: the car thrown)
        if (t > 26 && t < 28) root.rotation.z = Math.PI * Math.min(1, (t - 26) / 0.5); else if (t >= 28 && t < 28.2) root.rotation.z = 0;
        if (t > 30 && t < 32) ex = () => ({ mode: 'finish', mood: 'best', speed: 2 }); else if (t >= 32 && t < 33) ex = () => ({ mode: 'run' });
        else if (t >= 33 && t < 35) ex = () => ({ mode: 'finish', mood: 'bad', speed: 2 }); else if (t >= 35 && t < 36) ex = () => ({ mode: 'run' });
        else if (t >= 36 && t < 38) ex = () => ({ mode: 'finish', mood: 'ok', speed: 2 }); else if (t >= 38) ex = () => ({ mode: 'show', crank: t < 38.6, speed: 0, gear: 0 });
        if (t > 10 && t < 12) { const e0 = ex; ex = () => Object.assign(e0 ? e0() : {}, { cockpit: true }); }
        m.root.updateMatrixWorld(true);
        try { A.update(1 / 60, drive(S, i, n2, ex)); frames++; } catch (e) { err = String(e && e.stack || e).slice(0, 500); break; }
        // (the hands while driving: how far each wrist is from the rim's circle, in its plane)
        if (t > 4 && t < 10 && A.hand.L.mode === 'wheel' && A.hand.R.mode === 'wheel') { for (const k of ['L', 'R']) { const w = hand(k), c = rim(), d = Math.hypot(w[0] - c.x, w[1] - c.y, w[2] - c.z); gap = Math.max(gap, Math.abs(d - A.R.wheelR)); gapN++; } }
        if (t > 11 && t < 11.1) headHid = A.b('DNeck').scale.x;
        if (t > 3 && t < 10) { const [w, at] = intoWall(); if (w > wallIn) { wallIn = w; wallAt = at; } }
        if (A.hbK > 0) hbMoved++; }
      f1.anim = { frames, error: err, armIntoWallMax: r3(wallIn), armIntoWallAt: wallAt, wristRimMax: r3(gap), wristSamples: gapN, headScaleInCockpit: headHid, handbrakeMoved: hbMoved, acts: A.act.D ? A.act.D.k : null };
      root.position.set(0, 0, 0); root.rotation.set(0, 0, 0);
    }
    dropCarMesh(m);
    // ---- the lens ----
    const V = View, keep = { aspect: V.aspect, lifeV: V.lifeV, trio: V.trio, picMM: V.picMM, distCm: V.distCm }, s0 = JSON.parse(JSON.stringify(V.s));
    const lens = (fov, a, L) => { V.aspect = () => a; V.lifeV = () => L; V.trio = () => false; V.s.fov = fov; const v = V.near(); return [v, +V.across(v).toFixed(1)]; };
    out.view = { def: VIEW_DEF.fov, v: VIEW_DEF.v, one: {} };
    for (const [k, a, L] of [['27in monitor 16:9 at 70 cm', 16 / 9, 27], ['15.6in laptop 16:9 at 55 cm', 16 / 9, 20], ['16:10 laptop', 1.6, 21], ['4:3 tablet', 4 / 3, 22], ['21:9 monitor', 21 / 9, 23], ['32:9 monitor at 80 cm', 32 / 9, 24], ['phone on its side 19.5:9', 19.5 / 9, 11], ['phone upright', 9 / 19.5, 24], ['TV 55in at 2.3 m', 16 / 9, 17]])
      out.view.one[k] = { driver: lens('driver', a, L), auto: lens('auto', a, L), life: lens('life', a, L) };
    Object.assign(V, keep); V.trio = () => true; V.picMM = () => [597.9, 336.3]; V.distCm = () => 70; V.aspect = () => 597.9 / 336.3;
    out.view.three = {};
    for (const side of [60, 30, 0]) { V.s.side = side; V.s.bezel = 12; V.s.fov = 'driver'; const L = V.lifeV(), v = V.near(); out.view.three['27in x3 at 70 cm, turned ' + side] = { life: [+L.toFixed(2), +V.span3(L).toFixed(1)], driver: [v, +V.span3(v).toFixed(1)] }; }
    Object.assign(V, keep); V.s = s0;
    // ---- the choices kept from before ----
    const kept = {}; const save = lsGet('sr86.view', null);
    for (const [k, o] of [['none', null], ['v1 auto', { v: 1, fov: 'auto' }], ['v1 life', { v: 1, fov: 'life' }], ['v1 manual', { v: 1, fov: 'manual', man: 55 }], ['v2 auto', { v: 2, fov: 'auto' }], ['v2 driver', { v: 2, fov: 'driver' }]]) {
      if (o) lsSet('sr86.view', o); else try { localStorage.removeItem('sr86.view'); } catch (e) { } const d = V.load(); kept[k] = d.fov + (d.fov === 'manual' ? ' ' + d.man : ''); }
    if (save) lsSet('sr86.view', save); else try { localStorage.removeItem('sr86.view'); } catch (e) { } V.load();
    out.view.kept = kept;
    return out; }, regOnly);
  R.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  const regBad = Object.entries(R.reg).filter(([k, v]) => typeof v === 'string'); console.log('reg', Object.keys(R.reg).length, 'not hashed', JSON.stringify(regBad).slice(0, 600));
  if (R.f1) console.log('f1', JSON.stringify(R.f1).slice(0, 2500));
  if (R.view) console.log('view', JSON.stringify(R.view));
  console.log('errors', JSON.stringify(R.errors));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
