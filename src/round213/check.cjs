// Usage from the repo root with Playwright and Chromium installed
// node src/round213/check.cjs
// Use the same local Three.js r128 file that the game loads.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');

async function check() {
  const file = path.resolve(__dirname, '../../index.html');
  const pageBytes = fs.readFileSync(file);
  const html = pageBytes.toString();
  const fileText=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
  const solo=fileText('Seed-Rally-86-213-Polacca-Solo.html');
  const viewer=fileText('Seed-Rally-86-213-Polacca-Views.html');
  const model=fileText('polacca213.js');
  for(const build of [html,solo,viewer]){
    assert.ok(build.includes(model),'Inconsistent Polacca geometry');
    assert.ok(build.includes("const SR86_BUILD = '213';"),'Stale build number');
    assert.ok(build.includes('const PO_DICT213 = '),'Missing visibility dictionary');
  }
  assert.equal(JSON.parse(fileText('cameras213.json')).length,24);
  assert.equal(JSON.parse(fileText('sources213.json')).length,24);
  assert.ok(viewer.includes('function poGallery213(')&&viewer.includes('function poHull211('),'Missing comparison geometry or guides');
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
    const audit = fs.readFileSync(path.join(__dirname, 'audit213.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit213.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit213.csv across 32 headings.');
    const profiles=await page.evaluate(exterior);
    assert.equal(profiles.length,2);
    for(const p of profiles){
      for(const name of ['photo','drawing']){
        const expected=fs.readFileSync(path.join(__dirname,'../round211/'+name+'211.csv'),'utf8').trim().split(/\r?\n/).slice(1);
        assert.deepEqual(p[name].residuals.map(row=>row.join(',')),expected);
        const previous=fs.readFileSync(path.join(__dirname,'../round210/'+name+'210.csv'),'utf8').trim().split(/\r?\n/).slice(1);
        assert.deepEqual(expected.map(v=>v.split(',').slice(0,3)),previous.map(v=>v.split(',').slice(0,3)));
        const baseline=Math.sqrt(previous.reduce((a,v)=>a+Number(v.split(',').at(-1))**2,0)/previous.length);
        assert.ok(p[name].rms<baseline,'Profile deviates more than Build 210');
        console.log(p.night?'Night':'Day',name,p[name].rms.toFixed(2),'px RMS',p.checked,'side triangles');
      }
    }
    const impact = fs.readFileSync(path.join(__dirname, 'impact213.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact213.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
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
    assert.ok(zlib.gunzipSync(fs.readFileSync(file + '.gz')).equals(pageBytes), 'gzip differs from game');
    assert.ok(zlib.brotliDecompressSync(fs.readFileSync(file + '.br')).equals(pageBytes), 'Brotli differs from game');
  } finally {
    await browser.close();
  }
}

check().catch(error => { console.error(error); process.exitCode = 1; });

function exterior(){
  const S=G.spec=carById('polacca_v4'),reports=[];
  const expect=(ok,why)=>{if(!ok)throw Error(why)};
  for(const night of [false,true]){
    Gfx.level=night?'vlow':'high';
    const m=buildCarMesh(S,false,night);
    CarLights.glowFor(m);
    const inspect=carFactory.debugInspectCar(S.id,{car:m,quiet:true});
    expect(inspect.landmarks.length===30&&inspect.landmarks.every(r=>r.ok&&Number.isFinite(r.measured)),'Body landmarks');
    const axles=m.wheels.map(w=>w.piv.position),fa=axles[0].z;
    const g=m.root.getObjectByName('BodyMesh').geometry,pos=g.attributes.position;
    const box=new THREE.Box3();
    for(const p of g.userData.gb.parts.filter(p=>p.kind==='shell')){
      for(let i=p.start*3;i<p.end*3;i++)box.expandByPoint(new THREE.Vector3().fromBufferAttribute(pos,i));
    }
    const rows=m.design.poRows,at=u=>rows.find(r=>r.u===u);
    const width=u=>2*Math.max(...at(u).pts.map(p=>p[0]));
    expect(width(0)===1685&&width(2330)===1670,'FIA arch widths');
    for(const r of rows){
      for(let j=5;j<r.pts.length;j++)expect(r.pts[j][1]>r.pts[j-1][1],'Fold at '+r.u+' row '+j);
    }
    expect(at(1793).side[7][2]-at(1759).side[7][2]<40,'Door pillar exceeds 40 mm');
    expect(at(1777).pts[6][2]<at(1777).pts[7][2]&&at(1777).pts[7][2]<at(1777).pts[8][2],'Door return');
    const mm=v=>Math.round(v*1000);
    expect(mm(box.max.z-fa)===805&&mm(fa-box.min.z)===3130&&mm(box.max.y)===1300,'Extents');
    expect(mm(fa-axles[2].z)===2330,'Wheelbase');
    const count=k=>m.lamps.filter(l=>l.kind===k).length;
    expect(count('head')===4&&count('aux')===(night?4:0)&&count('tail')===2&&count('rev')===2,'Lamp count');
    for(const s of [-1,1]){
      const heads=m.lamps.filter(l=>l.kind==='head'&&l.p[0]*s>0).sort((x,y)=>s*(x.p[0]-y.p[0]));
      expect(heads.length===2&&heads[0].r>heads[1].r,'Larger inboard lamps');
    }
    for(const l of m.lamps.filter(l=>l.kind==='rev'))expect(l.cells.map(c=>c[1]).join()==='none,rev','Rear light sections');
    // Check both diagonals of every side panel in longitudinal elevation.
    // At the corners the roof rail tapers into the A and C posts.
    let checked=0;
    const side=rows.filter(r=>r.side);
    for(let i=1;i<side.length;i++){
      const l=side[i-1].side,r=side[i].side;
      for(let j=1;j<l.length;j++){
        const q=[l[j-1],r[j-1],r[j],l[j]];
        for(let k=0;k<4;k++){
          const a=q[k],b=q[(k+1)%4],c=q[(k+2)%4];
          const area=(b[2]-a[2])*(c[1]-a[1])-(c[2]-a[2])*(b[1]-a[1]);
          expect(area>0,'Reversed side at '+side[i].u+' row '+j);
          checked++;
        }
      }
    }
    for(const key of ['Body','Glass','Interior']){
      const mesh=m.root.getObjectByName(key+'Mesh').geometry;
      for(const attr of ['position','normal'])expect(mesh.attributes[attr].array.every(Number.isFinite),key+' '+attr);
    }
    // Manual picks from the 790 x 474 four-view drawing and the 710 x 368
    // crop of the works broadside. One scale per view, fixed by the axle span.
    const targets=[
      ['Bonnet nose',at(-805).lid.at(-1),274,87,70,208],
      ['Bonnet above front wheel',at(0).lid.at(-1),363,68,172,184],
      ['Scuttle',at(690).lid.at(-1),413,64,241,178],
      ['Windscreen top',at(690).roof.at(-1),475,23,318,122],
      ['Roof',at(1350).roof.at(-1),518,21,382,118],
      ['A post lower',at(741).side[0],441,70,284,182],
      ['A post upper',at(741).side[7],484,30,331,129],
      ['Door glass front divider',at(927).side[0],466,70,310,182],
      ['Door glass lower rear',at(1759).side[0],556,71,435,182],
      ['Door glass upper rear',at(1759).side[7],556,33,437,131],
      ['Quarter light foot',at(2215).side[0],607,72,506,182],
      ['C post foot',at(2315).side[0],620,74,520,184],
      ['Rear glass base',at(2315).lid.at(-1),632,73,539,181],
      ['Tail edge',at(3130).lid.at(-1),709,88,640,197],
      ['Front arch',at(0).pts[4],363,93,172,211],
      ['Rear arch',at(2330).pts[4],621,97,522,212],
      ['Door sill',at(1350).pts[4],516,140,377,276]
    ];
    function profile(j,x0,y0,span){
      const residuals=targets.map(([label,[,h,u],...target])=>{
        const x=target[j],y=target[j+1],px=x0+span*u/2330,py=y0-span*h/2330;
        return [label,x,y,+px.toFixed(2),+py.toFixed(2),+Math.hypot(px-x,py-y).toFixed(2)]
      });
      const rms=Math.sqrt(residuals.reduce((v,r)=>v+r.at(-1)**2,0)/targets.length);
      return {rms,residuals};
    }
    reports.push({night,checked,photo:profile(2,172,310,350),drawing:profile(0,363.5,160,257.5)});
    dropCarMesh(m);
  }
  return reports;
}

function verifyCabins() {
  const test = (ok, message) => { if (!ok) throw Error(message); };
  const rows = [], kit = carFactoryG4, polacca = 'polacca_v4';
  function build(id, options = {}) {
    const m = kit.buildRig(id, options);
    const mesh = m.root.getObjectByName('InteriorMesh'), aux = m.I?.g35 || [];
    if (mesh) {
      for (const [key, attr] of Object.entries(mesh.geometry.attributes)) {
        test(attr.array.every(Number.isFinite), id + ' invalid ' + key);
      }
      const joints = mesh.geometry.attributes.skinIndex.array;
      test(joints.every(k => k < mesh.skeleton.bones.length), id + ' invalid joint');
      if (id === polacca) {
        const extra = options.look ? (options.look.gauges === 'pillar' ? 2 : 3) : 0;
        test(aux.length === 3 + extra, 'Missing gauge');
        test(aux.every(({ bone }, i) => bone === mesh.skeleton.bones[i + 7] && joints.includes(i + 7)), 'Overlapping gauge bones');
        test(!m.trip && m.crewRig, 'Unexpected trip meter or missing crew');
        test(m.crewRig.R.look.seat === (options.look ? 0 : 'polacca'), 'Wrong seat');
        test(m.crewRig.R.era.wheel.style === (options.look ? 'classic' : 'polacca'), 'Wrong wheel');
      } else {
        test(id === 'yawl_20t' || id === 'barque_21t' || id === 'ketch_30' || id === 'galliot_v8' || (!m.trip && !m.compoundBoostBar), 'Unexpected instrument in ' + id);
      }
    } else test(options.ghost, 'Missing cabin in ' + id);
    rows.push({ id, quality: Gfx.level, trim: options.ghost ? 'ghost' : options.look?.gauges || 'stock', aux: aux.length });
    return m;
  }

  Gfx.level = 'high';
  for (const id of Object.keys(kit.designs)) if (id !== polacca) build(id);
  const spec = kit.specOf(polacca);
  for (const quality of ['high', 'vlow']) {
    Gfx.level = quality;
    build(polacca, { ghost: true });
    for (const gauges of ['centre', 'pillar', 'triple']) {
      build(polacca, { look: lkClean({ gauges, wheel: 'wood', seat: 'low', belt: 'blue', cage: 'body' }) });
    }
    const m = build(polacca);
    const R = m.crewRig.R;
    test(R.wheelR === 0.178 && R.look.seat === 'polacca', 'HF controls');
    test(!R.noClutch && R.lever==='H', 'H-pattern manual');
    const crewSkin=m.crewRig.mesh.geometry.attributes.skinIndex.array;
    test([0,1,2].every(i=>crewSkin.includes(R.bi['Pedal'+i])), 'Clutch, brake and accelerator');
    test(m.I.g35.map(g=>g.dial).join(',')==='20,21,22', 'Fuel, ammeter and coolant');
    // Compare each shoulder belt vertex to its seat's padded headrest in seat coordinates.
    const {position: pos,aPat: pattern} = m.crewRig.mesh.geometry.attributes;
    for (const r of Object.values(R.seatG)) {
      const bottom = r.rows.at(-1)[0] + .084;
      let samples = 0;
      for (let i=0; i<pos.count; i++) {
        if (pattern.getW(i)%32 !== CREW_PAT.strap || Math.abs(pos.getX(i)-r.x) > .136) continue;
        samples++;
        const q = cv3.sub([pos.getX(i), pos.getY(i), pos.getZ(i)], r.O);
        const height = cv3.dot(q,r.bd), depth = cv3.dot(q,r.fd);
        test(height < bottom || height > bottom+.148 || depth < -.107 || depth > -.01, 'Shoulder belt inside headrest');
      }
      test(samples>0, 'Missing shoulder straps');
    }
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
    const deg = n => Math.PI * n / 180;
    test(near(m.I.tach.rotation.z, deg(6)), 'Tachometer at 5000 rpm');
    test(near(read(20), -deg(27)), 'Three-quarter tank');
    test(near(read(21), 0), 'Neutral ammeter');
    test(near(read(22), -deg(67)), 'Coolant at 100 degrees C');
    m.sync({rpm:6000,screen:{oilP:5,Tc:80}});
    test(near(m.I.tach.rotation.z,-deg(25.4)), '6000 rpm');
    test(near(m.I.boost.rotation.z,0) && near(read(22),0), 'Oil at 5 bar and coolant at 80 C');
    m.sync({rpm:0,screen:{oilP:0,Tc:20}});
    test(near(m.I.tach.rotation.z,deg(163)) && near(m.I.boost.rotation.z,deg(52)), 'At rest');
    test(near(read(22),deg(134)), 'Cold engine');
    m.sync({rpm:11000,screen:{oilP:13,Tc:130}});
    test(near(m.I.tach.rotation.z,-deg(151)) && near(m.I.boost.rotation.z,-deg(52)) && near(read(22),-deg(134)), 'Scale limits');
  }
  return rows;
}

function verifyPowertrain(){
  const test=(ok,msg)=>{if(!ok)throw Error(msg)};
  const result=[];
  for(const level of ['high','vlow']){
    const S=G.spec=carById('polacca_v4');
    Gfx.level=level;
    const m=factoryFor(S.id).buildRig(S.id);
    const B=m.bay,e=B.engF;
    test(B.po213 && S.cyl===4 && S.fs===1 && S.gears.join('/')==='2.492/1.844/1.46/1.208/1' && S.final===4.3,'V4 and five forward ratios');
    const axle=m.wheels.map(w=>w.piv.position.clone());
    const eq=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<.0001;
    test(e.inclination===45&&e.gb.z1<axle[0].z&&e.clutch[2]>axle[0].z&&e.z1>e.clutch[2],'Canted V4 ahead of the front final drive');
    test(Math.abs(B.drive.f.z-axle[0].z)<.0001&&!B.drive.r&&!B.prop,'Front transaxle');
    test(S.suspT.join('/')==='wishbone/beam','Suspension types');
    const ex=B.exhaust;
    test(e.ex.length===4&&e.ex.every(p=>p[0]>0),'Exhaust ports');
    test(ex.ends.length===1&&ex.tips.length===1&&ex.boxes.length===2&&ex.branches.length===1,'Single exhaust');
    const [[i,j,k]]=ex.branches;
    test(eq(ex.runs[k-1][1],ex.ends[0])&&eq(ex.ends[0],m.exhaust.stubs[0]),'Tailpipe socket');
    test(eq(ex.ends[0],m.exhaust.tips[0].map((x,i)=>i===2?x+.14:x)),'Tip extension');
    const inside=pt=>pt.every((v,a)=>v>=Math.min(...ex.boxes[1].slice(a*2,a*2+2))&&v<=Math.max(...ex.boxes[1].slice(a*2,a*2+2)));
    test(inside(ex.runs[j-1][1])&&inside(ex.runs[j][0]),'Rear silencer connections');
    for(let h=i;h<k;h++){
      const [a,b]=ex.runs[h];
      test(!eq(a,b)&&(h===i||h===j||eq(a,ex.runs[h-1][1])),'Pipe continuity');
      for(const [ai,allowance] of [[2,.065]]){
        const z=axle[ai].z;
        if(a[2]>=z&&b[2]<z){
          const y=a[1]+(z-a[2])*(b[1]-a[1])/(b[2]-a[2]);
          test(y-allowance-.026>axle[ai].y+.032,'Pipe over axle at full bump');
        }
      }
    }
    detail110(m,true);
    const mesh=m.detail110,tags=new Set();
    let hoodGap=Infinity,ground=Infinity,stacks=0,headers=0,screenWires=0;
    for(const g of [m.root.getObjectByName('BodyMesh').geometry,mesh.geometry]){
      for(const key of ['position','normal'])test(g.attributes[key].array.every(Number.isFinite),'Invalid '+key);
      const v=g.attributes.position.array;
      for(const p of g.userData.gb?.parts||g.userData.parts){
        if(!p.unit?.startsWith('po213.')&&!['induction111','flow111','header111'].includes(p.unit))continue;
        tags.add(p.tag);
        if(p.tag==='velocity stacks'&&p.kind==='turned')stacks++;
        if(p.tag==='exhaust manifold'&&p.kind==='turned'&&g!==mesh.geometry)headers++;
        if(p.tag==='mesh screen'&&p.kind==='turned'&&p.end-p.start===48)screenWires++;
        for(let j=p.start*9;j<p.end*9;j+=3){
          const x=Math.abs(v[j]*1000),y=v[j+1]*1000,u=885.4-v[j+2]*1000;
          if(u>=-805&&u<=393&&x<600)hoodGap=Math.min(hoodGap,xeLine165(u,poHood211)-21*(x/620)**2-y);
          ground=Math.min(ground,y);
        }
      }
    }
    for(const tag of ['cam cover','distributor','plug leads','ignition coil','inlet manifold','twin carburettors','five speed gearbox','clutch housing','front differential','sump guard','rear silencer','centre resonator'])test(tags.has(tag),tag);
    test(stacks===4&&headers===6&&screenWires===120,'Intake screens and header pipes '+[stacks,headers,screenWires]);
    test(ex.runs.some(([a,b])=>a[2]>axle[2].z&&b[2]<axle[2].z),'Exhaust crosses beam');
    test(hoodGap>10&&ground>100,'Clearances '+hoodGap+'/'+ground);
    // Look up through the bend under the rear seat and over the beam.
    // The complete pipe section must be below both floor skins.
    const floor=m.root.getObjectByName('BodyMesh').geometry;
    const cabin=m.root.getObjectByName('InteriorMesh').geometry;
    const up=new THREE.Vector3(0,1,0),ray=new THREE.Ray(new THREE.Vector3(),up);
    const tri=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],hit=new THREE.Vector3();
    const samples=[];
    for(const [a,b] of ex.runs.slice(i,j)){
      for(let n=0;n<5;n++){
        const p=a.map((v,d)=>v+(b[d]-v)*n/5);
        if(p[2]<-.815&&p[2]>-1.59)samples.push(p);
      }
    }
    test(samples.length>=25,'Rear exhaust samples');
    for(const geom of [floor,cabin]){
      const v=geom.attributes.position.array;
      for(const part of geom.userData.gb?.parts||geom.userData.parts){
        if(geom===floor&&part.kind!=='shell')continue;
        for(let n=part.start*9;n<part.end*9;n+=9){
          if(Math.min(v[n+1],v[n+4],v[n+7])>.56||Math.min(v[n+2],v[n+5],v[n+8])>-.81)continue;
          for(let h=0;h<3;h++)tri[h].fromArray(v,n+3*h);
          for(const [x,y,z] of samples){
            ray.origin.set(x,0,z);
            if(ray.intersectTriangle(...tri,false,hit))test(hit.y>y+.026,'Exhaust crosses floor at '+z);
          }
        }
      }
    }
    const counts=m.mech.P.filter(p=>p.po213);
    for(const [part,n] of [['upper wishbone',4],['lower wishbone',4],['transverse leaf',50],['rear leaf',80],['U bolt',8],['shackle',4],['damper eye',4],['Panhard rod',1],['dead axle',1]])test(counts.filter(p=>p.po213===part).length===n,part);
    test(m.motion169.P.filter(p=>p.id==='four stud flange').length===36,'Wheel stud pattern');
    test(m.mech.P.filter(p=>p.t==='ring'&&Math.abs(p.ro-.1285)<.0001&&Math.abs(Math.abs(p.x1-p.x0)-.009)<.0001&&p.pat==='plain').length===4,'257 x 9 mm solid discs');
    test(!m.mech.P.some(p=>p.spin==='prop'),'Unexpected propeller shaft');
    const seen=new Set();
    for(const mm of [-45,-15,0,30,65,'split']) for(const steer of [-25,0,25]) {
      m.wheels.forEach((w,i)=>{
        w.piv.position.y=axle[i].y+(mm==='split'?(i%2?-.045:.065):mm/1000);
        w.piv.rotation.y=i<2?steer*Math.PI/180:0;
        w.w.rotation.x=(mm==='split'?0:mm)*.03+steer*.17;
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
    test(seen.size===18,'Stale wheel positions');
    detail110(m,false);
    test(!mesh.visible&&!m.motion169.mesh.visible,'Detail visible at road distance');
    detail110(m,true);
    test(mesh===m.detail110 && m.motion169.mesh.visible,'Detail reuse');
    ws36Panel.cur={};
    ws36Panel(m,'engine',true,4);
    test(m._p36?.engine?.Q?.P.id==='hood' && m._p36.engine.a>1, 'Bonnet opening');
    const lid=m._p36.engine.Q;
    for(const sheet of lid.g.children){
      const v=sheet.geometry.attributes.position;
      for(let i=0;i<v.count;i++)test(lid.P.hinge.p[1]+v.getY(i)>.62,'Underfloor geometry lifted with the bonnet');
    }
    ws36Panel(m,'engine',false,4);
    result.push({level,hoodGapMM:hoodGap.toFixed(1),heightMM:ground.toFixed(1),poses:seen.size,pipeRuns:ex.runs.length});
    dropCarMesh(m);
  }
  return result;
}
