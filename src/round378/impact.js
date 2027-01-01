// Run in the Solo page without init(), with CarLights.init() called.
([night,scenario])=>{
 const S=carById('limber_4x4'), old=Math.random;Math.random=()=>.41;
 const assert=(ok,why)=>{if(!ok)throw Error(why)};
 try{
  G.spec=S;Damage.mode='real';Gfx.level=night?'vlow':'high';
  G.shake=0;G.T=null;Debris.group=new THREE.Group();Particles.spawn=()=>{};
  const m=buildCarMesh(S,false,night);CarLights.glowFor(m);CarDmg.prep(m,S);
  const H=m.dv,D=newDamage('real'),c=G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
  const Q=id=>H.panels.find(q=>q.P.id===id), fit=id=>H.fits.find(f=>f.tag===id), lamps=m.lamps;
  const p0=lamps.map(l=>l.p.slice()),dist=(u,v)=>Math.hypot(...u.map((a,i)=>a-v[i]));
  const moved=()=>lamps.filter((l,j)=>dist(l.p,p0[j])>.002).map(l=>l.kind);
  const broken=()=>lamps.filter(l=>l.broken).map(l=>l.kind);
  const list=()=>H.fits.filter(f=>f.gone).map(f=>f.unit||f.tag);
  const check=()=>assert(H.M.every(mm=>mm.g.attributes.position.array.every(Number.isFinite)),'invalid positions');
  if(Q(scenario)){
    const q=Q(scenario);q.st='loose';CarDmg.panelLift(m,q);q.th=.78;CarDmg.panelPose(q);CarDmg.deform(m,D,true);
    assert(q.g.children.length>0,'empty panel');assert(!broken().length,'broken lamp');
    if(scenario==='doorFL')assert(fit('mirrorL').onPanel===q.k,'short mirror');
    if(scenario==='doorFR'){
      assert(H.fits.find(f=>f.unit==='sp331.fieldMirror').onPanel==null,'post mirror moved');
      assert(H.fits.find(f=>f.unit==='sp331.doorFR.mirror').onPanel===q.k,'short mirror stationary');
    }
    if(scenario==='service')assert(fit('ladder').onPanel==null&&fit('rearCase').onPanel==null,'fixed rear fittings');
    assert(moved().length===(scenario==='hood'?8:0),'light moved '+moved());
    q.th=0;CarDmg.panelPose(q);
    assert(!moved().length,'failed to return');
  }else if(scenario==='release'){
    assert(H.fits.length===35,'fittings '+H.fits.length);
    const side=H.fits.filter(f=>f.tag==='lockerSide');
    assert(side.length===4&&side.every(f=>f.lamps.length===1&&f.lamps.every(l=>l.p[0]*f.c[0]>0)),'side lamps');
    const expected=H.M.map(v=>new Set()),lights=new Set(),out=[];
    for(const f of H.fits){
      assert(f.items.length&&f.precise155&&f.items.every(v=>v.end>v.start&&v.bounds155?.every(Number.isFinite)),'empty fitting');
      for(const v of f.items){
        const q=expected[v.mi];
        for(let i=v.start;i<v.end;i++){
          assert(!q.has(i),'two owners for '+f.unit);
          q.add(i);
        }
      }
      for(const l of f.lamps)lights.add(l);
      let part;
      const spawn=Debris.add;
      try{
        Debris.add=mesh=>{part=mesh};
        CarDmg.detach(m,f,[1,0,0],false);
      }finally{Debris.add=spawn}
      const surf=part.geometry.attributes;
      assert(surf.position.array.every(Number.isFinite),'invalid detached position');
      const n=f.items.reduce((s,it)=>s+it.end-it.start,0);
      assert(surf.position.count===n*3,'face count '+f.unit);
      if(surf.color){
        const field=surf.aFilm344;
        assert(field?.normalized&&field.count===n*3,'lost paint '+f.unit);
        let cursor=0;
        for(const {mi,start,end} of f.items){
          const src=H.M[mi].g.attributes.aFilm344;
          for(let i=start*6;i<end*6;i++){
            assert((src?.array[i]||0)===field.array[cursor++],'paint changed '+f.unit);
          }
        }
      }
      part.geometry.dispose();
      CarDmg.deform(m,D,true);
      for(let i=0;i<H.M.length;i++)for(const j of expected[i])assert(H.M[i].gone[j]===1,'part not removed '+f.unit);
      assert(lamps.every(l=>!!l.broken===lights.has(l)),'light ownership '+f.unit+' '+broken());
      for(const g of H.fits)if(!g.gone)for(const t of g.items){
        for(let j=t.start;j<t.end;j++)assert(!H.M[t.mi].gone[j],'lost '+g.unit+' with '+f.unit)
      }
      check();
      out.push(['pass',f.unit,f.lamps.map(l=>l.kind).join(' '),1]);
    }
    return out
  }else{
    const hit=(p,n,v,E)=>{dmgHit(c,'wall',...p,...n,v,-1,false,E);applyHits(c,S);CarDmg.update(m,c,S,.12)};
    const gap={
      'below flare':[1.083,.755,-1.846],'between lockers':[1.068,1.009,-1.121],
      'between roof boxes':[.027,2.963,-.525],
      'under aerial':[.748,2.703,-1.891],
      'under mirror brace':[-1.34,1.427,1.625],
      'below far flare':[-1.084,.82,-1.795],'inside cooler':[.081,2.67,-1.716]
    }[scenario];
    const l=lamps.find(l=>l.kind===scenario&&l.p[0]>.58);
    if(scenario.startsWith('overlap ')){
      // At the centre of the flap, the 102 mm damage radius reaches the step bracket.
      const side=scenario.slice(-1),f=H.fits.find(g=>g.unit==='sp331.curtainF'+side);
      hit(f.c.slice(),[side==='L'?-1:1,0,0],11,48000);
      assert(list().length===2&&f.gone&&list().includes('sp331.step'+side),'paired contact '+list());
    }else if(gap){
      hit(gap,[gap[0]>0?-1:1,0,0],12,55000);
      assert(!list().length,'empty space '+list());
    }else if(l){
      hit(l.p.slice(),[0,0,scenario==='head'?-1:1],5.9,7000);
      assert(l.broken&&!lamps.some(k=>k.p[0]<0&&k.broken),'wrong assembly '+broken())
    }else{
      const f=fit(scenario)||H.fits.find(v=>v.unit==='sp331.'+scenario),p=f.c.slice(),n=['bumperF','bumperR'].includes(scenario)?[0,0,scenario==='bumperF'?-1:1]:[p[0]<0?1:-1,0,0];
      const [dv,en]=f.tag.includes('mirror')?[6.6,3400]:f.tag==='cargoRack'?[14,73000]:[11,48000];
      if(['cargoRack','bow','roofBox','crest','canister','lockerTop','capped vent','roof elbow'].includes(scenario))n.splice(0,3,0,-1,0);
      if(['bumperF','bumperR','ladder','rearCase'].includes(scenario))n.splice(0,3,0,0,scenario==='bumperF'?-1:1);
      if(scenario==='bumperF')p[1]=.731;
      const spot={curtainFL:[.811,.52,1.408],curtainFR:[-.811,.52,1.408],
        shieldR:[-1.09,1.103,-1.877],cooler:[.084,2.883,-1.716],
        caseR:[-.304,2.772,-.86],lockerTop:[.185,2.776,-.773],rearBin:[.251,2.741,-2.363],
        crest:[.643,2.839,.158],truckWing:[1.09,1.103,-1.877],ladder:[.988,1.586,-3.285],
        roofBox:[-.522,2.456,.653],bow:[-.73,2.969,-2.632],
        aerialL:[.623,2.614,-.7],aerialR:[-.863,2.614,-.7],
        stowage:[.752,2.521,-2.27],lockerSide:[1.089,.794,-.512],
        tailPanelL:[1.094,.987,-2.83],tailPanelR:[-1.094,.987,-2.83],
        lockerR:[-1.097,.91,-.509],handTools:[-1.139,1.27,-2.407],
        mirrorR:[-1.37,1.747,1.567],rearCase:[.386,1.351,-3.632]}[scenario==='hand tools'?'handTools':scenario];
      if(spot)p.splice(0,3,...spot);
      hit(p,n,dv,en);
      assert(f.gone,'mounted: '+scenario+' '+list());
      if(['truckStep','hand tools','doorFR.mirror','mirrorR','mirrorL','curtainFL','curtainFR','lockerR','lockerSide'].includes(scenario))
        assert(list().length===1,'extra loss at '+scenario+' '+list());
      assert(!H.fits.some(v=>v.gone&&v.c[0]*f.c[0]<-.15),'opposite side lost '+list());
    }
  }
  check();
  for(const o of [m._faces,m._glow])if(o)assert(o.geometry.attributes.position.array.every(Number.isFinite),'lamp buffer');
  return [['pass',list().join(' | '),broken().join(' '),list().length]];
 }finally{Math.random=old}
}
