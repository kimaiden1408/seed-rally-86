({id,level,night})=>{
 const r=buildCarMesh(G.spec,false,night),T=THREE;
 try{
   const b=r.root.getObjectByName('BodyMesh'),g=b.geometry,pos=g.attributes.position,ids=g.attributes.skinIndex;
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
   return {n,parts:parts.map(({first,n,B,w,tag,kind})=>[first,n,w,tag,kind,B.name]),files:{'.bin':btoa(d)},log:n+' triangles'};
 }finally{dropCarMesh(r)}
}
