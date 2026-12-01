// Round 62: the single-seater as built, in its own lit room: side, top, front and rear in true projection over a 0.5 m
// grid (the published sizes drawn over it as lines), three-quarter views, the cockpit's view; and its measures - the
// whole car's extent, the wheels', each wing's, the floor's - against the published sizes and the rules' limits.
// node harness/fm62pics.js [PAGE] [OUT] [views: comma list]
const { open } = require('./lib'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site63/index.html', OUT = process.argv[3] || 'work/r62/pics', VIEWS = (process.argv[4] || 'side,top,front,rear,q1,q2,q3,eye').split(',');
  fs.mkdirSync(OUT, { recursive: true });
  const H = await open(PAGE, { w: 1400, h: 900 }); await H.page.waitForFunction(() => typeof carFactory !== 'undefined' && typeof fm62BuildRig === 'function' && typeof CARS !== 'undefined', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 1500));
  const BUILD = process.env.BUILD ? JSON.parse(process.env.BUILD) : null, TAG = process.env.TAG || 'fm63';
  const R = await H.page.evaluate(async (VIEWS, BUILD) => {
    const S0 = CARS.find(s => s.id === 'ballista_v10'); let S = S0;
    // (round 63: a class's build, or any build's choices over the first car's own: {cls} or {b: {...}}; scr: the dash's readings)
    if (BUILD && typeof fm63Class === 'function') { let B = cuClean(cuStockBuild(S0)); if (BUILD.cls) B = fm63Class(B, BUILD.cls); if (BUILD.b) B = cuClean(Object.assign({}, B, BUILD.b)); S = cuRegister('cu_pic63a', B); if (!S) throw new Error('no build'); }
    const m = buildCarMesh(S, false, false), root = m.root; if (BUILD && BUILD.scr && m.sync) m.sync({ screen: BUILD.scr });
    const W = 1400, Hh = 800, cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
    const rd = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); rd.setSize(W, Hh, false); rd.outputEncoding = THREE.sRGBEncoding; rd.shadowMap.enabled = true;
    const sc = new THREE.Scene(); sc.background = new THREE.Color(0xdfe3e8);
    sc.add(new THREE.HemisphereLight(0xffffff, 0x8a8f96, 0.85)); const sun = new THREE.DirectionalLight(0xffffff, 0.9); sun.position.set(4, 8, 5); sc.add(sun); const fill = new THREE.DirectionalLight(0xffffff, 0.35); fill.position.set(-5, 3, -4); sc.add(fill);
    sc.add(root); root.updateMatrixWorld(true);
    // (the running gear posed: wheels at rest)
    m.sync({ pitch: 0, roll: 0, wheels: m.wheels.map(w => ({ y: w.piv.position.y, steer: 0, camber: 0, spin: 0 })) });
    // (the driver - the crew's model - settled by its own animation: sitting still on the grid, hands on the wheel)
    if (m.crewRig) { const A = new CrewAnim(m, S); for (let i = 0; i < 120; i++) A.update(1 / 60, { steer: 0, lock: S.lock, gear: 1, gears: 6, rpm: 4000, redline: S.redline, thr: 0, brk: 0, hb: false, speed: 0, slip: 0, slide: 0, rough: 0, rock: 0, mode: 'run', cd: 0, auto: true, talk: 0, talkStart: false, cockpit: false, stuck: false, mood: null, air: 0, crank: false }); root.updateMatrixWorld(true); }
    const neck = root.getObjectByName('CrewDNeck');
    // the extent of each kind of part (body frame = root frame at rest), from the meshes' vertices as skinned at rest
    const box = () => ({ x0: 9, x1: -9, y0: 9, y1: -9, z0: 9, z1: -9 }), add = (b, x, y, z) => { b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y); b.z0 = Math.min(b.z0, z); b.z1 = Math.max(b.z1, z); };
    const all = box(), byTag = {}, byKind = {}, v = new THREE.Vector3();
    root.traverse(o => { if (!o.isMesh || !o.geometry || !o.geometry.attributes.position || !/^(BodyMesh|TrimMesh|GlassMesh|InteriorMesh)$/.test(o.name)) return; o.updateMatrixWorld(true); const P = o.geometry.attributes.position.array, parts = (o.geometry.userData.gb || {}).parts || [];
      const n = P.length / 3; for (let i = 0; i < n; i++) { v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyMatrix4(o.matrixWorld); add(all, v.x, v.y, v.z); }
      for (const p of parts) { const k = (p.tag || '') + '|' + p.kind + '|' + o.name; const b = byKind[k] || (byKind[k] = box()); for (let t = p.start * 3; t < p.end * 3; t++) { v.set(P[t * 3], P[t * 3 + 1], P[t * 3 + 2]).applyMatrix4(o.matrixWorld); add(b, v.x, v.y, v.z); } } });
    const rg = root.getObjectByName('RunningGear'), gb = box(); if (rg) { const P = rg.geometry.attributes.position.array; for (let i = 0; i < P.length / 3; i++) add(gb, P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); }
    const aF = S.wb * (1 - S.wf), r3 = x => Math.round(x * 1000) / 1000, fmt = b => ({ x: [r3(b.x0), r3(b.x1)], y: [r3(b.y0), r3(b.y1)], u: [r3(b.z0 - aF), r3(b.z1 - aF)] });
    const meas = { all: fmt(all), gear: fmt(gb), parts: Object.fromEntries(Object.entries(byKind).map(([k, b]) => [k, fmt(b)])), wheels: m.wheels.map(w => [r3(w.piv.position.x), r3(w.piv.position.y), r3(w.piv.position.z - aF)]),
      tris: (() => { let n = 0; root.traverse(o => { if (o.isMesh && o.geometry && o.geometry.attributes.position) n += o.geometry.attributes.position.count / 3; }); return n; })() };
    // a grid on the ground and the published sizes as lines
    const grid = new THREE.Group(), lm = new THREE.LineBasicMaterial({ color: 0x9aa1a9 }), lm2 = new THREE.LineBasicMaterial({ color: 0xd0302a });
    const line = (a, b, mm) => { const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]); grid.add(new THREE.Line(g, mm || lm)); };
    for (let x = -1.5; x <= 1.5001; x += 0.5) line([x, 0.001, -4.0], [x, 0.001, 2.5]); for (let z = -4.0; z <= 2.5001; z += 0.5) line([-1.5, 0.001, z], [1.5, 0.001, z]);
    sc.add(grid);
    const marks = new THREE.Group(); sc.add(marks);
    const zF = 0 + aF, zR = -2.95 + aF, zN = 1.0 + aF, zT = -3.45 + aF;
    const mk = (a, b) => { const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]); marks.add(new THREE.Line(g, lm2)); };
    // (side: the axles, the length's ends, the height; top: the width, the tracks; front and rear: the width and height)
    mk([1.02, 0, zF], [1.02, 1.05, zF]); mk([1.02, 0, zR], [1.02, 1.05, zR]); mk([1.02, 0, zN], [1.02, 0.6, zN]); mk([1.02, 0, zT], [1.02, 1.0, zT]); mk([1.02, 0.95, zT - 0.2], [1.02, 0.95, zN + 0.2]);
    for (const x of [-1, 1, -0.7, 0.7, -0.5, 0.5]) mk([x, 0.002, zN + 0.3], [x, 0.002, zT - 0.3]);
    const out = {};
    const shoot = (name, cam) => { rd.render(sc, cam); out[name] = cv.toDataURL('image/png'); };
    const ortho = (w) => { const h = w * Hh / W, c = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 50); return c; };
    const cz = (zN + zT) / 2;
    for (const vw of VIEWS) {
      if (vw === 'side') { const c = ortho(5.2); c.position.set(10, 0.6, cz); c.lookAt(0, 0.6, cz); shoot(vw, c); }
      else if (vw === 'sideR') { const c = ortho(5.2); c.position.set(-10, 0.6, cz); c.lookAt(0, 0.6, cz); shoot(vw, c); }
      else if (vw === 'top') { const c = ortho(5.2); c.position.set(0, 10, cz); c.up.set(1, 0, 0); c.lookAt(0, 0, cz); shoot(vw, c); }
      else if (vw === 'under') { const c = ortho(5.2); c.position.set(0, -10, cz); c.up.set(1, 0, 0); c.lookAt(0, 0, cz); grid.visible = false; shoot(vw, c); grid.visible = true; }
      else if (vw === 'front') { const c = ortho(2.6); c.position.set(0, 0.55, 10); c.lookAt(0, 0.55, 0); shoot(vw, c); }
      else if (vw === 'rear') { const c = ortho(2.6); c.position.set(0, 0.55, -10); c.lookAt(0, 0.55, 0); shoot(vw, c); }
      else { marks.visible = false; const c = new THREE.PerspectiveCamera(32, W / Hh, 0.02, 100);
        if (vw === 'q1') { c.position.set(4.6, 1.9, cz + 4.4); c.lookAt(0, 0.35, cz + 0.2); }
        if (vw === 'q2') { c.position.set(-4.4, 1.7, cz - 4.8); c.lookAt(0, 0.4, cz - 0.1); }
        if (vw === 'q3') { c.position.set(3.2, 0.45, cz + 4.6); c.lookAt(0, 0.38, cz + 0.6); }
        if (vw === 'q4') { c.position.set(0.9, 2.6, cz - 1.2); c.lookAt(0, 0.6, cz + 0.4); }
        if (vw === 'q5') { c.position.set(2.2, 0.32, aF + 0.2); c.lookAt(0.6, 0.3, aF - 0.2); }
        if (vw === 'q6') { c.position.set(1.8, 0.5, aF - 3.9); c.lookAt(0.3, 0.35, aF - 3.0); }
        // (the driver's own view: his head left out, the lens a driver's own field of view - 120 degrees across, as the game's
        // default now - and, eyeL, life-size on a 15.6-inch laptop seen from 55 cm: 20.7 degrees up and down)
        if (vw === 'eye' || vw === 'eyeL') { if (neck) neck.scale.setScalar(1e-3); root.updateMatrixWorld(true); const e = new THREE.Vector3(); m.eye.getWorldPosition(e); c.position.copy(e); c.lookAt(e.x, e.y - 0.12, e.z + 2);
          c.fov = vw === 'eye' ? 2 * Math.atan(Math.tan(60 * Math.PI / 180) / (W / Hh)) * 180 / Math.PI : 20.71; c.near = 0.02; c.updateProjectionMatrix(); }
        shoot(vw, c); if (neck) neck.scale.setScalar(1); marks.visible = true; }
    }
    rd.dispose();
    return { out, meas, errs: [] };
  }, VIEWS, BUILD);
  for (const [k, d] of Object.entries(R.out)) fs.writeFileSync(path.join(OUT, TAG + '_' + k + '.png'), Buffer.from(d.split(',')[1], 'base64'));
  fs.writeFileSync(path.join(OUT, TAG + '_meas.json'), JSON.stringify(R.meas, null, 1));
  console.log(JSON.stringify({ all: R.meas.all, gear: R.meas.gear, wheels: R.meas.wheels, tris: R.meas.tris }));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
