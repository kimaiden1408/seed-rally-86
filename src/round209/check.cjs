// Usage from the repo root with Playwright and Chromium installed
// node src/round209/check.cjs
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
    const audit = fs.readFileSync(path.join(__dirname, 'audit209.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit209.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit209.csv across 32 headings.');
    const profiles=await page.evaluate(exterior);
    assert.equal(profiles.length,2);
    const expectedProfile=fs.readFileSync(path.join(__dirname,'../round207/profile207.csv'),'utf8').trim().split(/\r?\n/).slice(1);
    function rmsFromFile(file){
      const errors=fs.readFileSync(path.join(__dirname,file),'utf8').trim().split(/\r?\n/).slice(1)
        .map(row=>Number(row.split(',').at(-1)));
      assert.equal(errors.length,19);
      return Math.sqrt(errors.reduce((sum,x)=>sum+x*x,0)/errors.length);
    }
    const previousPhoto=rmsFromFile('../round207/profile206.csv');
    const previousDrawing=rmsFromFile('../round207/drawing206.csv');
    const expectedDrawing=fs.readFileSync(path.join(__dirname,'../round207/drawing207.csv'),'utf8').trim().split(/\r?\n/).slice(1);
    for(const result of profiles){
      assert.deepEqual(result.residuals.map(row=>row.join(',')),expectedProfile);
      assert.deepEqual(result.side.residuals.map(row=>row.join(',')),expectedDrawing);
      assert.ok(result.rms<previousPhoto && result.side.rms<previousDrawing,'Both projections improve over 206');
      console.log(result.night?'Night':'Day',result.bare,result.overall,'mm, side RMS',result.rms.toFixed(2),'px, outline RMS',result.side.rms.toFixed(2),'px,',result.joints.triangles,'triangles checked for folds');
    }
    const impact = fs.readFileSync(path.join(__dirname, 'impact209.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact209.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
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

check().catch(error => { console.error(error); process.exitCode = 1; });

function exterior() {
  function pillarChecks(m) {
    // Test both diagonals. Projecting onto longitudinal position and
    // height minus half-width unwraps the side and roof into one chart.
    const rows=m.design.yaRows;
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
      const {courses,fan}=yaPost207(at,back),sign=back?-1:1;
      for(const t of fan)orientation(...t,sign);
      triangles+=fan.length;
      for(let i=1;i<courses.length;i++){
        const a=courses[i-1],b=courses[i];
        for(let j=1;j<a.length;j++)cell([a[j-1],b[j-1],b[j],a[j]],sign);
      }
    }
    for(let i=1;i<rows.length;i++){
      const {u,pts:a}=rows[i-1],b=rows[i].pts;
      if(u<299||u>=3285)continue;
      for(let j=10;j<a.length-1;j++){
        if(j===11&&u>=660&&u<2372){
          for(let k=1;k<yaRise207.length;k++){
            const l=yaRise207[k-1],h=yaRise207[k];
            cell([yaPane207(a,l),yaPane207(b,l),yaPane207(b,h),yaPane207(a,h)],1);
          }
        }else if(a[j]&&b[j]&&a[j+1]&&b[j+1])cell([a[j],b[j],b[j+1],a[j+1]],1);
      }
    }
    return {triangles,minimum};
  }
  const S=G.spec=carById('yawl_20t'),reports=[];
  Damage.mode='real';
  const expect=(value,why)=>{if(!value)throw Error(why)};
  // Side elevation, Vercity 971889. Manual pick coordinates on the
  // original 900 x 675 image. Use one scale from the axle centres.
  const points=[
    ['Bonnet at axle',0,23,697,303],
    ['Scuttle',390,23,632,297],
    ['A post at belt',660,11,565,309],
    ['A post at header',660,12,511,236],
    ['Roof at front gutter',660,15,516,224],
    ['Roof at centre post',1618,23,384,218],
    ['Door glass upper rear',1618,12,384,236],
    ['Door glass lower rear',1618,11,391,308],
    ['Quarter glass lower front',1661,11,382,307],
    ['Quarter glass upper front',1661,12,375,236],
    ['Quarter glass top rear',2372,12,291,240],
    ['Quarter glass bottom rear',2372,11,249,288],
    ['Roof trailing edge',2473,23,268,227],
    ['Deck at hatch lip',2859,23,175,295],
    ['Front arch',0,4,697,349],
    ['Rear arch',2473,4,230,351],
    ['Door leading edge',542,5,593,430],
    ['Door trailing edge',1618,5,402,430],
    ['Sill at mid door',1200,4,470,432]
  ];
  for(const night of [false,true]){
    Gfx.level=night?'vlow':'high';
    const m=buildCarMesh(S,false,night);
    CarLights.glowFor(m);
    const inspect=carFactory.debugInspectCar(S.id,{car:m,quiet:true});
    expect(inspect.landmarks.length===30&&inspect.landmarks.every(r=>r.ok&&Number.isFinite(r.measured)), 'Body landmarks');
    const axles=m.wheels.map(w=>w.piv.position),fa=axles[0].z;
    const length=(name,accept)=>{
      const g=m.root.getObjectByName(name+'Mesh').geometry;
      const p=g.attributes.position,box=new THREE.Box3();
      for(const part of g.userData.gb.parts.filter(accept)){
        for(let i=part.start*3;i<part.end*3;i++)box.expandByPoint(new THREE.Vector3().fromBufferAttribute(p,i));
      }
      return Math.round((box.max.z-box.min.z)*1000);
    };
    const bare=length('Body',p=>p.kind==='shell');
    const overall=length('Body',p=>p.kind==='bumper');
    expect(bare===4340&&overall===4530,'Body lengths');
    const aero=ae66Sheet(S);
    expect(m.design.ribs.every(r=>Number.isFinite(r.b)),'Bonnet and belt profile');
    expect(aero.P.A>0 && aero.C.length>0 && aero.C.every(c=>[c.y,c.cd,c.cl,c.h0].every(Number.isFinite)),'Aerodynamic surfaces');
    const rows=m.design.yaRows;
    const at=u=>rows.find(r=>r.u===u).pts;
    const width=u=>2*Math.max(...at(u).filter(Boolean).map(p=>p[0]));
    expect(width(0)===1650&&width(2473)===1690,'Widths at axles');
    expect(Math.round((fa-axles[2].z)*1000)===2473,'Wheelbase');
    const count=k=>m.lamps.filter(l=>l.kind===k).length;
    expect(count('head')===4&&count('aux')===(night?4:2)&&count('tail')===2,'Lamp kit');
    expect(m.lamps.every(l=>l.kind!=='tail'||l.cells.map(c=>c[1]).join()==='tail,stop,rev,none'),'Rear optical sections');
    // GetOutlines side silhouette. Front axle x=417, rear x=136 and ground y=163.
    // Use the same feature order as the photo with a separate pixel scale.
    const drawing=[[417, 58], [381, 51], [344, 60], [309, 13], [315, 10], [229, 4], [234, 13], [237, 59], [232, 58], [228, 13], [170, 15], [135, 48], [154, 9], [80, 48], [417, 82], [136, 84], [351, 128], [241, 128], [282, 129]];
    function project(target,x0,y0,wheelbase){
      const residuals=points.map(([label,u,index,x,y],i)=>{
        if(target)[x,y]=target[i];
        const [,h,d]=at(u)[index],px=x0-wheelbase*d/2473,py=y0-wheelbase*h/2473;
        return [label,x,y,+px.toFixed(2),+py.toFixed(2),+Math.hypot(px-x,py-y).toFixed(2)];
      });
      return {residuals,rms:Math.sqrt(residuals.reduce((v,q)=>v+q[5]**2,0)/points.length)};
    }
    const {residuals,rms}=project(null,697,479,467);
    const side=project(drawing,417,163,281);
    const joints=pillarChecks(m);
    reports.push({night,bare,overall,rms,residuals,side,joints});
    dropCarMesh(m);
  }
  return reports;
}

function verifyCabins() {
  const test = (ok, message) => { if (!ok) throw Error(message); };
  const rows = [], kit = carFactoryG4, yawl = 'yawl_20t';
  function build(id, options = {}) {
    const m = kit.buildRig(id, options);
    const mesh = m.root.getObjectByName('InteriorMesh'), aux = m.I?.g35 || [];
    if (mesh) {
      for (const [key, attr] of Object.entries(mesh.geometry.attributes)) {
        test(attr.array.every(Number.isFinite), id + ' invalid ' + key);
      }
      const joints = mesh.geometry.attributes.skinIndex.array;
      test(joints.every(k => k < mesh.skeleton.bones.length), id + ' invalid joint');
      if (id === yawl) {
        const extra = options.look ? (options.look.gauges === 'pillar' ? 2 : 3) : 0;
        test(aux.length === 5 + extra, 'Missing gauge');
        test(aux.every(({ bone }, i) => bone === mesh.skeleton.bones[i + 7] && joints.includes(i + 7)), 'Overlapping gauge bones');
        test(m.trip && m.crewRig, 'Missing trip meter or crew');
        test(m.crewRig.R.look.seat === (options.look ? 0 : 'yawl'), 'Wrong seat');
        test(m.crewRig.R.era.wheel.style === (options.look ? 'classic' : 'yawl'), 'Wrong wheel');
      } else {
        test(id === 'barque_21t' || id === 'ketch_30' || id === 'galliot_v8' || (!m.trip && !m.compoundBoostBar), 'Unexpected instrument in ' + id);
      }
    } else test(options.ghost, 'Missing cabin in ' + id);
    rows.push({ id, quality: Gfx.level, trim: options.ghost ? 'ghost' : options.look?.gauges || 'stock', aux: aux.length });
    return m;
  }

  Gfx.level = 'high';
  for (const id of Object.keys(kit.designs)) if (id !== yawl) build(id);
  const spec = kit.specOf(yawl);
  for (const quality of ['high', 'vlow']) {
    Gfx.level = quality;
    build(yawl, { ghost: true });
    for (const gauges of ['centre', 'pillar', 'triple']) {
      build(yawl, { look: lkClean({ gauges, wheel: 'wood', seat: 'low', belt: 'blue', cage: 'body' }) });
    }
    const m = build(yawl);
    const R = m.crewRig.R;
    test(m.speedo === 200 && R.wheelR === 0.178 && R.look.seat === 'yawl', 'Turbo controls');
    test(!R.noClutch && R.lever==='H', 'H-pattern manual');
    const crewSkin=m.crewRig.mesh.geometry.attributes.skinIndex.array;
    test([0,1,2].every(i=>crewSkin.includes(R.bi['Pedal'+i])), 'Clutch, brake and accelerator');
    test(m.I.g35.map(g=>g.dial).join(',')==='20,21,23,24,22', 'Combined fuel/coolant, oil and boost');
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
    test(near(m.I.tach.rotation.z, -deg(302.75)), 'Tachometer at 5000 rpm');
    test(near(m.I.boost.rotation.z, -deg(42.6)), 'Speedometer at 130 km/h');
    test(near(read(20), -deg(66)), 'Fixed fuel');
    test(near(read(21), deg(66)), 'Coolant at 100 degrees C');
    test(near(read(22), deg(110 - 220*1.05/(3*.980665))), 'Turbo pod at 75 percent spool');
    test(m.I.g35.every(g => Number.isFinite(g.bone.rotation.z)), 'Invalid gauge angle');
    test(near(m.trip.x, 12.34) && near(m.trip.y, 0.25 * STEP), 'Trip meter after a split');
    G.odo = 500;
    G.prog = 90;
    animateInterior(m, c, spec, 1 / 30, false, true, 0);
    test(near(m.trip.x, 0.5) && near(m.trip.y, 0.09 * STEP), 'Trip meter after rewinding');
    m.sync({rpm:6000,speed:200,screen:{oilP:4,oilT:100,Tc:80,boost:1.4709975}});
    test(near(m.I.tach.rotation.z,-deg(333.5)), '6000 rpm');
    test(near(m.I.boost.rotation.z,-deg(142)), '200 km/h');
    test(near(read(21), deg(90)) && near(read(22), 0), 'Coolant and turbo pressure');
    test(near(read(23), 0) && near(read(24), 0), 'Oil pressure and temperature');
    m.sync({rpm:0,speed:0,screen:{oilP:0,oilT:17,Tc:20,boost:0}});
    test(near(m.I.tach.rotation.z,-deg(149)) && near(m.I.boost.rotation.z,deg(142)), 'At rest');
    test(near(read(23),deg(107)) && near(read(24),deg(107)) && near(read(22),deg(110)), 'Cold engine');
  }
  return rows;
}

function verifyPowertrain(){
  const test=(ok,msg)=>{if(!ok)throw Error(msg)};
  const result=[];
  for(const level of ['high','vlow']){
    const S=G.spec=carById('yawl_20t');
    Gfx.level=level;
    const m=factoryFor(S.id).buildRig(S.id);
    const B=m.bay,e=B.engF;
    test(B.ya209 && S.cyl===4 && S.fs===1 && S.gears.join('/')==='2.2/1.53/1.22/1' && S.final===4.567,'Turbo four and close-ratio gearbox');
    const axle=m.wheels.map(w=>w.piv.position.clone());
    const eq=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<.0001;
    test(e.inclination===45&&e.gb.top<e.clutch[1]&&e.gb.z0>e.clutch[2]&&e.clutch[2]>e.turbo[2],'Primary drive and gearbox below engine');
    test(Math.abs(B.drive.f.z-axle[0].z)<.0001&&!B.drive.r&&!B.prop,'Front transaxle');
    test(S.suspT.join('/')==='wishbone/beam','Suspension types');
    const ex=B.exhaust;
    test(e.ex.length===4&&e.ex.every(p=>p[0]<0)&&e.turbo[0]<0,'Turbo side and ports');
    test(ex.ends.length===1&&ex.tips.length===1&&ex.boxes.length===2&&ex.branches.length===1,'Single exhaust');
    const [[i,j,k]]=ex.branches;
    test(eq(ex.runs[k-1][1],ex.ends[0])&&eq(ex.ends[0],m.exhaust.stubs[0]),'Tailpipe socket');
    test(eq(ex.ends[0],m.exhaust.tips[0].map((x,i)=>i===2?x+.154:x)),'Tip extension');
    const inside=pt=>pt.every((v,a)=>v>=Math.min(...ex.boxes[1].slice(a*2,a*2+2))&&v<=Math.max(...ex.boxes[1].slice(a*2,a*2+2)));
    test(inside(ex.runs[j-1][1])&&inside(ex.runs[j][0]),'Rear silencer connections');
    for(let h=i;h<k;h++){
      const [a,b]=ex.runs[h];
      test(!eq(a,b)&&(h===i||h===j||eq(a,ex.runs[h-1][1])),'Pipe continuity');
      for(const [ai,allowance] of [[0,.055],[2,.04]]){
        const z=axle[ai].z;
        if(a[2]>=z&&b[2]<z){
          const y=a[1]+(z-a[2])*(b[1]-a[1])/(b[2]-a[2]);
          test(y-allowance-.0275>axle[ai].y+.065,'Pipe over axle at full bump');
        }
      }
    }
    detail110(m,true);
    const mesh=m.detail110,tags=new Set();
    let hoodGap=Infinity,ground=Infinity,blades=0,primaries=0,injectors=0;
    for(const g of [m.root.getObjectByName('BodyMesh').geometry,mesh.geometry]){
      for(const key of ['position','normal'])test(g.attributes[key].array.every(Number.isFinite),'Invalid '+key);
      const v=g.attributes.position.array;
      for(const p of g.userData.gb?.parts||g.userData.parts){
        if(!p.unit?.startsWith('ya209.')&&!['induction111','flow111','header111'].includes(p.unit))continue;
        tags.add(p.tag);
        if(p.tag==='radiator'&&p.kind==='box'&&Math.abs(v[p.start*9+2]-1.582)<.02)blades++;
        if(p.tag==='exhaust manifold'&&p.end-p.start===48)primaries++;
        if(p.tag==='injector'&&p.kind==='turned'&&p.end-p.start===56)injectors++;
        for(let j=p.start*9;j<p.end*9;j+=3){
          const x=Math.abs(v[j]*1000),y=v[j+1]*1000,u=964.5-v[j+2]*1000;
          if(u>=-829&&u<=307&&x<620)hoodGap=Math.min(hoodGap,xeLine165(u,yaBonnet207)-20*(x/620)**2-y);
          ground=Math.min(ground,y);
        }
      }
    }
    for(const tag of ['cam cover','distributor','air filter','turbine','compressor','four speed gearbox','primary case','clutch housing','final drive','sump guard','rear silencer','centre silencer'])test(tags.has(tag),tag);
    console.log('Detail counts',blades,primaries,injectors,hoodGap,ground);
    test(blades===6&&primaries===4&&injectors===4,'Fan, exhaust primaries and injectors');
    test(hoodGap>10&&ground>100,'Clearances '+hoodGap+'/'+ground);
    const counts=m.mech.P.filter(p=>p.ya209);
    for(const [part,n] of [['upper wishbone',4],['lower wishbone',4],['trailing arm',2],['upper torque link',2],['lower seat',4],['damper eye',4],['Panhard rod',1],['rear beam',1]])test(counts.filter(p=>p.ya209===part).length===n,part);
    test(m.motion169.P.filter(p=>p.id==='four stud flange').length===36,'Wheel stud pattern');
    test(m.mech.P.filter(p=>p.t==='ring'&&Math.abs(p.ro-.135)<.0001).length===2,'Front discs');
    test(!m.mech.P.some(p=>p.spin==='prop'),'Unexpected propeller shaft');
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
