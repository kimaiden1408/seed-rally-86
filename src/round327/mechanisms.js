function verifyPowertrain() {
  function test(ok, why) { if (!ok) throw Error(why); }
  const result = [];
  for (const level of ['high', 'vlow']) {
    const S = G.spec = carById('galliot_v8');
    Gfx.level = level;
    const m = factoryFor(S.id).buildRig(S.id);
    const B = m.bay, e = B.engF;
    test(B.gl205 && S.cyl===8 && S.gears.join('/')==='3.68/2.41/1.44/1' && S.final===45/13, 'Powertrain configuration');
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
    for(const k of ['V8 cylinder bank','cam cover','air cleaner','fuel distributor','front sump','four speed automatic','final drive','centre support','rear silencer','sump guard','rear carrier'])test(tags.has(k),k);
    test(blades===8 && primaries===8 && injectors===8,'Fan, header and injector counts '+[blades,primaries,injectors]);
    test(hoodGap>10 && ground>100,'Fitting envelope '+hoodGap+'/'+ground);
    const counts=m.mech.P.filter(p=>p.gl205);
    for(const [part,n] of [['upper arm',4],['lower arm',4],['semi-trailing arm',4],['spring pan',4],['damper foot',4]])test(counts.filter(p=>p.gl205===part).length===n,part);
    test(m.mech.P.filter(p=>p.spin==='prop').length===4,'Two live propeller shaft sections');
    test(m.motion169.P.filter(p=>p.id==='five stud flange').length===72,'Five studs per corner');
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
