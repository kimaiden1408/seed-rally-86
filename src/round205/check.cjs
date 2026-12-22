// Usage from the repo root with Playwright and Chromium installed
// node src/round205/check.cjs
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
    const audit = fs.readFileSync(path.join(__dirname, 'audit205.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit205.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit205.csv across 32 headings.');
    const {measured: inspect, elevation, joints} = await page.evaluate(exterior);
    assert.equal(joints.length,2);
    for(const [i,r] of joints.entries()){
      console.log(i?'Night':'Day',r.triangles,'half-shell triangles checked for folds,',
        r.cage,'front cage triangles clear, closest tested cage vertex',r.gapMm.toFixed(1),'mm');
    }
    const expectedPoints = fs.readFileSync(path.join(__dirname,'../round203/profile203.csv'),'utf8').trim().split(/\r?\n/).slice(1);
    assert.equal(expectedPoints.length,25);
    assert.equal(elevation.length,expectedPoints.length);
    let i=0;
    for(const point of elevation){
      const [view,name,x,y,dx,dy,error,dx203,dy203,error203] = expectedPoints[i++].split(',');
      assert.deepEqual(point,{view,feature:name,x:+x,y:+y,dx:+dx203,dy:+dy203,errorPx:+error203});
    }
    for(const view of ['side','plan']){
      const points=elevation.filter(r=>r.view===view);
      const rms=Math.sqrt(points.reduce((sum,r)=>sum+r.errorPx**2,0)/points.length);
      console.log(view,points.length,'points, RMS',rms.toFixed(2),'px');
    }
    assert.equal(inspect.length, 30);
    assert.ok(inspect.every(row => row.ok && Number.isFinite(row.measured)));
    console.table(inspect);
    const impact = fs.readFileSync(path.join(__dirname, 'impact205.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact205.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.equal(cases.length, 20);
    for (const line of cases) {
      const [light, scenario, ...expected] = line.split(',');
      const arg = JSON.stringify([light === 'night', scenario]);
      const got = await page.evaluate('(\n' + impact + '\n)(' + arg + ')');
      assert.equal(got[0], 'pass');
      assert.deepEqual(got, expected);
    }
    console.log('All 20 panel and impact cases passed.');
    console.table(await page.evaluate(verifyPowertrain));
    console.table(await page.evaluate(verifyCabins));
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}


function exterior() {
  function pillarChecks(m) {
    // Test both diagonals. Projecting onto longitudinal position and
    // height minus half-width unwraps the side and roof into one chart.
    const rows=m.design.glRows;
    const at=u=>rows.find(r=>r.u===u).pts;
    let triangles=0, minimum=Infinity;
    function orientation(a,b,c,sign) {
      const h=p=>p[1]-p[0];
      const det=(b[2]-a[2])*(h(c)-h(a))-(c[2]-a[2])*(h(b)-h(a));
      minimum=Math.min(minimum,sign*det);
      if(!(sign*det>0))throw Error('Collapsed or folded pillar cell at '+JSON.stringify([a,b,c]));
    }
    function cell(q,sign) {
      for(let i=0;i<4;i++)orientation(q[i],q[(i+1)%4],q[(i+2)%4],sign);
      triangles+=2;
    }
    for(const back of [false,true]){
      const {courses,fan}=glPost203(at,back),sign=back?-1:1;
      for(const t of fan)orientation(...t,sign);
      triangles+=fan.length;
      for(let i=1;i<courses.length;i++){
        const a=courses[i-1],b=courses[i];
        for(let j=1;j<a.length;j++)cell([a[j-1],b[j-1],b[j],a[j]],sign);
      }
    }
    for(let i=1;i<rows.length;i++){
      const {u,pts:a}=rows[i-1],b=rows[i].pts;
      if(u<636||u>=3090)continue;
      for(let j=10;j<a.length-1;j++){
        if(j===11&&u>=937&&u<2540){
          for(let k=1;k<glRise203.length;k++){
            const l=glRise203[k-1],h=glRise203[k];
            cell([glPane203(a,l),glPane203(b,l),glPane203(b,h),glPane203(a,h)],1);
          }
        }else if(a[j]&&b[j]&&a[j+1]&&b[j+1])cell([a[j],b[j],b[j+1],a[j+1]],1);
      }
    }
    // Use the actual built triangles. Test the legs and header against
    // the windscreen, side glass, pillars, scuttle and roof on both sides.
    const V=THREE.Vector3;
    function faces(name,match) {
      const g=m.root.getObjectByName(name+'Mesh').geometry;
      const points=g.attributes.position,parts=g.userData.gb.parts,faces=[];
      for(const p of parts.filter(match))for(let t=p.start;t<p.end;t++){
        const v=[0,1,2].map(i=>new V().fromBufferAttribute(points,3*t+i));
        if(v.some(q=>q.y>.85&&q.z>-.25))faces.push(new THREE.Triangle(...v));
      }
      if(!faces.length)throw Error('Missing '+name+' faces');
      return faces;
    }
    const metal=faces('Body',p=>p.kind==='shell'),glass=faces('Glass',p=>p.kind==='glass');
    const cage=faces('Interior',p=>p.tag==='cage');
    const ray=new THREE.Ray(),dir=new V(),hit=new V();
    function touches(t,f){
      for(const [a,b] of [[t.a,t.b],[t.b,t.c],[t.c,t.a]]){
        ray.set(a,dir.subVectors(b,a).normalize());
        if(ray.intersectTriangle(f.a,f.b,f.c,false,hit)&&hit.distanceToSquared(a)<=a.distanceToSquared(b))return true;
      }
      return false;
    }
    let gap=Infinity;
    for(const t of cage)for(const f of [...metal,...glass]){
      if(touches(t,f)||touches(f,t))throw Error('Cage intersects front upper body or glass '+JSON.stringify([t,f]));
      for(const v of [t.a,t.b,t.c]){
        f.closestPointToPoint(v,hit);
        gap=Math.min(gap,v.distanceTo(hit));
      }
    }
    if(!(gap>.003))throw Error('Cage vertex too close to body or glass');
    return {triangles,minimum,cage:cage.length,gapMm:gap*1000};
  }
  // FIA form 1706, scan of page 7. Render the long edge at 2550 px, crop
  // 1250 x 920 centred horizontally, ending 53 px above the bottom edge.
  // Compare the same hard points on both meshes. Each projection is scaled
  // separately to accommodate the two drawings on the scanned sheet.
  function measure(rows) {
   const at=(u,j)=>rows.find(r=>r.u===u).pts.at(j);
   const targets=[
     ['side','bonnet front',86,208,at(-729,-1)],
     ['side','bonnet over front axle',226,185,at(0,-1)],
     ['side','scuttle centre',358,182,at(690,-1)],
     ['side','windscreen top',461,117,at(900,-1)],
     ['side','A post foot',412,191,at(937,11)],
     ['side','A post head',489,124,at(937,12)],
     ['side','door glass foot',597,190,at(1916,11)],
     ['side','door glass head',599,121,at(1916,12)],
     ['side','louvre leading foot',678,186,at(2250,11)],
     ['side','louvre leading head',636,121,at(2250,12)],
     ['side','louvre trailing foot',723,185,at(2540,11)],
     ['side','louvre trailing head',671,127,at(2540,12)],
     ['side','backlight top',709,114,at(2619,-1)],
     ['side','backlight centre foot',849,188,at(3011,-1)],
     ['side','boot trailing edge',958,201,at(3785,-1)],
     ['plan','front screen middle',362,685,at(690,-1)],
     ['plan','upper screen middle',460,685,at(900,-1)],
     ['plan','bonnet corner',86,592,at(-729,15)],
     ['plan','bonnet at scuttle',336,565,at(560,15)],
     ['plan','side glass lower leading end',410,551,at(937,11)],
     ['plan','backlight upper middle',715,685,at(2619,-1)],
     ['plan','backlight lower middle',855,685,at(3011,-1)],
     ['plan','backlight bottom corner',779,565,at(3011,15)],
     ['plan','boot front centre',857,685,at(3150,-1)],
     ['plan','boot outer front',815,562,at(3150,15)]
   ];
   return targets.map(([view,feature,x,y,[half,height,u]])=>{
     const side=view==='side';
     const px=side?226.5+u*545.5/2815:232.5+u*915/4750;
     const py=side?353-height*246/1330:685-half*331/1790;
     return {view,feature,x,y,dx:+(px-x).toFixed(2),dy:+(py-y).toFixed(2),errorPx:+Math.hypot(px-x,py-y).toFixed(2)};
   });
  }

  const S = G.spec = carById('galliot_v8');
  const check = (ok, label) => { if (!ok) throw Error(label); };
  Gfx.level = 'high';
  let measured, elevation;
  const joints=[];
  for (const night of [false, true]) {
    const m = buildCarMesh(S, false, night);
    try {
      CarLights.glowFor(m);
      const d = carFactory.debugInspectCar(S.id, { car: m, quiet: true });
      check(!d.issues.length, d.issues.join(', '));
      measured = d.landmarks;
      const expected = { head: 2, tail: 2, aux: 4, fog: 0 };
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
      check(m.design.glRows.length === glU203.length, 'loft stations');
      check(m.design.glRows.every(r => r.pts.every(q => q.every(Number.isFinite))), 'shell points');
      check(m.bay.exhaust.tips.length === 2 && m.bay.exhaust.tips.every(p => p[0] > .4), 'paired left outlets');
      check(segs.filter(s=>s.g===LAMP_KIND.head && s.cell==='hround').length===4, 'paired circular headlamp optics');
      check(m.design.glRows.find(row=>row.u===0).pts[8][0]===880, 'FIA sheet 1 front width');
      check(m.design.glRows.find(row=>row.u===2815).pts[8][0]===891, 'FIA sheet 1 rear width');
      check(d.shell.closed&&d.shell.outward,'open or inverted shell');
      elevation=measure(m.design.glRows);
      joints.push(pillarChecks(m));
    } finally {
      dropCarMesh(m);
    }
  }
  return {measured, elevation, joints};
}
function verifyCabins() {
  const test = (ok, message) => { if (!ok) throw Error(message); };
  const rows = [], kit = carFactoryG4, galliot = 'galliot_v8';
  function build(id, options = {}) {
    const m = kit.buildRig(id, options);
    const mesh = m.root.getObjectByName('InteriorMesh'), aux = m.I?.g35 || [];
    if (mesh) {
      for (const [key, attr] of Object.entries(mesh.geometry.attributes)) {
        test(attr.array.every(Number.isFinite), id + ' invalid ' + key);
      }
      const joints = mesh.geometry.attributes.skinIndex.array;
      test(joints.every(k => k < mesh.skeleton.bones.length), id + ' invalid joint');
      if (id === galliot) {
        const extra = options.look ? (options.look.gauges === 'pillar' ? 2 : 3) : 0;
        test(aux.length === 8 + extra, 'Missing gauge');
        test(aux.every(({ bone }, i) => bone === mesh.skeleton.bones[i + 7] && joints.includes(i + 7)), 'Overlapping gauge bones');
        test(m.trip && m.crewRig, 'Missing trip meter or crew');
        test(m.crewRig.R.look.seat === (options.look ? 0 : 'galliot'), 'Wrong seat');
        test(m.crewRig.R.era.wheel.style === (options.look ? 'classic' : 'galliot'), 'Wrong wheel');
      } else {
        test(id === 'barque_21t' || id === 'ketch_30' || (!m.trip && !m.compoundBoostBar), 'Unexpected instrument in ' + id);
      }
    } else test(options.ghost, 'Missing cabin in ' + id);
    rows.push({ id, quality: Gfx.level, trim: options.ghost ? 'ghost' : options.look?.gauges || 'stock', aux: aux.length });
    return m;
  }

  Gfx.level = 'high';
  for (const id of Object.keys(kit.designs)) if (id !== galliot) build(id);
  const spec = kit.specOf(galliot);
  for (const quality of ['high', 'vlow']) {
    Gfx.level = quality;
    build(galliot, { ghost: true });
    for (const gauges of ['centre', 'pillar', 'triple']) {
      build(galliot, { look: lkClean({ gauges, wheel: 'wood', seat: 'low', belt: 'blue', cage: 'body' }) });
    }
    const m = build(galliot);
    const R = m.crewRig.R;
    test(m.speedo === 260 && R.wheelR === 0.183 && R.look.seat === 'galliot', 'SLC controls');
    test(R.noClutch && R.lever==='auto', 'Automatic and two pedals');
    const crewSkin=m.crewRig.mesh.geometry.attributes.skinIndex.array;
    test(!crewSkin.includes(R.bi.Pedal0) && [1,2].every(i=>crewSkin.includes(R.bi['Pedal'+i])), 'Brake and accelerator only');
    test(m.I.g35.every((g,i) => g.dial === 20 + i), 'Combined dials and clock');
    const c = { u: 130 / 3.6, rpm: 5000, gear: 3, lastThr: 0.75, delta: 0, boost: 0.75, es: { Tc: 100 } };
    Object.assign(G, { mesh: m, car: c, time: 900, T: { startIdx: 0 }, odo: 12340, prog: 350, splitIdx: [100, 400] });
    for (let i = 0; i < 110; i++) {
      c.delta = 0.35 * Math.sin(0.12 * i);
      if (i === 13) c.gear = 2;
      animateInterior(m, c, spec, 1 / 30, i >= 50 && i < 65, true, 0);
    }
    test(!window.__crewErr, 'Crew animation failed');
    const near = (a, b) => Math.abs(a - b) < 0.001;
    const read = n => m.I.g35.find(g => g.dial === n).bone.rotation.z;
    test(near(m.I.tach.rotation.z, -232*Math.PI/180), 'Tachometer at 5000 rpm');
    test(near(m.I.boost.rotation.z, 0), 'Speedometer at 130 km/h');
    test(near(read(21), -249.25*Math.PI/180), 'Live coolant at 100 degrees');
    test(near(read(26), -141*7/11*Math.PI/180), 'Live Speedpilot at 130 km/h');
    test(near(read(27), -Math.PI/24), 'Stage clock at 15 minutes');
    test(m.I.g35.every(g => Number.isFinite(g.bone.rotation.z)), 'Invalid gauge angle');
    test(near(m.trip.x, 12.34) && near(m.trip.y, 0.25 * STEP), 'Trip meter after a split');
    G.odo = 500;
    G.prog = 90;
    animateInterior(m, c, spec, 1 / 30, false, true, 0);
    test(near(m.trip.x, 0.5) && near(m.trip.y, 0.09 * STEP), 'Trip meter after rewinding');
    m.sync({rpm:6000,speed:260,screen:{oilP:1.5,oilT:100,Tc:80,time:3600}});
    test(near(m.I.tach.rotation.z,-1.5*Math.PI), '6000 rpm at nine o’clock');
    test(near(m.I.boost.rotation.z,-141*Math.PI/180), '260 km/h');
    test(near(read(21), -234.5*Math.PI/180) && near(read(22), -125.5*Math.PI/180), 'Coolant and pressure');
    test(near(read(23), 0) && near(read(27), -Math.PI/6), 'Oil temperature and stage clock');
    test(near(read(26), -141*Math.PI/180), 'Speedpilot upper stop');
    m.sync({rpm:0,speed:0,screen:{oilP:0,oilT:17,Tc:20,time:0}});
    test(near(m.I.tach.rotation.z,-42*Math.PI/180) && near(m.I.boost.rotation.z,141*Math.PI/180), 'At rest');
    test(near(read(23), 67*Math.PI/180) && near(read(22), -155*Math.PI/180), 'Cold engine');
  }
  return rows;
}

check().catch(error => { console.error(error); process.exitCode = 1; });

function verifyPowertrain() {
  function test(ok, why) { if (!ok) throw Error(why); }
  const result = [];
  for (const level of ['high', 'vlow']) {
    const S = G.spec = carById('galliot_v8');
    Gfx.level = level;
    const m = factoryFor(S.id).buildRig(S.id);
    const B = m.bay, e = B.engF;
    test(B.gl205 && S.cyl===8 && S.gears.join('/')==='2.31/1.46/1' && S.final===3.46, 'Powertrain configuration');
    const axle = m.wheels.map(w => w.piv.position.clone());
    const eq = (a,b) => Math.hypot(...a.map((v,i)=>v-b[i])) < .0001;
    test(e.z0>axle[0].z && e.z1<axle[0].z && e.gb.z0>=e.z1 && e.gb.z1===B.prop.a[2], 'Front engine and converter order');
    test(B.prop.a[2]>B.prop.zm && B.prop.zm>B.prop.b[2] && eq(B.prop.b,B.drive.r.nose), 'Propeller shaft continuity');
    test(Math.abs(B.drive.r.z-axle[2].z)<.0001 && !B.drive.f && B.prop.r===1, 'Rear-wheel drive');
    test(S.suspT.join('/')==='wishbone/semi', 'Suspension layout');
    const ex = B.exhaust;
    test(e.ex.length===8 && e.ex.filter(p=>p[0]>0).length===4, 'Four exhaust ports per bank');
    test(ex.ends.length===2 && ex.tips.length===2 && ex.boxes.length===2 && ex.branches.length===2, 'Twin outlets');
    for(const [n,[i,j,k]] of ex.branches.entries()){
      test(eq(ex.runs[k-1][1],ex.ends[n]) && eq(ex.ends[n],ex.tips[n]),'Tail sockets');
      test(ex.ends[n][0]>0 && Math.abs(ex.ends[n][2]+2.34695)<.0001, 'Left exits');
      test(ex.runs[i][0][0]*(n?-1:1)>0, 'Exhaust bank');
      const inside=pt=>pt.every((v,axis)=>v>=Math.min(...ex.boxes[1].slice(axis*2,axis*2+2))&&v<=Math.max(...ex.boxes[1].slice(axis*2,axis*2+2)));
      test(inside(ex.runs[j-1][1])&&inside(ex.runs[j][0]),'Rear silencer connections');
      for(let h=i;h<k;h++){
        const [a,b]=ex.runs[h];
        test(!eq(a,b)&&(h===i||h===j||eq(a,ex.runs[h-1][1])),'Pipe continuity');
      }
    }
    detail110(m,true);
    const mesh = m.detail110, tags = new Set();
    let hoodGap = Infinity, ground = Infinity, blades = 0, primaries = 0, injectors = 0;
    for (const g of [m.root.getObjectByName('BodyMesh').geometry, mesh.geometry]) {
      const v = g.attributes.position.array;
      for (const p of g.userData.gb?.parts || g.userData.parts) {
        if (!p.unit?.startsWith('gl205.') && !['induction111','flow111','header111'].includes(p.unit)) continue;
        tags.add(p.tag);
        if(p.tag==='fan blades' && p.kind==='box') blades++;
        if(p.tag==='exhaust manifold' && p.end-p.start===48) primaries++;
        if(p.tag==='injector' && p.kind==='turned') injectors++;
        for (let i=p.start*9;i<p.end*9;i+=3) {
          const x=Math.abs(v[i]*1000), y=v[i+1]*1000, u=1323.05-v[i+2]*1000;
          test(Number.isFinite(x+y+u), 'Invalid '+p.tag);
          if(u>=-729 && u<=560){
            const w=xeLine165(u,[[-782,496],[-729,504],[0,621],[636,665]]);
            if(x<=w)hoodGap=Math.min(hoodGap,xeLine165(u,glHood203)-10*(x/w)**2-y);
          }
          ground=Math.min(ground,y);
        }
      }
    }
    for(const k of ['V8 cylinder bank','cam cover','air cleaner','fuel distributor','front sump','three speed automatic','final drive','centre support','rear silencer','sump guard','rear carrier'])test(tags.has(k),k);
    test(blades===8 && primaries===8 && injectors===8,'Fan, header and injector counts '+[blades,primaries,injectors]);
    test(hoodGap>10 && ground>100,'Fitting envelope '+hoodGap+'/'+ground);
    const counts=m.mech.P.filter(p=>p.gl205);
    for(const [part,n] of [['upper arm',4],['lower arm',4],['semi-trailing arm',4],['spring pan',4],['damper foot',4]])test(counts.filter(p=>p.gl205===part).length===n,part);
    test(m.mech.P.filter(p=>p.spin==='prop').length===4,'Two live propeller shaft sections');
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
    test(m._p36?.engine?.Q?.P.id==='hood' && m._p36.engine.a>1, 'Bonnet opening');
    ws36Panel(m,'engine',false,4);
    result.push({level,hoodGapMM:hoodGap.toFixed(1),heightMM:ground.toFixed(1),poses:seen.size,pipeRuns:ex.runs.length});
    dropCarMesh(m);
  }
  return result;
}
