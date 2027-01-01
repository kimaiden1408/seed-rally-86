// Exercise the actual mesh, damage mounts and replay save/restore paths.
({id,num,level,night})=>{
 scene.fog ||= new THREE.Fog(0x7890a2,180,650);
 const S=G.spec,C=CarLights,issues=[],rows=[],caps=[],sweeps=[];
 const need=(ok,k)=>{if(!ok&&issues.length<20)issues.push(k)};
 const near=(a,b,k,e=1e-5)=>need(Math.abs(a-b)<e,k+' '+a+' v '+b);
 const make=()=>{
   G.car={u:4,v:0,psi:0,gear:3,rpm:1860,hint:0,lastThr:0,vyb:0,dmg:newDamage('real')};
   const m=buildCarMesh(S,false,night);
   C.glowFor(m);CarDmg.prep(m,S);return m;
 };
 const save=m=>JSON.parse(JSON.stringify(CarDmg.save(m)));
 const names=['lightbar','beaconL','beaconR','roof vent'];
 const fittings=m=>names.map(n=>m.dv.fits.find(f=>f.unit==='sp332.fixed.'+n));
 const ls=m=>m.lamps.filter(l=>l.roof385);
 const mask=m=>ls(m).reduce((a,l,i)=>a|(+!!l.broken<<i),0);
 const bits=n=>(n&1?3:0)|(n&2?4:0)|(n&4?8:0);
 const expect=(m,n,k,t=0)=>{
   need(mask(m)===n,k+' damage mask '+n+' got '+mask(m));
   need(m.lamps.every(l=>l.roof385||!l.broken),k+' unrelated light');
   const A=m._glow.geometry.attributes.aG,F=m._faces.geometry.attributes.position;
   const c={gear:2,lampTest379:true,signal380:3,beacons385:true,angle385:t};
   C.update(.1,m,c,false);
   let count=0;
   for(const [i,l] of ls(m).entries()){
     const broken=n&(1<<i);
     if(!broken)count++;
     need(l._gp.every(j=>A.getX(j)===(broken?7:15+i)),k+' halo '+i);
     const closed=l._fv.every(j=>Math.hypot(F.getX(j)-l.p[0],F.getY(j)-l.p[1],F.getZ(j)-l.p[2])<2e-5);
     need(closed===!!broken,k+' surface '+i);
   }
   const g=m.circuits379.groups;
   need(g[12].count===count,k+' count '+count);
   const u=C.lmat.uniforms.uI.value;
   near(Math.hypot(u[12],u[13]),count?1:0,k+' intensity');
   near(u[10],1.28,k+' left');near(u[11],1.28,k+' right');
   return count;
 };
 Object.assign(Atmos,{W:{vis:430,rain:0,snow:0},amb:.3,dark:.65,vis:430});
 Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
 const test=make();
 try{
  const fit=fittings(test);
  need(fit.every(f=>f&&f.precise155),'mounts '+test.dv.fits.map(q=>q.unit).join(','));
  need(ls(test).length===4,'lamp count');
  for(let i=0;i<4;i++){
   const f=fit[i];
   if(!f)continue;
   need(f.lamps.length===[2,1,1,0][i]&&f.lamps.every(l=>l.optic376===f.unit),'mount '+i);
   need(f.items.every(it=>it.bounds155?.every(Number.isFinite)),'bounds '+i);
  }
  const f=test._faces.geometry,a=f.attributes,A=new THREE.Vector3(),B=A.clone(),D=A.clone(),v=A.clone();
  for(let i=0;i<4;i++){
    const l=ls(test)[i],ix=f.index.array,code=15+i;
    let min=1,minArea=1,n=0;
    for(let j=0;j<ix.length;j+=3){
      const k=ix[j];
      if(a.aG.getX(k)!==code)continue;
      A.fromBufferAttribute(a.position,k);
      B.fromBufferAttribute(a.position,ix[j+1]);
      D.fromBufferAttribute(a.position,ix[j+2]);
      B.sub(A).cross(D.sub(A));minArea=Math.min(minArea,B.length()*.5);
      v.fromBufferAttribute(a.normal,k);
      min=Math.min(min,B.normalize().dot(v));n++;
    }
    caps.push([code,l.optic376,l._gp.length,l._fv.length,n,min,minArea]);
    need(n===(i<2?154:126)&&min>.8&&minArea>1e-7,'winding '+code+' '+min+' area '+minArea+' n='+n);
  }
  // Snap the clock in both directions and compare local, replay and
  // peer angle uniforms. All 12 existing circuits stay independent.
  const st=()=>Array.from(C.lmat.uniforms.uI.value);
  for(const on of [0,1])for(let j=0;j<48;j++){
   const t=(j%2?24-j/2:j/2)/48,turn=j&3;
   const c={gear:2,lampTest379:true,beacons385:on,angle385:t,signal380:turn};
   C.update(.016,test,c,false);
   const u=st();
   near(u[12],on*Math.sin(4*Math.PI*t),'sin');
   near(u[13],on*Math.cos(4*Math.PI*t),'cos');
   C.update(.016,test,{gear:2},false,0,turn,on,t);
   const r=st();
   C.remote(test,128+(turn<<8)+(on<<10),t);
   const remote=test._rl.l.uI.value;
   need(u.length===14&&u.every((x,k)=>Math.abs(x-r[k])<1e-6&&Math.abs(x-remote[k])<1e-6),'replay / peer '+j);
   sweeps.push([on,t,turn,u[10],u[11],u[12],u[13]]);
  }
  const base=save(test);
  for(let i=0;i<16;i++){
    const m=make();
    try{
      const mount=fittings(m);
      for(let k=0;k<4;k++)if(i&(1<<k))CarDmg.detach(m,mount[k],null,true);
      CarDmg.deform(m,G.car.dmg,true);
      const expected=bits(i),count=expect(m,expected,'detach '+i),saved=save(m);
      const copy=make();
      try{
        CarDmg.restore(copy,saved,G.car.dmg,true);
        const result=expect(copy,expected,'restore '+i);
        near(result,count,'restored count');
        rows.push(['mount',i,expected,mask(copy),result,saved.lamps.join('/')]);
      }finally{dropCarMesh(copy)}
    }finally{dropCarMesh(m)}
  }
  for(let i=0;i<16;i++){
    const m=make();
    try{
      const target=ls(m);
      for(let k=0;k<4;k++)if(i&(1<<k))CarDmg.breakLamp(m,target[k],true);
      const count=expect(m,i,'glass '+i,.16),saved=save(m);
      const copy=make();
      try{
        CarDmg.restore(copy,saved,G.car.dmg,true);
        const result=expect(copy,i,'saved glass '+i,.33);
        near(result,count,'restored glass count');
        rows.push(['glass',i,i,mask(copy),result,saved.lamps.join('/')]);
      }finally{dropCarMesh(copy)}
    }finally{dropCarMesh(m)}
  }
  // Rebuild after removing every unit in the same way as a stage repair.
  const repaired=make();
  try{
   CarDmg.restore(repaired,base,G.car.dmg,true);expect(repaired,0,'rebuild');
  }finally{dropCarMesh(repaired)}
  return {num,id,night,level,caps,rows,issues,sweeps,log:rows.length+' pairs '+sweeps.length+' phases '+JSON.stringify(issues.slice(0,2))};
 }finally{C.off();dropCarMesh(test)}
}
