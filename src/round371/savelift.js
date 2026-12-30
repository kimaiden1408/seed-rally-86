({num,id,level,night})=>{
  const S=G.spec,bad=[],check=(ok,n)=>{if(!ok)bad.push(n)};
  const make=()=>{
    G.car={u:10,v:0,psi:0,hint:0,lastThr:0,vyb:0,dmg:newDamage("real")};
    const r=buildCarMesh(S,false,night);
    CarLights.glowFor(r);CarDmg.prep(r,S);
    return r;
  };
  const lift=r=>r.dv.panels.find(q=>q.P.id==='tail');
  const snapshot=r=>JSON.parse(JSON.stringify(CarDmg.save(r)));
  const vec=p=>new THREE.Vector3().fromArray(p);
  const fk=r=>damageKeys371(r.dv.fits);
  const lk=r=>damageKeys371(r.lamps,true);
  const old=num===38?6:4;
  const progress=[],arr=[0,.045,.273,.6,.928,1,.698,.231,0,.525];
  const r=make(),q=lift(r);
  const kinds=lk(r),fittings=fk(r);
  try{
    const motion=l=>l.hatch163||l.kind==="stop";
    const start=r.lamps.map(l=>vec(l.p));
    check(kinds.length===new Set(kinds).size,'lamp id');
    check(q.lamps.length===r.lamps.filter(motion).length&&q.lamps.length,'no moving light');
    const active=q.lamps.flatMap(l=>(l._fv||[]).map(i=>[i,new THREE.Vector3().fromBufferAttribute(r._faces.geometry.attributes.position,i)]));
    q.st='loose';q.latch=1;CarDmg.panelLift(r,q);
    const hinge=vec(q.P.hinge.p);
    const error=(ref,test)=>ref.clone().sub(hinge).applyQuaternion(q.g.quaternion).add(q.g.position).distanceTo(test);
    for(const t of arr){
      q.th=Math.min(1.09,q.P.max||1)*t;CarDmg.panelPose(q);
      let peak=0;
      for(const [i,l]of r.lamps.entries()){
        const d=motion(l)?error(start[i],vec(l.p)):start[i].distanceTo(vec(l.p));
        peak=Math.max(peak,d);
        check(!l.broken,'broke on open '+i);
      }
      for(const [i,p] of active)peak=Math.max(peak,error(p,new THREE.Vector3().fromBufferAttribute(r._faces.geometry.attributes.position,i)));
      progress.push(peak);
      check(peak<2e-6,'carrier transform '+peak);
    }
    const open=snapshot(r);
    const b=make();
    try{
      CarDmg.restore(b,open,null,true);
      check(lift(b).st==='loose'&&Math.abs(q.th-lift(b).th)<.0006,'opening replay');
      check(b.lamps.every((l,i)=>vec(r.lamps[i].p).distanceTo(vec(l.p))<.0008),'replayed lamp centres');
    }finally{dropCarMesh(b)}
    CarDmg.panelGone(r,q);
    check(r.lamps.every(l=>!!l.broken===!!motion(l)),'lost hatch');
    const gone=snapshot(r),c=make();
    try{
      CarDmg.restore(c,gone,null,true);
      check(lift(c).st==='gone','gone replay');
      check(c.lamps.every(l=>!!l.broken===!!motion(l)),'lamp replay '+snapshot(c).lightKeys371);
    }finally{dropCarMesh(c)}
    const legacy=make();
    try{
      const v=snapshot(legacy);
      delete v.fitKeys371;delete v.lightKeys371;
      v.fits=[num<35?3:4];v.lamps=[old];
      CarDmg.restore(legacy,v,null,true);
      check(legacy.dv.fits.every(f=>!!f.gone===(f.tag==='mirrorL')),'old mirror '+snapshot(legacy).fitKeys371);
      check(legacy.lamps.every(l=>!!l.broken===(l.kind==='stop')),'old stop '+snapshot(legacy).lightKeys371);
    }finally{dropCarMesh(legacy)}
    return {id,level,night,progress,bad,kinds,fittings,centres:q.lamps.length,vertices:active.length,log:JSON.stringify([q.lamps.length,active.length,Math.max(...progress),bad])};
  }finally{dropCarMesh(r)}
}
