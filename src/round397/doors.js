// Workshop door test. Preserve the running game and restore it on exit.
({num,id,level,night,extra})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),old=[G.mesh,G.car,Damage.mode],bad=[],report=[],files={};
 const require=(ok,why)=>{if(!ok)bad.push(why)};
 try{
   G.mesh=m;
   const hit=newDamage('real');
   G.car={dmg:hit,u:0,v:0,psi:0,lastThr:0,vyb:0};Damage.mode='real';
   CarLights.glowFor(m);CarDmg.prep(m,S);
   const H=m.dv,range=new Map(),tri=[],pn=[],parts=[],ds=[];
   let mi=0;
   for(const mm of H.M){
     const {g}=mm,mesh=mm.m.name,d=g.userData.gb;
     if(mesh==='BodyMesh'||mesh==='GlassMesh'){
       const glass=mesh==='GlassMesh',arr=g.attributes.position.array;
       const map=new Int32Array(arr.length/9).fill(-1);
       range.set(mi,map);
       for(const part of d.parts){
         if(!glass&&part.kind!=='shell')continue;
         const start=pn.length;
         for(let t=part.start;t<part.end;t++){
           map[t]=pn.length;
           pn.push(d.pn[t]);
           for(let j=9*t;j<9*t+9;j++)tri.push(arr[j]);
         }
         parts.push([start,pn.length,glass?3:0,'',part.kind,'','',1,1,0]);
       }
     }
     mi++;
   }
   const doors=H.panels.filter(q=>q.P.id.startsWith('door'));
   for(const q of doors){
     const {id,sd,max,hinge,zF,zR}=q.P,n=q.k+1;
     ds.push({id,sd,max,hinge,n,zF,zR});
     q.st='loose';q.latch=1;
     CarDmg.panelLift(m,q);
     const h=new THREE.Vector3(...hinge.p),axis=new THREE.Vector3(...hinge.a);
     let err=0,count=0,glass=0,structure=0,unassigned=0,maxAlt=0;
     const ids=[];
     for(const mesh of q.g.children){
       const tl=mesh.userData.tl;
       if(!tl||!range.has(tl.mi))continue;
       const map=range.get(tl.mi);
       for(let i=0;i<tl.list.length;i++){
         const t=tl.list[i],k=map[t];
         if(k<0)continue;
         if(pn[k]!==n)unassigned++;
         if(H.M[tl.mi].glass)glass++;else structure++;
         ids.push([mesh.geometry.attributes.position,i,k]);
       }
     }
     require(unassigned===0&&glass>0&&structure>0,'membership '+id);
     require(ids.length===pn.filter(p=>p===n).length,'lost faces '+id);
     const a=new THREE.Vector3(),b=a.clone();
     for(let step=0;step<=12;step++){
       q.th=max*step/12;CarDmg.panelPose(q);q.g.updateMatrix();
       const rot=new THREE.Quaternion().setFromAxisAngle(axis,q.th);
       for(const [attr,i,k]of ids)for(let j=0;j<3;j++){
         a.fromBufferAttribute(attr,i*3+j).applyMatrix4(q.g.matrix);
         b.fromArray(tri,k*9+j*3).sub(h).applyQuaternion(rot).add(h);
         const d=a.distanceTo(b);count++;
         err=Math.max(err,d);
         if(d>.000002)maxAlt++;
       }
     }
     require(Number.isFinite(err)&&count===39*(glass+structure)&&err<.000002,'motion '+id+' '+err);
     report.push({id,sd,n,structure,glass,count,err,maxAlt,unassigned});
     q.th=.42*max;CarDmg.panelPose(q);
   }
   hit.ver++;CarDmg.deform(m,hit,true);
   require(H.M.every(t=>t.g.attributes.position.array.every(Number.isFinite)),'finite');
   require(!m.lamps.some(t=>t.broken),'lamp');
   if(!extra.includes('brief')){
     const encode=A=>{
       const b=new Uint8Array(A.buffer);let s='';
       for(let i=0;i<b.length;i+=24000)s+=String.fromCharCode(...b.subarray(i,i+24000));
       return btoa(s);
     };
     files['.bin']=encode(new Float32Array(tri));files['.ch']=encode(new Uint16Array(pn));
   }
   return {num,id,level,night,parts,doors:ds,panels:ds.map(q=>[q.n-1,q.id,q.sd]),fits:[],report,bad,files,log:JSON.stringify([report.length,pn.length,bad.length,...bad.slice(0,2)])};
 }finally{
   dropCarMesh(m);[G.mesh,G.car,Damage.mode]=old;
 }
}
