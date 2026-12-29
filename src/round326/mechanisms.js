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
    for(const mm of [-60,-45,-15,0,30,65,100]) for(const steer of [-37,-25,0,25,37]) {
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
