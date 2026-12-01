// Round 62: the checks on the single-seater as built and on the game round it. Every car still builds (each class's
// factory, the ghost and night versions too, no error and no point that is not a number); the single-seater measured
// part by part against the published sizes and the 1996 rules' limits; the car kit's own inspection of it (triangles,
// draw calls, geometry issues); its physics figures as the game reports them; its texts in each language (none left in
// English); the special vehicles' list.
// node harness/fm62check.js [PAGE] [OUT.json]
const { open } = require('./lib'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2] || 'work/site62/index.html', OUT = process.argv[3] || 'work/r62/results/check62.json';
  const H = await open(PAGE, { w: 800, h: 500 }); await H.page.waitForFunction(() => typeof carFactory !== 'undefined' && typeof fm62BuildRig === 'function' && typeof I18N !== 'undefined', { timeout: 180000 });
  await new Promise(r => setTimeout(r, 1500));
  const R = await H.page.evaluate(() => {
    const out = { builds: [], bad: [] };
    for (const S of CARS) for (const [ghost, night] of [[false, false], [true, false], [false, true]]) {
      try { const m = buildCarMesh(S, ghost, night); let nan = 0, tris = 0; m.root.traverse(o => { if (o.isMesh && o.geometry && o.geometry.attributes.position) { const P = o.geometry.attributes.position.array; tris += P.length / 9; for (let i = 0; i < P.length; i++) if (!isFinite(P[i])) { nan++; break; } } });
        if (!ghost && !night) out.builds.push([S.id, S.cls, Math.round(tris)]); if (nan) out.bad.push([S.id, ghost, night, 'nan']); dropCarMesh(m); }
      catch (e) { out.bad.push([S.id, ghost, night, String(e).slice(0, 160)]); } }
    // ---- the single-seater measured ----
    const S = CARS.find(q => q.id === 'ballista_v10'), m = buildCarMesh(S, false, false), aF = S.wb * (1 - S.wf), v = new THREE.Vector3(); m.root.updateMatrixWorld(true);
    const box = () => ({ x0: 9, x1: -9, y0: 9, y1: -9, u0: 9, u1: -9 }), add = (b, x, y, z) => { b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y); b.u0 = Math.min(b.u0, z - aF); b.u1 = Math.max(b.u1, z - aF); };
    const all = box(), tag = {}, kind = {};
    m.root.traverse(o => { if (!o.isMesh || !/^(BodyMesh|TrimMesh|GlassMesh|InteriorMesh)$/.test(o.name)) return; const P = o.geometry.attributes.position.array, parts = (o.geometry.userData.gb || {}).parts || [];
      for (let i = 0; i < P.length / 3; i++) { v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyMatrix4(o.matrixWorld); add(all, v.x, v.y, v.z); }
      for (const p of parts) { const k1 = p.tag || '-', k2 = p.kind; const b1 = tag[k1] || (tag[k1] = box()), b2 = kind[k2] || (kind[k2] = box());
        for (let t = p.start * 3; t < p.end * 3; t++) { v.set(P[t * 3], P[t * 3 + 1], P[t * 3 + 2]).applyMatrix4(o.matrixWorld); add(b1, v.x, v.y, v.z); add(b2, v.x, v.y, v.z); } } });
    const r3 = x => Math.round(x * 1000) / 1000, F = b => ({ x: [r3(b.x0), r3(b.x1)], y: [r3(b.y0), r3(b.y1)], u: [r3(b.u0), r3(b.u1)] }), W = m.wheels.map(w => w.piv.position);
    out.meas = { all: F(all), byTag: Object.fromEntries(Object.entries(tag).map(([k, b]) => [k, F(b)])), byKind: Object.fromEntries(Object.entries(kind).map(([k, b]) => [k, F(b)])),
      wheelbase: r3(W[0].z - W[2].z), trackF: r3(W[0].x - W[1].x), trackR: r3(W[2].x - W[3].x), wheelR: m.wheelRAx };
    dropCarMesh(m);
    out.inspect = (() => { try { const r = carFactory.debugInspectCar('ballista_v10', { quiet: true }); return { triangles: r.triangles, drawCalls: r.drawCalls, issues: r.issues.slice(0, 12) }; } catch (e) { return String(e).slice(0, 200); } })();
    out.physics = (() => { try { const P = carFactory.getCarPhysicsConfig('ballista_v10'); return { mass: P.massKg, gearbox: P.drivetrain.gearbox, tyres: P.tyres, aero: P.aero, dims: P.dimensions }; } catch (e) { return String(e).slice(0, 200); } })();
    // ---- its texts in each language ----
    const T = [S.name, S.drive, S.motor, S.engine, S.note, designFor(S.id).layout, 'There is none: a racing single-seater has no handbrake.'];
    out.texts = {}; for (const l of ['ko', 'ja', 'zh', 'es', 'fr', 'de']) { I18N.set(l); out.texts[l] = T.map(t => I18N.text(t)); out.texts[l + '_same'] = T.filter((t, i) => i > 0 && out.texts[l][i] === t); } I18N.set('en');
    out.sp = CARS.filter(q => q.cls === 'SP').map(q => [q.id, q.name, q.num, q.fuel]); out.workshopBody = typeof cuBody === 'function' ? !!cuBody('ballista_v10') : null;
    return out; });
  R.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  console.log('builds', R.builds.length, 'bad', JSON.stringify(R.bad)); console.log('meas', JSON.stringify({ all: R.meas.all, wb: R.meas.wheelbase, tF: R.meas.trackF, tR: R.meas.trackR, wR: R.meas.wheelR }));
  console.log('inspect', JSON.stringify(R.inspect).slice(0, 800)); console.log('physics', JSON.stringify(R.physics).slice(0, 800)); console.log('same', JSON.stringify(['ko', 'ja', 'zh', 'es', 'fr', 'de'].map(l => R.texts[l + '_same'].length)));
  console.log('sp', JSON.stringify(R.sp), 'workshop body', R.workshopBody, 'errors', JSON.stringify(R.errors));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
