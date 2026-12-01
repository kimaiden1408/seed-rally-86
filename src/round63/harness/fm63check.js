// Round 63: the single-seater in the Workshop.
//  stock: the first car against a build of it with every part as built (the figures the physics drives: any that differ).
//  classes: each class's build made (fm63Class), registered and drawn (plain, ghost, at night): its weight and balance,
//      power, torque, red line, gears, aerodynamics, tyres, estimated 0-100 and top speed, its mesh's size and
//      triangles, any coordinate that is not a number, any error; its code's length and that it reads back the same.
//  free: builds no class has (four-wheel drive with a turbo engine and an automatic; huge wings on a long wheelbase with
//      a ground-effect floor; a lifted one on gravel tyres; the smallest and the largest of every slider) built the same way.
//  others: every other body's own build and its code, hashed (the same on round 62's page: nothing else changed).
// node harness/fm63check.js PAGE OUT.json [others]
const { open } = require('./lib'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2] || 'work/site63/index.html', OUT = process.argv[3] || 'work/r63/results/check63.json', only = process.argv[4] === 'others';
  const H = await open(PAGE, { w: 800, h: 500 });
  await H.page.waitForFunction(() => typeof carFactory !== 'undefined' && typeof cuRegister === 'function' && typeof Workshop === 'object', { timeout: 180000 });
  await new Promise(r => setTimeout(r, 1500));
  const R = await H.page.evaluate(only => {
    const out = {}, fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(16); };
    // ---- every other body: its own build's code and the car that build makes ----
    out.others = {};
    for (const S0 of CU_STOCK) { if (S0.formula) continue; try { const B = cuClean(cuStockBuild(S0)), S = cuSpec(B, 'cu_zz' + S0.num); out.others[S0.id] = [fnv(cuCode(B)), fnv(JSON.stringify(S, (k, v) => k === 'cuV' ? undefined : v))]; } catch (e) { out.others[S0.id] = 'error: ' + String(e).slice(0, 200); } }
    if (only || typeof fm63Class !== 'function') return out;
    const S0 = CU_STOCK.find(s => s.formula), D = cuClean(cuStockBuild(S0)), r3 = x => Math.round(x * 1000) / 1000;
    // ---- the first car against its own build ----
    { const S = cuSpec(D, 'cu_stock0'), diff = {}, skip = new Set(['id', 'name', 'cu', 'body', 'note', 'dur', 'spares', 'cuV', 'fm', 'hull', 'epos', 'diffType', 'motor', 'engine', 'drive', 'tyDesign', 'tyreSet', '_cuBare', '_wh', '_wha', 'crewEra', 'num', 'cls']);
      for (const k of new Set(Object.keys(S0).concat(Object.keys(S)))) { if (skip.has(k) || k[0] === '_') continue; const a = JSON.stringify(S0[k]), b = JSON.stringify(S[k]); if (a !== b) diff[k] = [a && a.slice(0, 160), b && b.slice(0, 160)]; }
      out.stock = { diff, code: cuCode(D).length }; }
    const one = (label, B) => { const o = { label };
      try { const C = cuClean(B); if (!C) { o.error = 'not a build'; return o; } const code = cuCode(C), back = cuDecode(code); o.code = code.length; o.back = !!back && cuCode(back) === code;
        const id = 'cu_t' + Math.random().toString(36).slice(2, 8), S = cuRegister(id, C); if (!S) { o.error = 'not registered'; return o; }
        const E = cuEstimate(S), K = carSetup(S);
        Object.assign(o, { mass: S.mass, wf: S.wf, hcg: K.sp.hcg, hp: Math.round(E.pk / 745.7), prpm: E.prpm, nm: Math.round(Math.max(...S.tq.map(q => q[1]))), red: S.redline, idle: S.idle, gears: S.gears.map(g => +g.toFixed(2)), final: S.final, lever: S.lever, aero: S.aero, wb: S.wb, track: S.track,
          width: S.width, tyres: S.tyreSize, t100: E.t100 && +E.t100.toFixed(2), vmax: Math.round(E.vmax), susp: { fF: S.susp.fF, travel: S.susp.travel, rcR: S.susp.rcR, gainR: S.susp.gainR, brake: S.susp.brake }, rh0: S.rh0, blanket: S.blanket || 0, drive: S.drive, engine: S.engine });
        o.draw = {}; for (const v of ['plain', 'ghost', 'night']) { try { const m = buildCarMesh(S, v === 'ghost', v === 'night'); let tri = 0, bad = 0, x0 = 9, x1 = -9, y1 = -9, z0 = 9, z1 = -9, calls = 0; m.root.updateMatrixWorld(true);
            m.root.traverse(q => { const g = q.geometry; if (!g || !g.attributes || !g.attributes.position) return; calls++; const P = g.attributes.position.array; tri += (g.index ? g.index.count : P.length / 3) / 3; for (let i = 0; i < P.length; i++) if (!isFinite(P[i])) bad++;
              if (q.name === 'BodyMesh') for (let i = 0; i < P.length; i += 3) { x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); y1 = Math.max(y1, P[i + 1]); z0 = Math.min(z0, P[i + 2]); z1 = Math.max(z1, P[i + 2]); } });
            o.draw[v] = { tri: Math.round(tri), bad, calls, crew: !!m.crewRig, mech: !!m.mech, display: !!m.display, wide: r3(x1 - x0), tall: r3(y1), long: r3(z1 - z0), wheelR: m.wheelRAx && m.wheelRAx.map(r3) };
            if (v === 'plain' && m.sync) { m.sync({ screen: { power: true, rpm: S.redline * 0.8, gear: 3, speed: 180, water: 86, leds: 0.6, oilP: 4 } }); m.sync({ pitch: 0.01, roll: 0.02, wheels: m.wheels.map(w => ({ y: w.piv.position.y, steer: 0.1, camber: 0, spin: 1 })) }); if (m.mech) MechParts.sync(m, m.mech, null); }
            dropCarMesh(m); } catch (e) { o.draw[v] = 'error: ' + String(e && e.stack || e).slice(0, 400); } }
        const sh = []; try { const pts = shellOf(S, K); o.shell = pts.length; } catch (e) { o.shell = 'error: ' + String(e).slice(0, 200); }
        cuUnregister(id);
      } catch (e) { o.error = String(e && e.stack || e).slice(0, 500); } return o; };
    out.classes = FM63_CLS.map(c => one(c[1], fm63Class(D, c[0])));
    const X = (o) => Object.assign({}, D, o);
    out.free = [
      one('four-wheel drive, twin-turbo V6, automatic', X({ drive: 'AWD', split: 0.4, cdiff: 'viscous', fdiff: 'plate', layout: 'vee', cyl: 6, litres: 3.5, asp: 'biturbo', boost: 1.4, gp: 0, box: 'auto', gears: 6, rev: 0 })),
      one('ground effect, long, huge high wings', X({ fmFloor: 'tunnel', fmWb: 340, fmFWs: 200, fmRWs: 200, fmRWh: 1400, fmFWa: 10, fmRWa: 10 })),
      one('lifted on gravel tyres, soft', X({ fmRhF: 150, fmRhR: 150, fmHz: 12, fmFW: 'none', fmRW: 'none', fmFloor: 'plain', fmSusp: 'outboard', tyd: '1|rally,205,65,15,7,gravel,13,rallyS,forged|rally,205,65,15,7,gravel,13,rallyS,forged' })),
      one('smallest of everything', X({ fmWb: 240, fmTrF: 1200, fmTrR: 1200, fmFWs: 80, fmRWs: 60, fmRWh: 500, fmFWa: -10, fmRWa: -10, fmHz: 12, fmRhF: 0, fmRhR: 0, layout: 'inline', cyl: 2, litres: 0.5, gp: 0, rev: 0, tyd: '1|canvas,75,100,24,1.75,smooth,6,nat,wood|canvas,90,100,23,2,smooth,6,nat,wood' })),
      one('largest of everything', X({ fmWb: 340, fmTrF: 2000, fmTrR: 2000, fmFWs: 200, fmRWs: 200, fmRWh: 1400, fmHz: 60, fmRhF: 150, fmRhR: 150, layout: 'vee', cyl: 16, litres: 8.5, rev: 1500, ballast: 200, tyd: '1|race,420,30,24,18,slick,3.5,slkS,carbon|race,420,30,24,18,slick,3.5,slkS,carbon' })),
      one('front-wheel drive rotary on a CVT, diesel-free', X({ drive: 'FWD', fdiff: 'plate', layout: 'rotary', cyl: 3, litres: 1.96, gp: 0, box: 'cvt', rev: 0 })),
      one('beam axle with every wing', X({ fmSusp: 'beam', fmBrk: 'drum', fmCover: 'none', fmPods: 'none' }))];
    return out; }, only);
  R.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 10);
  fs.mkdirSync(require('path').dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  if (R.stock) console.log('stock build differs in', JSON.stringify(R.stock));
  for (const g of ['classes', 'free']) for (const o of R[g] || []) console.log(g, JSON.stringify(o).slice(0, 1500));
  console.log('others', Object.keys(R.others).length, JSON.stringify(Object.entries(R.others).filter(([k, v]) => typeof v === 'string')).slice(0, 400));
  console.log('errors', JSON.stringify(R.errors));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
