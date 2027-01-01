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
  const old=0;
  const slots=old?[[412,42,62,23,4],[354,42,43,23,3],[308,42,34,23,2]]:
    [[358,58,61,20,4],[303,58,43,20,3],[262,58,30,20,2]];
  const gx=old?369:318,gy=old?42:58;
  const point=(x,y,d)=>g.clone().add(new T.Vector3(x-gx,gy-y,d));
  for(const [i,[x,y,w,h,n]] of slots.entries()){
    for(let j=0;j<n;j++)for(const a of [-.4,0,.4])for(const b of [-.42,0,.42]){
      samples.push(['field'+(i+1),point(x+w*(.5-(j+.5+a)/n),y+h*b,0)]);
    }
  }
  const pilots=old?[[1,505,-2,5.6],[2,438,-2,5.6],[3,369,-2,5.6],[4,300,-2,5.6]]:
    [[1,425,17,9.3],[2,444,38,9.3],[3,211,17,9.3],[4,192,38,9.3]];
  for(const [id,x,y,r] of pilots){
    for(const dx of [-.53,0,.53])for(const dy of [-.53,0,.53])samples.push(['lamp'+id,point(x+r*dx,y+r*dy,old?4.4:.4)]);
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
