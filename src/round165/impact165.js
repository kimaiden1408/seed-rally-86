// Run in the Solo page without init(), with CarLights.init() called.
([night,scenario])=>{
 const S=carById('xebec_24v'), old=Math.random;Math.random=()=>.41;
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
  if(Q(scenario)){
    const q=Q(scenario);q.st='loose';CarDmg.panelLift(m,q);q.th=.78;CarDmg.panelPose(q);CarDmg.deform(m,D,true);
    assert(q.g.children.length>0,'empty panel');assert(!broken().length,'broken lamp');
    const count=scenario==='hood'?(night?8:4):scenario==='boot'?4:0;
    const tag={hood:'bumperF',boot:'deckSpoiler',doorFL:'mirrorL',doorFR:'mirrorR'}[scenario];
    assert(fit(tag)?.onPanel===q.k,tag+' lost');
    assert(count===moved().length&&lamps.every((l,j)=>(dist(l.p,p0[j])>.002)===(l.panel155===q.P.n)),'lamp ownership '+moved());
    q.th=0;CarDmg.panelPose(q);
    assert(!moved().length,'panel failed to return');
  }else if(scenario==='motors'){
    for(const t of [.5,night?0:1]){
      retract115(m,t);assert(moved().join(',')==='head,head','fixed lights moved');
    }
    retract115(m,night?1:0);assert(!moved().length,'pod failed to return');
  }else{
    const hit=(p,n,v,E)=>{dmgHit(c,'wall',...p,...n,v,-1,false,E);applyHits(c,S);CarDmg.update(m,c,S,.12)};
    if(scenario==='tail'||scenario==='head'){
      const l=lamps.find(l=>l.kind===scenario&&l.p[0]>0);hit(l.p,[0,0,scenario==='head'?-1:1],6,10000);
      assert(l.broken&&!lamps.some(k=>k.p[0]<0&&k.broken&&k.kind!=='aux')&&(!lamps.some(k=>k.kind==='aux'&&k.broken)||fit('lightPod')?.gone&&lamps.filter(k=>k.kind==='aux'&&k.broken).length===4),'isolated light '+broken());
    }else{
      const f=fit(scenario);assert(!!f,'unknown '+scenario);
      hit(f.c,scenario.includes('mirror')?[scenario==='mirrorL'?-1:1,0,0]:[0,0,scenario==='bumperF'?-1:1],scenario.includes('mirror')?6.6:11,scenario.includes('mirror')?3400:34000);
      assert(!H.fits.some(k=>k.gone&&k.tag!==scenario&&k.tag!=='lightPod'),'secondary fitting');assert(f.gone,'still mounted '+scenario);
      assert(!H.fits.some(k=>k.tag!==scenario&&k.gone&&k.tag.slice(0,-1)===scenario.slice(0,-1)),'opposite side detached');
    }
  }
  assert(H.M.every(mm=>mm.g.attributes.position.array.every(Number.isFinite)),'invalid positions');
  assert([m._faces,m._glow].every(o=>o.geometry.attributes.position.array.every(Number.isFinite)),'lamp buffer');
  return ['pass',broken().join(' '),H.fits.filter(f=>f.gone).map(f=>f.tag).join(' ')];
 }finally{Math.random=old}
}
