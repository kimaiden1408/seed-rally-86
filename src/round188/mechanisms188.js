// Evaluate on Build 188 Solo with init() suppressed.
()=>{
 const S=carById('carrack_24'),rows=[],ok=(a,s)=>{if(!a)throw Error(s)};
 CarLights.init();G.spec=S;Damage.mode='real';
 const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
 for(const quality of ['high','vlow'])for(const night of [false,true]){
   Gfx.level=quality;
   const m=buildCarMesh(S,false,night);
   CarLights.glowFor(m);CarDmg.prep(m,S);
   const H=m.mech.P,parts=name=>H.filter(v=>v.ca188===name);
   for(const [name,n] of [['lower link',2],['upper link',2],['lower wishbone',4],['upper wishbone',4],['Panhard rod',1],['shock body',2],['platform',2],['coil seat',2]])ok(parts(name).length===n,name);
   ws36Panel(m,'engine',true,5);
   const lids=[m._p36.engine,m._p36.boot177];
   ok(lids.every(v=>v?.Q?.g?.children.length&&v.a===v.Q.P.stay),'lid did not reach stay');
   ok(m.detail110.visible&&m.motion169.mesh.visible,'missing detail');
   const arms=[...parts('lower link'),...parts('upper link'),...parts('lower wishbone'),...parts('upper wishbone'),...parts('Panhard rod')],travel=m.wheels.map(w=>w.piv.position.y);
   const b=arms.map(v=>v.b.v.slice()),a0=arms.map(v=>v.a.v.slice());
   const heights=[0,-60,50,100,'split'];
   for(const mm of heights)for(const steer of [-35,0,35]){
     const steps=m.wheels.map((_,i)=>mm==='split'?(i%2?100:-60):mm);
     m.wheels.forEach((w,i)=>{
       w.piv.rotation.y=(i<2?steer:0)*Math.PI/180;
       w.piv.position.y=travel[i]+steps[i]*.001;
     });
     MechParts.sync(m,m.mech,null);MechParts.sync(m,m.motion169,null);
     for(const mesh of [m.mech.mesh,m.motion169.mesh,m.detail110]){
       for(const name of ['position','normal','color']){
         const attr=mesh.geometry.attributes[name];ok(attr?.array.every(Number.isFinite),mesh.name+' '+name);
       }
     }
     arms.forEach((r,i)=>{
       ok(dist(b[i],r.b.v)<1e-6,'chassis end displaced');
       ok(Math.abs((r.a.v[1]-a0[i][1])*1000-steps[r.wheel??(r.a.v[0]>0?2:3)])<.01,[r.ca188,r.wheel,mm,steer,r.a.v[1],a0[i][1]].join(' '));
     });
     const lower=parts('coil seat'),upper=parts('coil cup');
     const gaps=lower.map((p,i)=>1000*dist(p.b.v,upper[i].b.v));
     ok(gaps.every(g=>g>145&&g<470),'coil length '+gaps);
     rows.push([quality,night?'night':'day',mm,steer,...lids.map(l=>l.a),arms.length,...gaps.map(g=>g.toFixed(2)),'pass']);
   }
   ws36Panel(m,'engine',false,5);ws36Panel(m,'engine',false,5);
   ok(lids.every(v=>v.a===0)&&!m.detail110.visible&&!m.motion169.mesh.visible,'service closure');
   dropCarMesh(m);
 }
 return rows
}
