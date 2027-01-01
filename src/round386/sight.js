({num,id,level,night})=>{
 const T=THREE,m=buildCarMesh(G.spec,false,night);
 try{
  m.root.updateMatrixWorld(true);ws35Crew(m,true);m.root.updateMatrixWorld(true);
  const get=a=>a.getWorldPosition(new T.Vector3()).multiplyScalar(1e3);
  const q=m.buffers150;if(q)buffers150(q,true);
  const eye=get(m.eye),g=get(m.I.boost),w=get(m.I.wheel);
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
  const current=!!m.utilityLamps386;
  const phi=current?.239:0;
  const add=(key,x,y,d=0)=>{
    samples.push([key,g.clone().add(new T.Vector3(-x,y*Math.cos(phi),d+y*Math.sin(phi)))]);
  };
  const reach=current?23:24,near=current?-36.5:-36;
  for(let dy=0;dy<=10;dy++)for(let dx=0;dx<=22;dx++)add('lcd',-reach+dx*reach/11,near+dy*1.83);
  for(const [name,x,y,r,angle,sweep,d]of (current?
    [['rpm',-107,-5,51.84,1.948,-2.084,0],['speed',0,0,57.6,2.025,-4.05,0],['fuel',107,-5,51.84,-2.113,1.48,0]]:
    [['rpm',-95,-3,52.8,1.975,-2.22,16],['speed',0,0,58.56,1.975,-3.95,0],['fuel',95,-3,52.8,-1.994,1.42,16]])){
    for(let j=0;j<=60;j++){
      const a=angle+sweep*j/60;
      add(name,x-Math.sin(a)*r,y+Math.cos(a)*r,d);
    }
  }
  for(const a of geom.userData.gb.parts)if(a.kind==='warning window'){
   const p=new T.Box3();
   for(let j=3*a.start;j<3*a.end;j++)p.expandByPoint(wv[j]);
   samples.push(['symbols',p.getCenter(new T.Vector3())]);
  }
  for(const [x,y,z] of [[0,0,0],[0,-18,-18],[0,-32,-29],[0,-42,0],[0,-23,0],[0,-20,-32],[0,-68,-23],[0,-88,-26],[0,0,-45],[0,10,-20],[0,24,10],[-24,0,0],[24,0,0]]){
   const o=eye.clone().add(new T.Vector3(x,y,z)),buckets={};
   const triangles=rim.slice();
   for(const a of geom.userData.gb.parts){
    const tag=[a.tag,a.unit,a.kind].filter(Boolean).join('/');
    for(let j=a.start;j<a.end;j++){
     const tri=wv.slice(3*j,3*j+3);
     const zs=tri.map(v=>v.z);
     if(Math.max(...zs)<=o.z||Math.min(...zs)>g.z+26)continue;
     if(tri.every(v=>v.y<g.y-74)||tri.every(v=>v.x-g.x>218)||tri.every(v=>v.x-g.x< -218))continue;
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
  return {pivot:g.toArray(),num,id,level,night,eye:eye.toArray(),wheel:w.toArray(),samples:samples.length,wheelTriangles:rim.length,rows,examples,log:rows.slice(0,3).map(row=>Object.values(row[3]).map(g=>g.covered).join('/')).join(' ')};
 }finally{dropCarMesh(m)}
}
