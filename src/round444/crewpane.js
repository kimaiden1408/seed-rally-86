// Load the selected car in the same paused renderer as the gallery.
// Include the skinned crew surfaces. These also carry the cage padding.
({id,num,level,night})=>{
  const r=buildCarMesh(G.spec,false,night),files=[],parts=[];
  try{
    r.root.updateMatrixWorld(true);
    for(const name of ['CrewMesh','CrewMeshLow']){
      const m=r.root.getObjectByName(name);
      if(!m)continue;
      if(m.skeleton)m.skeleton.update();
      const a=m.geometry.attributes.position,idx=m.geometry.index;
      const vs=new Float32Array(a.count*3),p=new THREE.Vector3();
      for(let j=0;j<a.count;j++){
        p.fromBufferAttribute(a,j);
        if(m.isSkinnedMesh)m.boneTransform(j,p);
        p.applyMatrix4(m.matrixWorld);
        p.toArray(vs,j*3);
      }
      const q=[];
      for(let i=0;i<(idx?idx.count:a.count);i+=3){
        const I=[0,1,2].map(k=>3*(idx?idx.getX(i+k):i+k));
        if(I.every(j=>vs[j+1]<.88))continue;
        for(const j of I)q.push(vs[j],vs[j+1],vs[j+2]);
      }
      const buf=new Uint8Array(new Float32Array(q).buffer);
      let s='';
      for(let k=0;k<buf.length;k+=8192)s+=String.fromCharCode(...buf.subarray(k,k+8192));
      parts.push([name,q.length/9,btoa(s)]);
    }
    return {id,num,level,night,parts,log:parts.map(k=>k.slice(0,2))};
  }finally{dropCarMesh(r)}
}
