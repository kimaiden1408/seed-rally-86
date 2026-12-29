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
    test(B.po213 && S.cyl===4 && S.fs===1 && S.gears.join('/')===[35/24*40/16,35/24*39/23,1.719,35/24*28/31,1].join('/') && S.final===43/11,'V4 and five forward ratios');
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
    for(const mm of [-60,-45,-15,0,30,65,100,'split']) for(const steer of [-33,-25,0,25,33]) {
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
    test(seen.size===40,'Stale wheel positions');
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
