({id,num,level,night,extra})=>{
 const S=G.spec,T=THREE,old=Math.random,before=Debris.add,prev=G.car,results=[],issues=[],expect=(a,b)=>{if(!a)issues.push(b)};
 try{
   Math.random=()=>.02;
   for(const tag of (extra[0]||'hatchWing').split(','))for(const mode of ['closed','raised','quiet','owner']){
    const D=newDamage('real');
    const car=G.car={dmg:D,u:17,v:0,psi:0,hint:0,lastThr:0,vyb:0};
    const r=buildCarMesh(S,false,night),chunks=[];
    try{
     Debris.add=(mesh,p,q)=>{chunks.push([mesh,p.clone(),q.clone()])};
     r.root.position.set(14,-3,8);r.root.rotation.set(.073,-.23,.77);
     CarLights.glowFor(r);CarDmg.prep(r,S);const H=r.dv;
     const f=H.fits.find(x=>x.tag===tag||x.unit===tag);
     if(!f){issues.push([tag,'not found']);continue}
     const keep=(mi,t)=>f.items.some(i=>i.mi===mi&&i.start<=t&&i.end>t);
     const Q=H.panels.find(q=>q.tri.some(x=>x.list.some(t=>keep(x.mi,t))));
     if(!Q){issues.push([tag,'fixed to body']);continue}
     const name=tag+' '+mode,raised=mode!=='closed',pin=new T.Vector3().fromArray(Q.P.hinge.p);
     const lift=()=>{
       Q.st='loose';Q.latch=1;CarDmg.panelLift(r,Q);Q.th=Math.min(Q.P.max||1.16,1.16);CarDmg.panelPose(Q);D.ver++;CarDmg.deform(r,D,true);
     };
     if(raised)lift();
     r.root.updateMatrixWorld(true);
     const count=()=>Q.g?.children.reduce((a,m)=>a+(m.userData.tl?.list.length||0),0)||0;
     const total=count(),pts=[],at=[],ncar=Q.lamps.filter(l=>!(f.lamps||[]).includes(l)).length;
     let which=-1,best=0;
     for(const {mi,start,end} of f.items){
       const mm=H.M[mi];
       for(let t=start;t<end;t++){
        const m=Q.g?.children.find(x=>x.userData.tl?.mi===mi&&x.userData.tl.list.includes(t)),k=m?.userData.tl.list.indexOf(t);
        if(raised&&!m)issues.push(name+' missing lifted face');
        const a=m?m.geometry.attributes.position.array:mm.g.attributes.position.array;
        for(let j=0;j<3;j++){
         const v=new T.Vector3().fromArray(a,(m?k:t)*9+j*3);
         if(m)v.applyMatrix4(Q.g.matrix);
         at.push(v.clone());pts.push(v.applyMatrix4(r.body.matrixWorld));
        }
        const c=at[at.length-1].clone().add(at[at.length-2]).add(at[at.length-3]).divideScalar(3);
        const d=c.distanceToSquared(pin);if(d>best){best=d;which=c}
       }
     }
     const hit=p=>{D.ev.push({x:p.x,y:p.y,z:p.z,dv:7.5,nx:0,ny:0,nz:1,radius154:.047});CarDmg.update(r,car,S,.016)};
     if(mode==='quiet')CarDmg.detach(r,f,null,true);
     else if(mode!=='owner'){
       if(raised){
        const air=which.clone().sub(Q.g.position).applyQuaternion(Q.g.quaternion.clone().invert()).add(pin);
        if(air.distanceTo(which)>.26){hit(air);expect(!f.gone,name+' stale hit')}
       }
       hit(which);
     }
     let error=0;
     if(mode!=='owner'){
       expect(f.gone,name+' not released');
       expect(!raised||total-count()===pts.length/3,name+' clone remains');
       if(mode!=='quiet'){
        expect(D.gone66?.[f.tag],name+' not saved');
        const chunk=chunks.find(([m])=>m.geometry.attributes.position.count===pts.length);
        expect(chunk,name+' debris missing');
        if(chunk){
         const [m,p,q]=chunk,A=m.geometry.attributes;
         for(let j=0;j<pts.length;j++){
          const v=new T.Vector3().fromBufferAttribute(A.position,j).applyQuaternion(q).add(p);
          error=Math.max(error,v.distanceTo(pts[j])*1000);
         }
         expect(error<.001,name+' debris misaligned');
         expect(!A.aFilm344||A.aFilm344.count===pts.length,name+' wrong film length')
        }
       }else expect(!chunks.length,name+' made quiet debris');
       if(!raised)lift();
       D.ver++;CarDmg.deform(r,D,true);
       const dupe=Q.g.children.filter(x=>x.userData.tl?.list.some(t=>keep(x.userData.tl.mi,t))).length;
       expect(!dupe,name+' duplicate');
       expect(Q.lamps.filter(l=>!l.broken&&!(f.lamps||[]).includes(l)).length===ncar,name+' killed lamp');
     }
     const kept=count(),nb=chunks.length;CarDmg.panelOff(r,car,Q);
     expect(f.gone&&!Q.g&&Q.lamps.every(l=>l.broken),name+' owner removal');
     expect(chunks.length===nb+1,name+' panel debris');
     const g=chunks[nb]?.[0].geometry,actual=g?.attributes.position.count/3;
     expect(actual<=kept,name+' panel has extra faces');
     results.push({tag,mode,precise:f.precise155,owner:Q.P.id,total,kept,actual,ncar,faces:pts.length/3,error,nb})
    }finally{
     for(const [m] of chunks)m.traverse(x=>x.geometry?.dispose());
     dropCarMesh(r)
    }
   }
   return {id,level,issues,results,log:JSON.stringify([results.length,issues.slice(0,6),issues.length])}
 }finally{Math.random=old;Debris.add=before;G.car=prev}
}
