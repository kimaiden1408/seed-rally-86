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
       const last=parts.at(-1),facet=F.attributes.aD.getW(a)<-.5?'sleeve':'face';
       if(last&&last[4]===facet&&last[2]===4&&last[5]===g&&last[6]===li)last[1]++;
       else parts.push([lampStart+k/3,lampStart+k/3+1,4,'light',facet,g,li,0,0,-1]);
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
   const circuit=(({r,id,num,level,night})=>{
 const bad=[],need=(x,n)=>{if(!x)bad.push(n)},H=r.dv;
 const pre=G.car,prior=G.mesh,mode=Damage.mode;
 const points=r._glow.geometry.attributes.aG,A=r._faces.geometry.attributes,P=A.position;
 const gp=points.array.slice(),fv=P.array.slice(),cc=r.circuits379,group=cc.groups[2],fog=group.fixtures.map(v=>v.l);
 const colour=H.M.find(m=>m.m.name==='BodyMesh')?.g.attributes.color;
 const paint=colour?.array.slice();
 const counts=[],wiring=[],hazard=[];
 function exercise(on,left){
  circuitPose379(cc);
  const a=[],F=[],st=lampSwitch379({mode:'dip'},r,{},true,true,false,on,false,false,false,false);
  lampOutput379(r,st,a,F,{uSide:{value:0}});
  need(group.count===left&&group.ratio===left/2,'count '+group.count+'/'+left);
  need(a[2]===((on&&left)?.95:0)&&a[2]===F[2],'output '+[a[2],F[2]]);
  for(const l of fog){
    for(const i of l._gp)need(points.getX(i)===(l.broken?LAMP_KIND.none:2),'point '+i);
    let moving=0;
    for(const i of l._fv){
      const v=Math.hypot(P.getX(i)-l.p[0],P.getY(i)-l.p[1],P.getZ(i)-l.p[2]);
      if(v>.000001)moving++;
    }
    need(l.broken?!moving:moving>2,'glow '+l.p[0]+' '+moving);
  }
  counts.push([+on,group.count,+a[2]]);
 }
 function repair(){
  points.array.set(gp);P.array.set(fv);
  points.needsUpdate=P.needsUpdate=true;
  if(paint){colour.array.set(paint);colour.needsUpdate=true}
  for(const l of r.lamps)l.broken=false;
  r._ok=null;
 }
 try{
  Damage.mode='real';G.mesh=r;
  const D=newDamage('real');
  G.car={dmg:D,u:5,v:0,psi:0,hint:0,lastThr:0,vyb:0};
  const tag=num===13?'':num===15&&night?'lightPod':'bumperF';
  need(fog.length===2&&fog[0].p[0]*fog[1].p[0]<0,'pair');
  for(const l of fog){
   const holders=H.fits.filter(f=>f.lamps?.includes(l));
   need(tag?holders.length===1&&holders[0].tag===tag:!holders.length,'carrier '+holders.map(f=>f.tag));
   need(!!l.shroud398===(!night||num===13||num===14),'sleeve '+l.kind);
   need(!!l.shield119===!night,'switch');
   let cap=0;
   for(const i of l._fv){
    need(A.aG.getX(i)===2,'group');
    need((A.aL.getZ(i)<0)===!night,'cover '+i);
    const metal=A.aD.getW(i)<-.5;
    need(metal===(l.skirt398!=null&&i>=l.skirt398),'metal '+i);
    if(metal)cap++;
   }
   wiring.push([Math.sign(l.p[0]),tag||'fixed',l.key155||'',l._fv.length,l._gp.length,cap,!!l.shield119]);
  }
  exercise(false,2);exercise(true,2);
  for(const l of fog){
   const other=fog.find(z=>z!==l);
   CarDmg.breakLamp(r,l,true);
   exercise(true,1);
   const live=group.left;
   need(live?.l===other&&group.right===live,'remaining');
   const save=JSON.parse(JSON.stringify(CarDmg.save(r)));
   const index=r.lamps.indexOf(l);
   need(save.lamps.length===1&&savedLamps371(r,save)[0]===index,'save '+index);
   repair();exercise(true,2);
   CarDmg.restore(r,save,null,true);
   exercise(true,1);
   need(group.left?.l===other&&!other.broken&&l.broken,'reload');
   repair();exercise(true,2);
  }
  for(const l of fog)CarDmg.breakLamp(r,l,true);
  exercise(true,0);repair();exercise(true,2);
  // With both bulbs working, remove the carrier. Fixed nose units
  // are challenged by a bumper loss, as are the bar-mounted pair.
  const detach=t=>{
   const f=H.fits.find(x=>x.tag===t);
   if(!f){bad.push('no '+t);return}
   const neighbors=r.lamps.filter(l=>!f.lamps?.includes(l)&&!l.broken);
   CarDmg.detach(r,f,null,true);
   CarDmg.deform(r,D,true);
   need(f.gone&&neighbors.every(l=>!l.broken),'neighbor '+t);
   exercise(true,t===tag?0:2);
   hazard.push([t,!!f.gone,group.count]);
  };
  detach('bumperF');
  if(tag==='lightPod')detach(tag);
  return {counts,wiring,hazard,bad:bad.slice(0,8),total:bad.length};
 }finally{G.car=pre;G.mesh=prior;Damage.mode=mode}
}
)({r,id,num,level,night});
   if(circuit.total)console.warn('lamp',id,level,night,circuit.bad);
   return {num,id,level,night,log:log+' lost '+circuit.total,files,circuit,optic:r.lamps.map(l=>[l.ax,l.ay,l.poly,l.shield119||false,l.shroud398,l.skirt398]),counter,panels,fits,parts,lamps,lampStart,wb:S.wb,shell,dimensions,issues,budget,triangles,drawCalls,roadHeadings,detailRender,minTriangles,minCalls,sourceTriangles,indexedVertices};
 }finally{dropCarMesh(r)}
}
