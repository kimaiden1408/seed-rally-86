// Capture deformed vertices and test 33 points along each blade at 129
// positions. Coordinates come from the bones and glass of the live car.
({id,num,level,night,extra})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),q=r.buffers150,K=+(extra[0]||128);
 const v=new THREE.Vector3(),plans=r.wipePlans,rows=[],pts=[],ranges=[];
 const geo=(j,m)=>q?.src?.[j]||m.geometry;
 try{
   r.root.updateMatrixWorld(true);
   const glass=r.root.getObjectByName('GlassMesh'),face=geo(3,glass),P=[];
   const body=r.root.getObjectByName('BodyMesh'),skin=geo(0,body),old=body.geometry;
   const coords=(m,g,i)=>{
     v.fromBufferAttribute(g.attributes.position,i);
     if(m.isSkinnedMesh)m.boneTransform(i,v);
     return v.applyMatrix4(m.matrixWorld);
   };
   if(glass.skeleton)glass.skeleton.update();
   const backup=glass.geometry;glass.geometry=face;
   try{
     for(const part of face.userData.gb.parts)if(part.kind==='glass')
       for(let i=3*part.start;i<3*part.end;i++)P.push(...coords(glass,face,i).toArray());
   }finally{glass.geometry=backup}
   const bits=skin.userData.gb.parts.filter(p=>['wiper','rearWiper'].includes(p.tag)&&p.kind==='box');
   const idx=skin.attributes.skinIndex,depth=plans.map(w=>glass115(P,w));
   body.geometry=skin;
   try{
     for(let i=0;i<=K;i++){
       for(const w of plans)pose115(w,i/K);
       r.root.updateMatrixWorld(true);body.skeleton.update();
       for(const part of bits){
         if(!i){
           const bone=body.skeleton.bones[idx.getX(3*part.start)];
           const j=plans.findIndex(w=>w.nodes.includes(bone));
           if(j<0)throw Error(bone?.name||'joint');
           ranges.push([pts.length/9,pts.length/9+part.end-part.start,j,plans[j].nodes.indexOf(bone),part.tag]);
         }
         for(let j=3*part.start;j<3*part.end;j++)pts.push(...coords(body,skin,j).toArray());
       }
       for(const [j,w]of plans.entries()){
         const {baseY,baseZ,cs,sn,nodes,segments,len}=w;
         let lo=Infinity,hi=-Infinity,loss=0;
         for(let a=0;a<=32;a++){
           const t=a*segments/32,k=Math.min(segments-1,Math.floor(t));
           v.set((t-k)*len/segments,0,0).applyMatrix4(nodes[k+1].matrixWorld);
           const {x,y,z}=v,s=(y-baseY)*sn-(z-baseZ)*cs,d=depth[j](x,s);
           if(d==null){loss++;continue;}
           const gap=((y-baseY)*cs+(z-baseZ)*sn-d)*1000;
           lo=Math.min(lo,gap);hi=Math.max(hi,gap);
         }
         rows.push([j,w.rear?'rear':'front',i,i/K,w.sweep*i/K-w.park,1000*len,loss,lo,hi]);
       }
     }
   }finally{body.geometry=old}
   const src=new Uint8Array(new Float32Array(pts).buffer);let bin='';
   for(let i=0;i<src.length;i+=16000)bin+=String.fromCharCode(...src.subarray(i,i+16000));
   return {id,num,level,night,ranges,K,rows,files:{'.wipe':btoa(bin)},log:[P.length/9,plans.length,ranges.length,rows.reduce((s,a)=>s+a[6],0),Math.min(...rows.map(a=>a[7])),Math.max(...rows.map(a=>a[8]))]};
 }finally{dropCarMesh(r)}
}
