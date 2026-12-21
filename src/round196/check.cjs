// Usage from the repo root with Playwright and Chromium installed
// node src/round196/check.cjs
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
    await page.goto('https://test.invalid/');
    const audit = fs.readFileSync(path.join(__dirname, 'audit196.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit196.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit196.csv across 32 headings.');
    console.table(await page.evaluate(verifyPowertrain));
    console.table(await page.evaluate(verifyCabins));
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

function verifyPowertrain() {
  function test(ok, why) { if (!ok) throw Error(why); }
  const result = [];
  for (const level of ['high', 'vlow']) {
    const S = G.spec = carById('barque_21t');
    Gfx.level = level;
    const m = factoryFor(S.id).buildRig(S.id);
    const B = m.bay, e = B.engF;
    test(B.ba196 && S.cyl === 5 && S.gears.length === 5, 'Powertrain configuration');
    test(e.z1 > B.drive.f.z && e.gb.z1 < B.drive.f.z && e.gb.z0 >= e.z1, 'Engine and gearbox order');
    const axle = m.wheels.map(w => w.piv.position.clone());
    test(Math.abs(B.drive.f.z-axle[0].z) < .0001 && Math.abs(B.drive.r.z-axle[2].z) < .0001, 'Output stations');
    test(!B.drive.f.nose && B.prop.a[2] === e.gb.z1 && B.prop.b === B.drive.r.nose, 'Prop connections');
    const ex = B.exhaust;
    const eq = (a,b) => Math.hypot(...a.map((v,i)=>v-b[i])) < .0001;
    test(eq(ex.runs[0][0],e.ex[0]) && eq(ex.runs.at(-1)[1],ex.ends[0]), 'Pipe ends');
    test(ex.runs.every(([a,b],i)=>a[2]>b[2] && (!i||eq(a,ex.runs[i-1][1]))), 'Pipe continuity');
    test(ex.ends.length===1 && Math.abs(ex.tips[0][0]-ex.ends[0][0])<.001 && ex.ends[0][2]>ex.tips[0][2], 'Outlet alignment');
    detail110(m,true);
    const mesh = m.detail110, tags = new Set();
    let hoodGap = Infinity, ground = Infinity;
    for (const g of [m.root.getObjectByName('BodyMesh').geometry, mesh.geometry]) {
      const v = g.attributes.position.array;
      for (const p of g.userData.gb?.parts || g.userData.parts) {
        if (!p.unit?.startsWith('ba196.') && !['induction111','flow111','header111'].includes(p.unit)) continue;
        tags.add(p.tag);
        for (let i=p.start*9;i<p.end*9;i+=3) {
          const x=Math.abs(v[i]*1000), y=v[i+1]*1000, u=1009.6-v[i+2]*1000;
          test(Number.isFinite(x+y+u), 'Invalid '+p.tag);
          if(u<478 && u>-803) hoodGap=Math.min(hoodGap,xeLine165(u,baHood194)-8*(x/655)**2-y);
          ground=Math.min(ground,y);
        }
      }
    }
    for(const k of ['intake plenum','fuel injection','manifold','turbocharger','centre differential','rear final drive','single exhaust','sump guard']) test(tags.has(k), k);
    test(hoodGap>10 && ground>100,'Fitting envelope');
    const counts=m.mech.P.filter(p=>p.ba196);
    test(counts.filter(p=>p.ba196==='toe link').length===2 && counts.filter(p=>p.ba196==='pressed arm').length===16,'Suspension parts');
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
    result.push({level,hoodGapMM:hoodGap.toFixed(1),heightMM:ground.toFixed(1),poses:seen.size,pipeRuns:ex.runs.length});
    dropCarMesh(m);
  }
  return result;
}

function verifyCabins() {
  const test = (ok, message) => { if (!ok) throw Error(message); };
  const rows = [], kit = carFactoryG4, barque = 'barque_21t';
  function build(id, options = {}) {
    const m = kit.buildRig(id, options);
    const mesh = m.root.getObjectByName('InteriorMesh'), aux = m.I?.g35 || [];
    if (mesh) {
      for (const [key, attr] of Object.entries(mesh.geometry.attributes)) {
        test(attr.array.every(Number.isFinite), id + ' invalid ' + key);
      }
      const joints = mesh.geometry.attributes.skinIndex.array;
      test(joints.every(k => k < mesh.skeleton.bones.length), id + ' invalid joint');
      if (id === barque) {
        const extra = options.look ? (options.look.gauges === 'pillar' ? 2 : 3) : 0;
        test(aux.length === 5 + extra, 'Missing gauge');
        test(aux.every(({ bone }, i) => bone === mesh.skeleton.bones[i + 7] && joints.includes(i + 7)), 'Overlapping gauge bones');
        test(m.trip && m.crewRig, 'Missing trip meter or crew');
        test(m.crewRig.R.look.seat === (options.look ? 0 : 'barque'), 'Wrong seat');
        test(m.crewRig.R.era.wheel.style === (options.look ? 'classic' : 'barque'), 'Wrong wheel');
      } else {
        test(!m.trip && !m.compoundBoostBar, 'Unexpected instrument in ' + id);
      }
    } else test(options.ghost, 'Missing cabin in ' + id);
    rows.push({ id, quality: Gfx.level, trim: options.ghost ? 'ghost' : options.look?.gauges || 'stock', aux: aux.length });
    return m;
  }

  Gfx.level = 'high';
  for (const id of Object.keys(kit.designs)) if (id !== barque) build(id);
  const spec = kit.specOf(barque);
  for (const quality of ['high', 'vlow']) {
    Gfx.level = quality;
    build(barque, { ghost: true });
    for (const gauges of ['centre', 'pillar', 'triple']) {
      build(barque, { look: lkClean({ gauges, wheel: 'wood', seat: 'low', belt: 'blue', cage: 'body' }) });
    }
    const m = build(barque);
    const c = { u: 130 / 3.6, rpm: 5000, gear: 4, lastThr: 0.75, delta: 0, boost: 0.75, es: { Tc: 85 } };
    Object.assign(G, { mesh: m, car: c, T: { startIdx: 0 }, odo: 12340, prog: 350, splitIdx: [100, 400] });
    for (let i = 0; i < 110; i++) {
      c.delta = 0.35 * Math.sin(0.12 * i);
      if (i === 13) c.gear = 3;
      animateInterior(m, c, spec, 1 / 30, i >= 50 && i < 65, true, 0);
    }
    test(!window.__crewErr, 'Crew animation failed');
    const near = (a, b) => Math.abs(a - b) < 0.001;
    test(near(m.I.tach.rotation.z, 0), 'Tachometer at 5000 rpm');
    test(near(m.I.g35.find(g => g.dial === 12).bone.rotation.z, 0), 'Speedometer at 130 km/h');
    test(near(m.I.boost.rotation.z, (0.75 - 1.5 * (1 + 0.75 * 1.1) / 3) * Math.PI), 'Boost pressure');
    test(m.I.g35.every(g => Number.isFinite(g.bone.rotation.z)), 'Invalid gauge angle');
    test(near(m.trip.x, 12.34) && near(m.trip.y, 0.25 * STEP), 'Trip meter after a split');
    G.odo = 500;
    G.prog = 90;
    animateInterior(m, c, spec, 1 / 30, false, true, 0);
    m.sync({ boost: 1 });
    test(near(m.I.boost.rotation.z, (0.75 - 1.5 * 2.1 / 3) * Math.PI), '1.1 bar at full boost');
    test(near(m.trip.x, 0.5) && near(m.trip.y, 0.09 * STEP), 'Trip meter after rewinding');
  }
  return rows;
}
check().catch(error => { console.error(error); process.exitCode = 1; });
