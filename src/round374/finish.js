({id,num,level,night})=>{
 G.car={dmg:newDamage('real'),u:17,v:0,psi:0,hint:0,lastThr:0,vyb:0};
 const logs=[],V=/^(vent( fin| lip| tie)?|scoop|break|air guide|stone screen|grille backing|brake inlet|arch liner|cowl slots|wiper tray|diffuser fence|flap)$/;
 const check=(v,s)=>{if(!v)throw Error(id+' '+s)};
 let mask;
 const cache=(new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})),sc=new THREE.Scene();
 cache.setSize(480,270);sc.add(new THREE.HemisphereLight(0xffffff,0x665544,.8));
 const key=new THREE.DirectionalLight(0xffffff,.9);key.position.set(-1,4,1);sc.add(key);
 const cam=new THREE.PerspectiveCamera(41,480/270,.05,70);
 cam.position.set(3.2,2.5,4.1);cam.lookAt(0,.81,0);
 for(let c=0;c<2;c++){
  const r=buildCarMesh(G.spec,false,night),q=r.buffers150;
  try{
   sc.add(r.root);CarLights.glowFor(r);
   const p=q.src[0].attributes.aOcc,n=p.itemSize;
   const flat=id==='jacana_16t';
   if(flat){
     const M=r.mech,spin=M.P.filter(p=>p.t==='ring'&&p.f[0]==='s'),fixed=M.P.filter(p=>p.kit293==='bearing housing');
     check(spin.length===4&&fixed.length===4,'rotor and housing count');
     const sync=()=>{
       MechParts.sync(r,M,null);const src=M.mesh.geometry.attributes.position.array;
       return fixed.concat(spin).map(p=>Array.from(src.subarray(p.o*3,(p.o+p.nv)*3)));
     };
     const z=sync(),rot=r.wheels.map(w=>w.w.rotation.x);
     for(const w of r.wheels)w.w.rotation.x+=.35;
     sync().forEach((v,i)=>check((i<4)===v.every((x,j)=>x===z[i][j]),'frame '+i));
     r.wheels.forEach((w,i)=>w.w.rotation.x=rot[i]);sync();
   }
   check(n===(flat?2:1)&&p.normalized,'width');
   check(q.src[1].attributes.aOcc.itemSize===n,'trim width');
   check(!c||p.array===mask,'cache');mask=p.array;
   const W=new Uint8Array(p.count);
   for(const d of q.src[0].userData.gb.parts)if(flat&&V.test(d.kind))W.fill(255,d.start*3,d.end*3);
   if(flat)for(let j=0;j<p.count;j++)check(W[j]===mask[j*2+1],'tag');
   const draw=()=>{
     cache.render(sc,cam);
     check(cache.getContext().getError()===0,'WebGL');
     check(cache.info.programs.every(p=>p.diagnostics?.runnable!==false),'link');
     return [cache.info.render.triangles,cache.info.render.calls];
   };
   crewShow(q.rig,0);const d=draw();check(bind150(q,-1),'bind');
   const joined=!!q.joined,detail=draw();
   if(joined){
    const u=q.coach.attributes.aOcc;
    let start=0;
    for(const s of q.full.slice(0,2)){
     const a=s.attributes.aOcc;
     check(a.itemSize===u.itemSize,'stride');
     for(let i=0;i<a.array.length;i++)check(a.array[i]===u.array[i+start],'copy');
     start+=a.array.length;
    }
   }
   restore150(q);crewShow(q.rig,2);
   const far=[];
   for(const k of [0,2,4,6]){
    if(bind150(q,k)){far.push(draw());restore150(q);}
   }
   CarDmg.prep(r,G.spec);
   const H=r.dv.panels?.find(p=>p.P.id==='hood');
   if(H){
    H.st='loose';H.latch=1;CarDmg.panelLift(r,H);H.th=.72;CarDmg.panelPose(H);
    const hit=newDamage('real');hit.ver++;
    CarDmg.deform(r,hit,true);check(H.g.visible,'raised hood');
   }else check(!flat,'missing hood');
   check(q.src[0].attributes.aOcc.array===mask,'repair data');
   logs.push({n,matte:W.reduce((a,b)=>a+!!b,0),joined,d,detail,far,damage:draw()});
  }finally{restore150(q);sc.remove(r.root);dropCarMesh(r);}
 }
 cache.dispose();cache.forceContextLoss();
 return {logs,log:JSON.stringify(logs[0])};
}
