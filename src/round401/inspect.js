({id,num,level,night,extra})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),f=factoryFor(id),B=[],parts=[],panels=[],fits=[],lamps=[],channels=[];
 try{
   CarLights.glowFor(r);
   const report=f.debugInspectCar(id,{car:r,quiet:true});
   r.root.updateMatrixWorld(true);
   const q=r.buffers150,X=[0,1,3],names=['BodyMesh','TrimMesh','InteriorMesh','GlassMesh'];
   const out=new THREE.Vector3(),rect=[],counter=[];
   const ranges={};
   for(const j of X){
     const mesh=r.root.getObjectByName(names[j]);
     if(!mesh)continue;
     const g=q?.src?.[j]||mesh.geometry;
     const {position:t,skinIndex:v}=g.attributes;
     const base=B.length/9;
     ranges[names[j]]=base;
     if(mesh.skeleton)mesh.skeleton.update();
     if(g.index)throw Error('unresolved '+mesh.name+' index');
     const old=mesh.geometry;
     mesh.geometry=g;
     try{
       for(let k=0;k<t.count;k++){
         out.fromBufferAttribute(t,k);
         if(mesh.isSkinnedMesh)mesh.boneTransform(k,out);
         out.applyMatrix4(mesh.matrixWorld);
         B.push(out.x,out.y,out.z);
       }
     }finally{mesh.geometry=old}
     counter.push([mesh.name,base,t.count/3,g.userData.gb?.pn?.length]);
     const gb=g.userData.gb||{},pn=gb.pn;
     for(let k=0;k<t.count/3;k++)channels.push(pn?.[k]||0);
     for(const a of gb.parts||[])if(a.end>a.start)
       parts.push([base+a.start,base+a.end,j,a.group||'',a.kind||'',a.tag||'',a.unit||'',+!!a.closed,+!!a.fixed,v?.getX(3*a.start)??-1]);
   }
   const lampStart=B.length/9;
   const F=r._faces?.geometry;
   if(F){
     const p=F.attributes.position,n=F.index?.count||p.count;
     for(let k=0;k<n;k+=3){
       const a=F.index?.getX(k)??k,g=F.attributes.aG.getX(a);
       for(let j=0;j<3;j++){
         const t=F.index?.getX(k+j)??k+j;
         B.push(p.getX(t),p.getY(t),p.getZ(t));
       }
       const li=r.lamps.findIndex(l=>l._fv?.includes(a));
       channels.push(r.lamps[li]?.panel155||0);
       const last=parts.at(-1);
       if(last&&last[2]===4&&last[5]===g&&last[6]===li)last[1]++;
       else parts.push([lampStart+k/3,lampStart+k/3+1,4,'light','face',g,li,0,0,-1]);
     }
   }
   CarDmg.prep(r,S);
   const H=r.dv;
   const items=[];
   for(const p of H.panels||[]){
     const {P}=p;
     panels.push([p.k,P.id,P.sd||0,P.hinge?.p,P.hinge?.a,p.lo,p.hi,(p.lamps||[]).map(l=>r.lamps.indexOf(l)),p.tri.map(t=>[H.M[t.mi].m.name,t.list.length])]);
   }
   for(const [i,w]of H.fits.entries()){
     const parts=[];
     for(const t of w.items){
       const j=H.M[t.mi].m.name,b=ranges[j];
       if(b!=null)parts.push([b+t.start,b+t.end]);
     }
     fits.push([w.tag||'',w.unit||'',w.key155||'',w.c,(w.lamps||[]).map(l=>r.lamps.indexOf(l)),parts]);
   }
   for(const [i,l] of r.lamps.entries())
     lamps.push([l.kind,l.p,l.n,l.w,l.h,l.r,l.fitting155||'',l.panel155||0,l.key155||'',l._fv?.length||0]);
   const files={};
   if(!extra.includes('summary')){
     const encode=data=>{
       const bytes=new Uint8Array(data.buffer);let s='';
       for(let i=0;i<bytes.length;i+=24000)s+=String.fromCharCode(...bytes.subarray(i,i+24000));
       return btoa(s);
     };
     files['.bin']=encode(new Float32Array(B));files['.ch']=encode(new Uint16Array(channels));
   }
   const {shell,dimensions,issues,budget,triangles,drawCalls,roadHeadings,detailRender,minTriangles,minCalls,sourceTriangles,indexedVertices}=report;
   const log=[B.length/9,shell.boundaryEdges,panels.length,fits.length,lamps.length,issues.length,triangles,drawCalls].join(' ');
   const limits=(H.panels||[]).map(q=>[q.k+1,q.P.max]);
   const meta=r.wipePlans.map(w=>({x:w.p0[0],p:w.p0,len:w.len,inner:w.inner,park:w.park,arc:w.sweep,segments:w.segments,rear:w.rear,crank:w.crank,cs:w.cs,sn:w.sn,pivot:w.pivot}));
   for(const w of r.wipePlans)pose115(w,0);
   const kin=(({id,level,night})=>{
 const car=r,T=THREE;
 try{
   const b=r.root.getObjectByName('BodyMesh'),g=r.buffers150?.src?.[0]||b.geometry,pos=g.attributes.position,ids=g.attributes.skinIndex;
   let n=0;
   const parts=g.userData.gb.parts.filter(p=>p.tag==='wiper'||p.tag==='rearWiper').map(({start,end,tag,kind})=>{
    const B=b.skeleton.bones[ids.getX(start*3)],w=r.wipePlans.findIndex(t=>t.nodes.includes(B));
    const first=n;n+=end-start;
    B.updateMatrix();return {start,end,B,w,tag,kind,first,n,inv:B.matrix.clone().invert()};
   });
   const v=new T.Vector3(),M=new T.Matrix4(),P=new Float32Array(129*n*9);
   let a=0;
   for(let i=0;i<=128;i++){
    for(const w of r.wipePlans)pose115(w,i/128);
    for(const {start,end,B,inv}of parts){
      B.updateMatrix();M.multiplyMatrices(B.matrix,inv);
      for(let j=start*3;j<end*3;j++){v.fromBufferAttribute(pos,j).applyMatrix4(M).toArray(P,a);a+=3}
    }
   }
   const u=new Uint8Array(P.buffer);let d='';for(let i=0;i<u.length;i+=8192)d+=String.fromCharCode(...u.subarray(i,i+8192));
   return {n,parts:parts.map(({first,n,B,w,tag,kind})=>[first,n,w,tag,kind,B.name]),files:{'.wipe':btoa(d)},log:n+' triangles'};
 }finally{}
}
)({id,level,night});
   if(!extra.includes('summary'))files['.wipe']=kin.files['.wipe'];
   const rain=(({id,num,level})=>{
 const S=G.spec,m=r,fx=ScreenFx,report=[];

 if(!fx.streak)fx.init();
 fx.attach(m);
 const Q=m.screen,project=(t)=>fx.toUV(...t);
 for(const [j,w]of (m.wipePlans||[]).entries()){
   const W=fx.W[j],stats={name:w.rear?'rear':j,x:w.p0[0],k:w.crank,all:0,miss:0,skip:0,at:0,phase:0,bad:0,high:0,bins:0};
   if(!W)continue;
   const both=fx.W;fx.W=[W];
   for(let v=0;v<=128;v++){
    const phase=v/128;
    pose115(w,phase);
    const theta=phase*w.sweep-w.park;
    for(let i=1;i<48;i++){
      const n=w.segments, u=i*n/48,b=Math.min(n-1,Math.floor(u)),t=u-b;
      const o=w.nodes[b+1],p=o.position.clone().lerp(b===n-1?new THREE.Vector3(w.len/n*o.scale.x,0,0).applyQuaternion(o.quaternion).add(o.position):w.nodes[b+2].position,t).toArray();
      const z=fx.polar(W,p);stats.all++;
      if(Math.abs(z[0]-i/48)>1e-5||Math.abs(z[1]-phase)>1e-5)stats.bad++;
      const uv=project(p),q=fx.bladeUV(W,phase,i/48);
      if(!uv||!q){stats.skip++;continue}
      const e=Math.hypot((uv[0]-q[0])*fx.gw,(uv[1]-q[1])*fx.gh)*1000;
      stats.at+=e;stats.high=Math.max(stats.high,e);
      if(fx.swept(...uv,phase-.004,phase+.004)!==0)stats.miss++;
      if(fx.swept(...q,phase-.004,phase+.004)!==0)stats.phase++;
    }
   }
   stats.at=+(stats.at/(stats.all-stats.skip)).toFixed(3);
   const A=W.ord;let worst=0;
   for(let j=0;j<A.length;j++){
     const k=A[j],p=fx.at(((k%fx.dW)+.5)/fx.dW,(Math.floor(k/fx.dW)+.5)/fx.dH,[0,0,0]);
     const z=fx.polar(W,p);
     if(Math.abs(z[1]-W.fo[j])>.00154)stats.bins++;
     worst=Math.max(worst,Math.abs(z[1]-W.fo[j]));
   }
   fx.W=both;report.push({...stats,sorted:A.length,worst});
 }
 return {Q,report,log:JSON.stringify(report)};
}
)({id,num,level});
   for(const w of r.wipePlans)pose115(w,0);
   return {num,id,level,night,log,files,rain:rain.report,lumps:kin.parts,meta,limits,counter,panels,fits,parts,lamps,lampStart,wb:S.wb,shell,dimensions,issues,budget,triangles,drawCalls,roadHeadings,detailRender,minTriangles,minCalls,sourceTriangles,indexedVertices};
 }finally{dropCarMesh(r)}
}
