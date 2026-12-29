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
        test(aux.length === 5 + extra, 'Missing gauge '+[Gfx.level,options.look?.gauges,extra,aux.length,aux.map(g=>g.dial)]);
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
    test(B.ya209 && S.cyl===4 && S.fs===1 && S.gears.join('/')===[27/23*30/16,27/23*26/20,27/23*25/24,1].join('/') && S.final===31/6,'Turbo four and close-ratio gearbox');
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
    for(const mm of [-60,-45,-15,0,30,65,100]) for(const steer of [-33,-25,0,25,33]) {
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
    test(seen.size===35,'Stale wheel positions');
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
