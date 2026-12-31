({id,num,level,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),T=THREE;
 try{
   CarLights.glowFor(m);CarDmg.prep(m,S);
   const Q=m.dv.panels.find(q=>q.P.id==='tail');
   Q.st='loose';CarDmg.panelLift(m,Q);
   const mesh=Q.g.children.find(v=>v.userData.stay375);
   if(!mesh)return {id,issue:'missing',log:'missing'};
   const V=mesh.geometry.attributes.position,a=new T.Vector3();
   const G=[],save=b=>{const v=new Uint8Array(b.buffer);let s='';for(let j=0;j<v.length;j+=8192)s+=String.fromCharCode(...v.subarray(j,j+8192));return btoa(s)};
   for(const t of [...Array(153).keys()].map(i=>Q.P.max*i/152).concat(Q.P.stay)){
     Q.th=t;CarDmg.panelPose(Q);Q.g.updateMatrix();
     const b=new Float32Array(V.count*3);
     for(let j=0;j<V.count;j++)a.fromBufferAttribute(V,j).applyMatrix4(Q.g.matrix).toArray(b,3*j);
     G.push([t,save(b)])
   }
   const ix=Array.from(mesh.geometry.index.array),mat=mesh.material;
   return {id,level,G,ix,log:JSON.stringify([G.length,ix.length,mat.type,mat.vertexColors,m.cab.axles[0]])}
 }finally{dropCarMesh(m)}
}
