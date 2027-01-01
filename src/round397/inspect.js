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
   return {num,id,level,night,log,files,counter,panels,fits,parts,lamps,lampStart,wb:S.wb,shell,dimensions,issues,budget,triangles,drawCalls,roadHeadings,detailRender,minTriangles,minCalls,sourceTriangles,indexedVertices};
 }finally{dropCarMesh(r)}
}
