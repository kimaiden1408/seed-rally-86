({id,num,night,level,extra})=>{
 const f=factoryFor(id),S=G.spec,r=buildCarMesh(S,false,night),q=r.buffers150;
 try{
 if(!q)return {id,num,log:'NOT POOLED'};
 buffers150(q,true);const geo=q.src,xyz=[],parts=[],v=new THREE.Vector3();
 let key='',h=2166136261,count=0;
 r.root.updateMatrixWorld(true);
 const bones=[];
 for(const [i,g] of geo.entries()){
   const p=g.attributes.position.array;key+=p.length/9+'_';
   for(let j=0;j<p.length;j+=37)h=Math.imul(h^Math.round(p[j]*1000),16777619);
   if(!g.attributes?.position)continue;
   const m=q.meshes[i];
   m.skeleton?.update();
   let prev=count;
   if(m.skeleton)bones[i]=m.skeleton.bones.map(o=>[o.name,o.position.toArray(),o.parent?.name]);
   const snap=null;
   if(snap)for(let j=0;j<p.length/3;j++)snap.copyAt(j,q.far[i].attributes.position,q.full[i].index.array[j]);
   const saved=g.attributes.position;
   if(snap)g.setAttribute('position',snap);
   for(let j=0;j<p.length/3;j++){v.fromBufferAttribute(g.attributes.position,j);if(m.isSkinnedMesh)m.boneTransform(j,v);v.applyMatrix4(m.matrixWorld);xyz.push(v.x,v.y,v.z)}
   g.setAttribute('position',saved);
   count+=p.length/9;
   for(const a of g.userData.gb.parts)parts.push([prev+a.start,prev+a.end,a.tag||a.kind,a.kind,a.group,i,g.attributes.skinIndex?.array[a.start*12]]);
 }
 key+=h>>>0;
 const encode=t=>{const b=new Uint8Array(t.buffer);let s='';for(let i=0;i<b.length;i+=20000)s+=String.fromCharCode(...b.subarray(i,i+20000));return btoa(s)};
 const vis=visibility150(geo);
 CarLights.glowFor(r);
 const m=f.debugInspectCar(id,{car:r,quiet:true});
 const shape=carShape(S);
 const wheels=r.wheels.map(w=>w.piv.getWorldPosition(new THREE.Vector3()).toArray());
 return {id,num,level,night,key,files:{'.bin':encode(new Float32Array(xyz)),...(vis?{'.prev':encode(vis)}:{})},parts,bones,shape,wheels,issues:m.issues,shell:m.shell,budget:m.budget,range:[m.minTriangles,m.triangles],render:m.render.meshes,lod: grid291[id],log:[key,vis?'known':'missing',m.render.meshes.map(t=>t.name+'='+t.triangles)].join(' ')};
 }finally{dropCarMesh(r)}
}
