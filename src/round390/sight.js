({num,id,level,night})=>{
 const T=THREE,m=buildCarMesh(G.spec,false,night);
 try{
  m.root.updateMatrixWorld(true);ws35Crew(m,true);m.root.updateMatrixWorld(true);
  const get=a=>a.getWorldPosition(new T.Vector3()).multiplyScalar(1e3);
  const q=m.buffers150;if(q)buffers150(q,true);
  const eye=get(m.eye),g=get(m.I.tach),w=get(m.I.wheel);
  const rows=[],examples={},v=new T.Vector3();
  const f=q.meshes[2],geom=q.src[2],attr=geom.attributes;
  f.skeleton.update();
  const wv=[];
  for(let i=0;i<attr.position.count;i++){
   v.fromBufferAttribute(attr.position,i);
   if(f.isSkinnedMesh)f.boneTransform(i,v);
   wv.push(v.clone().applyMatrix4(f.matrixWorld).multiplyScalar(1e3));
  }
  const crew=m.root.getObjectByName(level==='vlow'?'CrewMeshLow':'CrewMesh'),cg=crew.geometry,ci=cg.attributes.skinIndex;
  const rim=[];
  crew.skeleton.update();
  const attached=i=>{
   for(let b=crew.skeleton.bones[ci.getX(i)];b;b=b.parent)if(b===m.I.wheel)return true;
   return false;
  };
  for(let j=0;j<(cg.index?.count||ci.count);j+=3){
    const ids=[0,1,2].map(k=>cg.index?cg.index.getX(j+k):j+k);
    if(!ids.some(attached))continue;
    const tri=ids.map(i=>{
     const u=new T.Vector3().fromBufferAttribute(cg.attributes.position,i);
     crew.boneTransform(i,u);
     return u.applyMatrix4(crew.matrixWorld).multiplyScalar(1000);
    });
    rim.push([j/3,'wheel',tri]);
  }
  const samples=[];
  const windows={};
  for(const [dial,x,y,r]of GB107.corbeau_maxi.gauges.slice(0,8)){
    const [v1,v2]=CO_SCALE249[dial],count=dial===14?24:dial===1?40:10;
    for(let rr of (r>28?[.605,.739,.816,.844]:[.60,.82]))for(let j=0;j<=count;j++){
      const a=coAngle249(dial,v1+(v2-v1)*j/count);
      samples.push(['g'+dial,g.clone().add(new T.Vector3(x-282-Math.sin(a)*r*rr,44-y+Math.cos(a)*r*rr,0))]);
    }
  }
  for(const [k,x,y,r,d]of [[0,454,24,7,48],[1,454,49,7,48],[2,213,41,7,48],[3,213,66,7,48],[4,145,76,15,57],[5,82,76,15,57]]){
    for(const [dx,dy]of [[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])samples.push(['win'+k,g.clone().add(new T.Vector3(x-282+r*dx,44-y+r*dy,35-d))]);
  }
  for(const [x,y,z] of [[0,0,0],[0,-38,-18],[0,-85,-25],[0,22,0],[-24,0,0],[24,0,0]]){
   const o=eye.clone().add(new T.Vector3(x,y,z)),buckets={};
   const triangles=rim.slice();
   for(const a of geom.userData.gb.parts){
    const tag=[a.tag,a.unit,a.kind].filter(Boolean).join('/');
    for(let j=a.start;j<a.end;j++){
     const tri=wv.slice(3*j,3*j+3);
     const zs=tri.map(v=>v.z);
     if(Math.max(...zs)<=o.z||Math.min(...zs)>g.z+26)continue;
     if(tri.every(v=>v.y<g.y-105)||tri.every(v=>v.x-g.x>324)||tri.every(v=>v.x-g.x< -324))continue;
     triangles.push([j,tag,tri]);
    }
   }
   for(const [k,p] of samples){
    const res=buckets[k]??={total:0,covered:0,hits:{},occluded:[]};
    res.total++;
    const ray=new T.Ray(o,p.clone().sub(o).normalize());
    let min=p.z-4.5,key='',tube;
    for(const [j,a,tri]of triangles){
     if(!ray.intersectTriangle(...tri,false,v)||v.z>=min)continue;
     key=a;min=v.z;tube=[j,tri.map(t=>t.toArray().map(Math.round))];
    }
    if(key){
     res.covered++;res.occluded.push(res.total-1);res.hits[key]=(res.hits[key]||0)+1;
     examples[key]??=tube;
    }
   }
   rows.push([x,y,z,buckets]);
  }
  return {windows,pivot:g.toArray(),num,id,level,night,eye:eye.toArray(),wheel:w.toArray(),samples:samples.length,wheelTriangles:rim.length,rows,examples,log:rows.slice(0,3).map(row=>Object.values(row[3]).map(g=>g.covered).join('/')).join(' ')};
 }finally{dropCarMesh(m)}
}
