({id,num,level,night,extra})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),f=factoryFor(id),B=[],parts=[],panels=[],fits=[],lamps=[],channels=[];
 try{
   CarLights.glowFor(r);
   if(r.pods)retract115(r,1,true);
   const report=f.debugInspectCar(id,{car:r,quiet:true});
   const pose=r.pods?.step;
   // The lower face can have a return wall in the light buffer.
   // Keep that in the occluders but exclude it from the aperture.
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
       const kind=F.attributes.aD.getW(a)<-.5?'return':'face';
       const last=parts.at(-1);
       if(last&&last[2]===4&&last[4]===kind&&last[5]===g&&last[6]===li)last[1]++;
       else parts.push([lampStart+k/3,lampStart+k/3+1,4,'light',kind,g,li,0,0,-1]);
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

   const wires=r.lamps.map(l=>[
     l.shield119||false,l.only||'',l.face||'',l.crown||0,l.led||false,
     l.optic376||'',l.skin380!=null,l.window406!=null,
     l._gp?.map(i=>{
       const {position:p,aG:g}=r._glow.geometry.attributes;
       return [g.getX(i),p.getX(i),p.getY(i),p.getZ(i)];
     })||[]]);
   const {shell,dimensions,issues,budget,triangles,drawCalls,roadHeadings,detailRender,minTriangles,minCalls,sourceTriangles,indexedVertices}=report;
   const log=[B.length/9,shell.boundaryEdges,panels.length,fits.length,lamps.length,issues.length,triangles,drawCalls].join(' ');
// Exercise the assembled damage model only after capturing the mesh data.
const limits=H.panels.map(v=>[v.k+1,v.P.max]);
const stress=(()=>{
  const rows=[],messages=[],backup=[G.mesh,G.car,Debris.group,Math.random];
  const body=H.M.find(m=>m.m.name==='BodyMesh'),gb=body.g.userData.gb;
  const mi=H.M.indexOf(body);
  const marks=gb.parts.filter(x=>/^(insignia|bonnet joint|grille surround|grille vane|bonnet nose|upper grille blade|upper intake|lower grille blade|grille plinth|bumper header|grille rim|grille mesh)$/.test(x.kind)&&x.group!=='bay'&&x.group!=='wheel');
  const moved=new Set(),lost=new Set(),links=new Map();
  for(const [i,f] of H.fits.entries())for(const v of f.items)if(v.mi===mi){
    for(let t=v.start;t<v.end;t++)links.set(t,i);
  }
  function record(action,name,rot=0){
    let flat=0,lift=0,wrong=0,fail=0;
    for(const {start,end} of marks){
      for(let i=start;i<end;i++){
        const removed=moved.has(gb.pn[i])||lost.has(links.get(i));
        if(removed)lift++;else flat++;
        if(!!body.gone[i]!==removed)wrong++;
      }
    }
    for(const mm of H.M)if(!mm.g.attributes.position.array.every(Number.isFinite))fail++;
    rows.push([action,name,flat,lift,wrong,fail,rot]);
  }
  try{
    Math.random=()=>.41;
    G.mesh=r;Debris.group=new THREE.Group();
    const D=newDamage('real');
    G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
    record('mounted','closed');
    if(level==='high'||level==='vlow'){
      for(const v of H.panels){
        if(!/^(hood|boot|tail)$/.test(v.P.id)&&!marks.some(x=>gb.pn[x.start]===v.k+1))continue;
        v.st='loose';CarDmg.panelLift(r,v);moved.add(v.k+1);
        v.th=v.P.max*.83;CarDmg.panelPose(v);CarDmg.deform(r,D,true);
        if(!v.g?.children.length)messages.push('no moving skin '+v.P.id);
        if(v.g&&!v.g.children.every(q=>q.geometry.attributes.position.array.every(Number.isFinite)))messages.push('invalid panel '+v.P.id);
        record('hinge',v.P.id,+v.th.toFixed(6));
        v.th=0;CarDmg.panelPose(v);
      }
    }else{
      for(const [i,f] of H.fits.entries()){
        if(f.tag!=='bumperF'&&f.unit!=='bumperF'&&!f.items.some(v=>v.mi===mi&&marks.some(q=>v.end>q.start&&q.end>v.start)))continue;
        CarDmg.detach(r,f,[1,0,0],true);lost.add(i);CarDmg.deform(r,D,true);
        if(!f.gone)messages.push('release '+f.tag);
        record('release',f.tag||f.unit);
      }
    }
  }catch(e){messages.push(e.stack?.slice(0,350)||String(e))}
  finally{[G.mesh,G.car,Debris.group,Math.random]=backup}
  return {rows,messages};
})();

   return {limits,stress,num,id,wires,pose,pivot:r.pods&&[r.pods.pin,r.pods.edge,r.pods.angle,r.pods.index165],level,night,log,files,counter,panels,fits,parts,lamps,lampStart,wb:S.wb,shell,dimensions,issues,budget,triangles,drawCalls,roadHeadings,detailRender,minTriangles,minCalls,sourceTriangles,indexedVertices};
 }finally{dropCarMesh(r)}
}
