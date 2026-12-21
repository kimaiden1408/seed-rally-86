// Usage from the repo root with Playwright and Chromium installed
// node src/round200/check.cjs
// Use the same local Three.js r128 file that the game loads.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');

async function check() {
  const file = path.resolve(__dirname, '../../index.html');
  const pageBytes = fs.readFileSync(file);
  assert.deepEqual(zlib.gunzipSync(fs.readFileSync(file + '.gz')), pageBytes);
  assert.deepEqual(zlib.brotliDecompressSync(fs.readFileSync(file + '.br')), pageBytes);
  const html = pageBytes.toString();
  const three = fs.readFileSync(path.resolve(__dirname, '../../vendor/three.r128.min.js'));
  // Just the car factory and simulation, with the game's main loop stopped.
  const source = html.replace('\ninit();\n</script>', '\n</script>');
  assert.ok(source !== html);
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    if (page.routeWebSocket) await page.routeWebSocket('**/*', () => {});
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url.endsWith('/three.r128.min.js')) return route.fulfill({ body: three, contentType: 'application/javascript' });
      if (url === 'https://test.invalid/') return route.fulfill({ body: source, contentType: 'text/html' });
      return route.fulfill({ body: '' });
    });
    await page.goto('https://test.invalid/', {timeout: 90000});
    const audit = fs.readFileSync(path.join(__dirname, 'audit200.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit200.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit200.csv across 32 headings.');
    console.table(await page.evaluate(verifyPowertrain));
    console.table(await page.evaluate(verifyCabins));
    const {measured: inspect, elevation} = await page.evaluate(exterior);
    console.table(elevation);
    assert.ok(elevation.every(point => point.errorPx < 9), 'Check SC side profile against the drawing');
    console.log('Side elevation RMS', Math.sqrt(elevation.reduce((sum,p) => sum + p.errorPx**2, 0)/elevation.length).toFixed(2), 'px');
    assert.equal(inspect.length, 30);
    assert.ok(inspect.every(row => row.ok && Number.isFinite(row.measured)));
    console.table(inspect);
    const impact = fs.readFileSync(path.join(__dirname, 'impact200.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact200.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.equal(cases.length, 20);
    for (const line of cases) {
      const [light, scenario, ...expected] = line.split(',');
      const arg = JSON.stringify([light === 'night', scenario]);
      const got = await page.evaluate('(\n' + impact + '\n)(' + arg + ')');
      assert.equal(got[0], 'pass');
      assert.deepEqual(got, expected);
    }
    console.log('All 20 panel and impact cases passed.');
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}


function exterior() {
  const S = G.spec = carById('ketch_30');
  const check = (ok, label) => { if (!ok) throw Error(label); };
  Gfx.level = 'high';
  let measured, elevation;
  for (const night of [false, true]) {
    const m = buildCarMesh(S, false, night);
    try {
      CarLights.glowFor(m);
      const d = carFactory.debugInspectCar(S.id, { car: m, quiet: true });
      check(!d.issues.length, d.issues.join(', '));
      measured = d.landmarks;
      const expected = { head: 2, tail: 2, aux: night ? 4 : 0, fog: night ? 2 : 0 };
      for (const [name, count] of Object.entries(expected)) {
        const lamps = m.lamps.filter(l => l.kind === name);
        check(lamps.length === count, name);
        for (const {p: [x, y, z]} of lamps) {
          check(lamps.some(l => Math.hypot(l.p[0]+x, l.p[1]-y, l.p[2]-z) < 1e-6), 'unpaired ' + name);
        }
      }
      const segs = lampSegments(m.lamps);
      for (const mode of ['tail', 'stop', 'rev']) {
        check(segs.filter(s => s.g === LAMP_KIND[mode]).length === 2, mode);
      }
      const faces = m._faces.geometry.attributes.position;
      check(faces.array.every(Number.isFinite), 'lamp geometry');
      check(m.panels.every(p => p.hinge && p.latch), 'opening hardware');
      check(m.design.keRows.length === keU198.length, 'loft stations');
      check(m.design.keRows.every(r => r.pts.every(q => q.every(Number.isFinite))), 'shell points');
      // 1979 SC coupe drawing enlarged to 980 px. The wheel centres
      // establish horizontal scale independently of the mesh. Compare
      // only shared shell points, excluding the rally aprons and ducktail.
      const at = (u, j) => m.design.keRows.find(row => row.u === u).pts.at(j);
      const pixelScale = (721 - 225) / 2272;
      elevation = [
        ['bonnet shut line', 50, 179, at(-813, -1)],
        ['lamp crown', 111, 119, at(-510, 11)],
        ['front wing', 225, 109, at(0, 11)],
        ['cowl', 335, 93, at(680, -1)],
        ['A foot', 398, 106, at(749, 10)],
        ['A head', 461, 38, at(749, 11)],
        ['vent foot', 451, 105, at(1041, 10)],
        ['vent head', 478, 38, at(1041, 11)],
        ['B foot', 597, 107, at(1693, 10)],
        ['B head', 627, 48, at(1693, 11)],
        ['quarter tip', 732, 97, at(2272, 11)],
        ['roof crown', 514, 10, at(1320, -1)],
        ['rear glass head', 661, 32, at(2272, -1)],
        ['rear glass foot', 792, 86, at(2516, -1)]
      ].map(([feature, x, y, [, height, u]]) => {
        const dx = 225 + u * pixelScale - x, dy = 300 - height * pixelScale - y;
        return {feature, x, y, errorPx: +Math.hypot(dx,dy).toFixed(2)};
      });
    } finally {
      dropCarMesh(m);
    }
  }
  return {measured, elevation};
}

function verifyPowertrain() {
  function test(ok, why) { if (!ok) throw Error(why); }
  const result = [];
  for (const level of ['high', 'vlow']) {
    const S = G.spec = carById('ketch_30');
    Gfx.level = level;
    const m = factoryFor(S.id).buildRig(S.id);
    const B = m.bay, e = B.engR;
    test(B.ke200 && S.cyl === 6 && S.gears.length === 5, 'Powertrain configuration');
    test(e.z0 < B.drive.r.z && e.gb.z0 > B.drive.r.z && e.gb.z1 <= e.z0, 'Rear engine and 915 order');
    const axle = m.wheels.map(w => w.piv.position.clone());
    test(Math.abs(B.drive.r.z-axle[2].z) < .0001 && !B.drive.f && !B.prop && !B.drive.r.nose, 'Rear drive only');
    test(S.suspT.join('/') === 'strut/semi', 'Suspension layout');
    const ex = B.exhaust;
    const eq = (a,b) => Math.hypot(...a.map((v,i)=>v-b[i])) < .0001;
    test(e.ex.length===6 && e.ex.filter(p=>p[0]>0).length===3, 'Three exhaust ports per bank');
    test(eq(ex.runs.at(-1)[1],ex.ends[0]), 'Pipe socket');
    test(ex.runs.every(([a,b],i)=>!eq(a,b) && (!i||eq(a,ex.runs[i-1][1]))), 'Tail bend continuity');
    test(ex.ends.length===1 && ex.tips.length===1 && ex.tips[0][0]>0 && Math.abs(ex.tips[0][0]-ex.ends[0][0])<.001 && ex.ends[0][2]>ex.tips[0][2], 'Left outlet');
    detail110(m,true);
    const mesh = m.detail110, tags = new Set();
    let lidGap = Infinity, ground = Infinity, blades = 0, primaries = 0;
    for (const g of [m.root.getObjectByName('BodyMesh').geometry, mesh.geometry]) {
      const v = g.attributes.position.array;
      for (const p of g.userData.gb?.parts || g.userData.parts) {
        if (!p.unit?.startsWith('ke200.') && !['induction111','flow111','header111'].includes(p.unit)) continue;
        tags.add(p.tag);
        if(p.kind==='fan vane') blades++;
        if(p.tag==='primaries' && p.end-p.start===168) primaries++;
        for (let i=p.start*9;i<p.end*9;i+=3) {
          const x=Math.abs(v[i]*1000), y=v[i+1]*1000, u=1385.92-v[i+2]*1000;
          test(Number.isFinite(x+y+u), 'Invalid '+p.tag);
          if(u>=2645 && u<=3180 && x<475) lidGap=Math.min(lidGap,xeLine165(u,keLid198)-9*(x/475)**2-y);
          ground=Math.min(ground,y);
        }
      }
    }
    for(const k of ['intake housing','injection pump','fan wheel','dry sump tank','cylinder fins','five speed','final drive','silencer','sump guard']) test(tags.has(k), k);
    test(blades===11 && primaries===6, 'Fan and header counts '+blades+'/'+primaries);
    test(lidGap>10 && ground>100,'Fitting envelope '+lidGap+'/'+ground);
    const counts=m.mech.P.filter(p=>p.ke200);
    test(counts.filter(p=>p.ke200==='banana arm').length===4 && counts.filter(p=>p.ke200==='torsion tube').length===2,'Suspension parts');
    test(m.motion169.P.filter(p=>p.id==='five stud flange').length===72,'Five studs per corner');
    const seen=new Set();
    for(const mm of [-45,-15,0,30,65]) for(const steer of [-25,0,25]) {
      m.wheels.forEach((w,i)=>{
        w.piv.position.y=axle[i].y+mm/1000;
        w.piv.rotation.y=i<2?steer*Math.PI/180:0;
        w.w.rotation.x=mm*.03+steer*.17;
      });
      m.root.updateMatrixWorld(true);
      for(const gear of [m.mech,m.motion169]) {
        MechParts.sync(m,gear,null);
        for(const key of ['position','normal']) {
          const a=gear.mesh.geometry.attributes[key].array;
          test(a.every(Number.isFinite), 'Invalid '+key+' at '+mm+' mm / '+steer+' deg');
        }
      }
      const v=m.mech.mesh.geometry.attributes.position.array;
      let sum=0;
      for(let i=0;i<v.length;i+=37)sum+=v[i]*(i+1);
      seen.add(sum.toFixed(3));
    }
    test(seen.size===15,'Stale wheel positions');
    detail110(m,false);
    test(!mesh.visible&&!m.motion169.mesh.visible,'Detail visible at road distance');
    detail110(m,true);
    test(mesh===m.detail110 && m.motion169.mesh.visible,'Detail reuse');
    ws36Panel.cur={};
    ws36Panel(m,'engine',true,4);
    test(m._p36?.engine?.Q?.P.id==='boot' && m._p36.engine.a>1, 'Rear lid opening');
    ws36Panel(m,'engine',false,4);
    result.push({level,lidGapMM:lidGap.toFixed(1),heightMM:ground.toFixed(1),poses:seen.size,pipeRuns:ex.runs.length});
    dropCarMesh(m);
  }
  return result;
}

function verifyCabins() {
  const test = (ok, message) => { if (!ok) throw Error(message); };
  const rows = [], kit = carFactoryG4, ketch = 'ketch_30';
  function build(id, options = {}) {
    const m = kit.buildRig(id, options);
    const mesh = m.root.getObjectByName('InteriorMesh'), aux = m.I?.g35 || [];
    if (mesh) {
      for (const [key, attr] of Object.entries(mesh.geometry.attributes)) {
        test(attr.array.every(Number.isFinite), id + ' invalid ' + key);
      }
      const joints = mesh.geometry.attributes.skinIndex.array;
      test(joints.every(k => k < mesh.skeleton.bones.length), id + ' invalid joint');
      if (id === ketch) {
        const extra = options.look ? (options.look.gauges === 'pillar' ? 2 : 3) : 0;
        test(aux.length === 6 + extra, 'Missing gauge');
        test(aux.every(({ bone }, i) => bone === mesh.skeleton.bones[i + 7] && joints.includes(i + 7)), 'Overlapping gauge bones');
        test(m.trip && m.crewRig, 'Missing trip meter or crew');
        test(m.crewRig.R.look.seat === (options.look ? 0 : 'ketch'), 'Wrong seat');
        test(m.crewRig.R.era.wheel.style === (options.look ? 'classic' : 'ketch'), 'Wrong wheel');
      } else {
        test(id === 'barque_21t' || (!m.trip && !m.compoundBoostBar), 'Unexpected instrument in ' + id);
      }
    } else test(options.ghost, 'Missing cabin in ' + id);
    rows.push({ id, quality: Gfx.level, trim: options.ghost ? 'ghost' : options.look?.gauges || 'stock', aux: aux.length });
    return m;
  }

  Gfx.level = 'high';
  for (const id of Object.keys(kit.designs)) if (id !== ketch) build(id);
  const spec = kit.specOf(ketch);
  for (const quality of ['high', 'vlow']) {
    Gfx.level = quality;
    build(ketch, { ghost: true });
    for (const gauges of ['centre', 'pillar', 'triple']) {
      build(ketch, { look: lkClean({ gauges, wheel: 'wood', seat: 'low', belt: 'blue', cage: 'body' }) });
    }
    const m = build(ketch);
    const R = m.crewRig.R;
    test(m.speedo === 250 && R.wheelR === 0.174 && R.look.seat === 'ketch', 'SC controls');
    test(R.pedals.every(p => p.ke199 && p.hinge[1] < p.pad[1] && p.angle > 0), 'Floor pivots');
    test(R.pedals.every(p => ankle110(p,p.angle,p.pad[0])[2] > R.ankZ), 'Pedal travel');
    test(m.I.g35.every((g,i) => g.dial === 20 + i), 'Combined dials and clock');
    const c = { u: 125 / 3.6, rpm: 5000, gear: 4, lastThr: 0.75, delta: 0, boost: 0.75, es: { Tc: 85 } };
    Object.assign(G, { mesh: m, car: c, time: 900, T: { startIdx: 0 }, odo: 12340, prog: 350, splitIdx: [100, 400] });
    for (let i = 0; i < 110; i++) {
      c.delta = 0.35 * Math.sin(0.12 * i);
      if (i === 13) c.gear = 3;
      animateInterior(m, c, spec, 1 / 30, i >= 50 && i < 65, true, 0);
    }
    test(!window.__crewErr, 'Crew animation failed');
    const near = (a, b) => Math.abs(a - b) < 0.001;
    const read = n => m.I.g35.find(g => g.dial === n).bone.rotation.z;
    test(near(m.I.tach.rotation.z, -13*Math.PI/180), 'Tachometer at 5000 rpm');
    test(near(m.I.boost.rotation.z, 0), 'Speedometer at 125 km/h');
    test(near(read(24), -Math.PI/2) && near(read(25), -Math.PI/24), 'Stage clock at 15 minutes');
    test(m.I.g35.every(g => Number.isFinite(g.bone.rotation.z)), 'Invalid gauge angle');
    test(near(m.trip.x, 12.34) && near(m.trip.y, 0.25 * STEP), 'Trip meter after a split');
    G.odo = 500;
    G.prog = 90;
    animateInterior(m, c, spec, 1 / 30, false, true, 0);
    test(near(m.trip.x, 0.5) && near(m.trip.y, 0.09 * STEP), 'Trip meter after rewinding');
    m.sync({rpm:7600, speed:250, screen:{oilP:2.5, oilT:105, oil:.5, time:3600}});
    test(near(m.I.tach.rotation.z,-91*Math.PI/180), 'Red band at 7600 rpm');
    test(near(m.I.boost.rotation.z,-130*Math.PI/180), '250 km/h');
    test(near(read(20), 72.5*Math.PI/180) && near(read(21), -Math.PI/2), 'Fuel and oil level');
    test(near(read(22), Math.PI/2) && near(read(23), -Math.PI/2), 'Temperature and pressure');
    test(near(read(24),-2*Math.PI) && near(read(25),-Math.PI/6), 'Clock hands after an hour');
    m.sync({rpm:0,speed:0,screen:{oilP:0,oilT:17,oil:0,time:0}});
    test(near(m.I.tach.rotation.z,137*Math.PI/180) && near(m.I.boost.rotation.z,130*Math.PI/180), 'At rest');
    test(near(read(23), -125*Math.PI/180) && near(read(22), 125*Math.PI/180), 'Cold engine');
  }
  return rows;
}
check().catch(error => { console.error(error); process.exitCode = 1; });
