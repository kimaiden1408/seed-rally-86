({id,level,night,extra})=>{
 const S=G.spec,items=[],errors=[],other=G.mesh,debris=Debris.add,sound=Snd.rip;
 const rigs=[];
 const check=(ok,k)=>{if(!ok)errors.push(k)};
 let away=[];
 Debris.add=(mesh,p,q)=>away.push({mesh,p:p.clone(),q:q.clone()});
 Snd.rip=()=>{};
 try{
 for(const kind of extra.length?extra:['gravel','tarmac','snow','winter']){
   const surface=kind==='winter'?'snow':kind,env={surface,air:5,wet:0,lay:{gravel:+(surface==='gravel'),snow:+(surface==='snow'),ice:0,slush:0}};
   const F=setupSpec(S,{...setupRec(S,env),c:kind==='winter'?'tWi':tyresFor(S,surface)[0]},env),K=carSetup(F),A=K.sp;
   const m=G.mesh=buildCarMesh(S,false,night,null,F);rigs.push(m);
   tyreMeshFit(m,F);CarDmg.prep(m,S);detail110(m,true);
   for(let j=2;j<4;j++){
    const w=m.wheels[j],p=w.piv,g=w.rear377,u=K.W[j],rad=-u.side*Math.PI/180,h=A.hcg-(K.dcg||0)-u.lst;
    const c={dmg:newDamage('real'),u:21,v:-2,psi:.163},dw=c.dmg.w[j];
    const hit=(dy,synthetic=false)=>{
      const y=(dw.arm<=0||dw.off?0:rad*(A.toeR+A.toeGainR*dy))+dw.toe;
      const z=rad*(A.camR+A.gainR*dy)-u.side*dw.cam;
      p.position.set(g.hubX,h+dy,g.hubZ);
      p.rotation.set(0,y,z);kpShift(w,y,synthetic?undefined:dw);
      const get=()=>[...p.position.toArray(),...p.quaternion.toArray()];
      const now=get();
      MechParts.sync(m,m.mech,null);if(m.motion169)MechParts.sync(m,m.motion169,null);
      check(get().every((a,i)=>Number.isFinite(a)&&a===now[i]),'second application drift');
      if(dw.cam||dw.toe||dw.off||dw.arm<=0)check(Math.abs(p.rotation.y-y)<1e-8&&Math.abs(p.rotation.z-z)<1e-8,'damage undone');
      else check(!g.bent,'intact corner bypassed');
      return now
    };
    const start=hit(0),span=g.span2;
    check(Math.hypot(start[0]-g.hubX,start[1]-g.height,start[2]-g.hubZ)<1e-8,'stock track');
    Object.assign(dw,{toe:u.side*.052,cam:.093});
    const bent=hit(-.076);const replay=hit(-.076,true);
    check(bent.every((v,i)=>Math.abs(v-replay[i])<1e-9),'replay angle');
    Object.assign(dw,{arm:0,off:1});hit(-.098);
    m.root.updateMatrixWorld(true);
    const point=p.localToWorld(new THREE.Vector3(w.wheelOffset353??w.w.position.x,0,0));
    const before=away.length;
    CarDmg.loseWheel(m,j,c);CarDmg.loseWheel(m,j,c);
    const error=point.distanceTo(away[before].p);
    check(error<1e-7&&away.length===before+1&&m.dv.lost[j]&&w.w.scale.x<.002,'wheel release');
    tyreMeshFit(m,F);hit(-.085);
    check(w.w.scale.x<.002,'lost wheel reappeared');
    const jobs=stageFixes(c,{spares:1,H:m.dv,used:new Set()}),job=jobs.find(r=>r.k==='w'+j);
    job.fix();hit(-.04);
    check(!dw.off&&dw.arm===.25&&!m.dv.lost[j]&&w.w.scale.toArray().every((v,i)=>v===w.sc0[i])&&g.bent,'field repair');
    const partial=p.rotation.y;
    Object.assign(dw,{toe:0,cam:0,arm:1});
    let worst=0;
    for(let i=0;i<19;i++){
      hit(i%2?-.119:.083);
      if(i%4===0)tyreMeshFit(m,F);
      const v=hit(0);worst=Math.max(worst,...v.map((x,t)=>Math.abs(x-start[t])));
    }
    check(worst<1e-9&&g.span2===span,'full repair');
    items.push([id,level,kind,j,error*1000,partial,dw.arm,worst,span]);
   }
 }
 return {items,errors,log:[items.length,errors.length,errors.slice(0,2)].join(' ')};
 }finally{
   Debris.add=debris;Snd.rip=sound;G.mesh=other;
   for(const rig of rigs)dropCarMesh(rig)
 }
}
