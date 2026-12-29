// Run in the Solo page without init(), with CarLights.init() called.
([night,scenario])=>{
 const S=carById('galliot_v8'), old=Math.random;Math.random=()=>.41;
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
  if(scenario==='tail')scenario='boot';
  if(scenario==='mirrorR'){
    // The period hardtop has a single driver-side flag mirror.
    assert(!fit('mirrorR')&&fit('mirrorL')&&!fit('mirrorL').gone,'flag mirror layout');
    const q=Q('doorFR');
    q.st='loose';CarDmg.panelLift(m,q);q.th=1.06;CarDmg.panelPose(q);CarDmg.deform(m,D,true);
    assert(q.g.children.length>0&&!fit('mirrorL').gone&&fit('mirrorL').onPanel!==q.k,'opposite door moved flag mirror');
    q.th=0;CarDmg.panelPose(q);
  }else if(Q(scenario)){
    const q=Q(scenario);q.st='loose';CarDmg.panelLift(m,q);q.th=.78;CarDmg.panelPose(q);CarDmg.deform(m,D,true);
    assert(q.g.children.length>0,'empty panel');assert(!broken().length,'broken lamp');
    if(scenario==='hood'||scenario==='boot'){
      const mm=H.M.find(t=>t.m.name==='BodyMesh');
      const parts=mm.parts.filter(p=>(p.unit||'').startsWith('gl205.'));
      assert(parts.length>40,'missing fittings');
      const movedSet=new Set();
      for(const g of q.g.children){
        const {mi,list}=g.userData.tl;
        if(H.M[mi]===mm)for(const t of list)movedSet.add(t);
      }
      assert(m.detail110?.visible,'detail missing after panel lift');
      for(const p of parts)for(let k=p.start;k<p.end;k++)assert(!movedSet.has(k),'fixed fitting moved '+p.unit);
    }
    const tag=scenario==='doorFL'?'mirrorL':null;
    if(scenario==='doorFR')assert(!fit('mirrorR'),'extra passenger mirror');
    if(tag)assert(fit(tag)?.onPanel===q.k,tag+' lost');
    assert(!moved().length&&!lamps.some(l=>l.panel155!==0),'fixed light moved');
    assert(fit('bumperF').onPanel==null&&fit('bumperR').onPanel==null,'bumper moved');
    q.th=0;CarDmg.panelPose(q);
    assert(!moved().length,'panel failed to return');
  }else{
    const hit=(p,n,v,E)=>{dmgHit(c,'wall',...p,...n,v,-1,false,E);applyHits(c,S);CarDmg.update(m,c,S,.12)};
    if(scenario==='taillight'||scenario==='head'){
      if(scenario==='taillight')scenario='tail';
      const l=lamps.find(l=>l.kind===scenario&&l.p[0]>0);hit(l.p,[0,0,scenario==='head'?-1:1],6,10000);
      const pod=lamps.filter(x=>x.fitting155==='lightPod');
      assert(l.broken&&!lamps.some(k=>k!==l&&k.broken&&!pod.includes(k)),'isolated body lamp '+broken());
      if(pod.some(k=>k.broken))assert(fit('lightPod')?.gone&&pod.length===4&&pod.every(k=>k.broken),'pod must leave as a unit');
    }else{
      const f=fit(scenario==='rearHeavy'?'bumperR':scenario);assert(!!f,'unknown '+scenario);
      // Place the low rear strike on the exhaust side of this coupe.
      const contact=scenario==='rearHeavy'?[.457,.306,f.c[2]]:f.c;
      hit(contact,scenario.includes('mirror')?[scenario==='mirrorL'?-1:1,0,0]:[0,0,scenario==='bumperF'?-1:1],scenario.includes('mirror')?6.6:scenario==='bumperR'?8:11,scenario.includes('mirror')?3400:34000);
      if(scenario==='rearHeavy'){
        assert(fit('exhaust').gone&&H.fits.filter(f=>f.gone).length===2,'heavy impact at silencer');
      }else assert(!H.fits.some(k=>k.gone&&k.tag!==scenario&&k.tag!=='lightPod'),'secondary fitting');
      assert(f.gone,'still mounted '+scenario);
      assert(!H.fits.some(k=>k.tag!==f.tag&&k.gone&&k.tag.slice(0,-1)===scenario.slice(0,-1)),'opposite side detached');
    }
  }
  assert(H.M.every(mm=>mm.g.attributes.position.array.every(Number.isFinite)),'invalid positions');
  assert([m._faces,m._glow].every(o=>o.geometry.attributes.position.array.every(Number.isFinite)),'lamp buffer');
  return ['pass',broken().join(' '),H.fits.filter(f=>f.gone).map(f=>f.tag).join(' ')];
 }finally{Math.random=old}
}
