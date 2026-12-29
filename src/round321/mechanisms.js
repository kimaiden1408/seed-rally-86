// Evaluate on Build 321 Solo with init() suppressed.
()=>{
 const S=carById('pinnace_20'),rows=[],ok=(a,s)=>{if(!a)throw Error(s)};
 CarLights.init();G.spec=S;Damage.mode='real';
 const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
 for(const quality of ['high','vlow'])for(const night of [false,true]){
   Gfx.level=quality;
   const m=buildCarMesh(S,false,night);
   CarLights.glowFor(m);CarDmg.prep(m,S);
   const H=m.mech.P,parts=name=>H.filter(v=>v.pi181===name);
   for(const [name,n] of [['radius arm',4],['compression link',2],['Watts rod',2],['damper barrel',2],['damper insert',2]])ok(parts(name).length===n,name);
   ws36Panel(m,'engine',true,5);
   const lids=[m._p36.engine,m._p36.boot177];
   ok(lids.every(v=>v?.Q?.g?.children.length&&v.a===v.Q.P.stay),'lid did not reach stay');
   ok(m.detail110.visible&&m.motion169.mesh.visible,'missing detail');
   const rocker=parts('Watts rocker'),arms=parts('radius arm'),rest=m.wheels.map(w=>w.piv.position.clone()),travel=rest.map(p=>p.y);
   const b=arms.map(v=>v.b.v.slice()),a0=arms.map(v=>v.a.v.slice());
   const heights=[0,-60,50,100,'split'];
   for(const mm of heights)for(const steer of [-35,0,35]){
     const steps=m.wheels.map((_,i)=>mm==='split'?(i%2?100:-60):mm);
     m.wheels.forEach((w,i)=>{
       w.piv.position.copy(rest[i]); w.piv.rotation.set(0,(i<2?steer:0)*Math.PI/180,0);
       w.piv.position.y=travel[i]+steps[i]*.001;kpShift(w,(i<2?steer:0)*Math.PI/180);
     });
     MechParts.sync(m,m.mech,null);MechParts.sync(m,m.motion169,null);
     for(const mesh of [m.mech.mesh,m.motion169.mesh,m.detail110]){
       for(const name of ['position','normal','color']){
         const attr=mesh.geometry.attributes[name];ok(attr?.array.every(Number.isFinite),mesh.name+' '+name);
       }
     }
     arms.forEach((r,i)=>{
       ok(dist(b[i],r.b.v)<1e-6,'chassis end displaced');
       ok(Math.abs((r.a.v[1]-a0[i][1])*1000-steps[r.wheel])<.01,'radius arm did not follow axle');
     });
     const L=dist(rocker[0].b.v,rocker[1].b.v);
     ok(Math.abs(L-.148)<.000001,'rocker length');
     const swing=Math.abs(rocker[0].a.v[0]-rocker[0].b.v[0]);
     if(mm===100)ok(swing>.005,'rocker did not rotate');
     rows.push([quality,night?'night':'day',mm,steer,...lids.map(l=>l.a),arms.length,parts('Watts rod').length,(1000*L).toFixed(2),(1000*swing).toFixed(2),'pass']);
   }
   ws36Panel(m,'engine',false,5);ws36Panel(m,'engine',false,5);
   ok(lids.every(v=>v.a===0)&&!m.detail110.visible&&!m.motion169.mesh.visible,'service closure');
   dropCarMesh(m);
 }
 return rows
}
