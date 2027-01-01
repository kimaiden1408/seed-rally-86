({num,id,level,night})=>{
 const T=THREE,m=buildCarMesh(G.spec,false,night);
 try{
  m.root.updateMatrixWorld(true);ws35Crew(m,true);m.root.updateMatrixWorld(true);
  const get=a=>a.getWorldPosition(new T.Vector3()).multiplyScalar(1e3);
  const q=m.buffers150;if(q)buffers150(q,true);
  const eye=get(m.eye),g=new T.Vector3(0,panel387.centre*1000,1652-706.23),w=get(m.I.wheel);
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
  const A=panel387;
  const add=(key,x,y,d=706.23)=>{
     const [u,v]=base387(x,y,d);
     samples.push([key,new T.Vector3(u*1000,v*1000,1652-d)]);
  };
  for(const x of A.lamps)for(let i=-1;i<12;i++){
    const a=i*Math.PI/6,r=i<0?0:3.67;add('led',x+r*Math.cos(a),64.5+r*Math.sin(a),704.02);
  }
  for(const [x,y] of A.scale)for(let j of [-2.8,0,2.8])for(let k of [-2,0,2])add('scale',x+j,y+k);
  for(let i=0;i<40;i++){
    const j=i>>2,t=(i%4+.5)*.25,[x,y]=A.scale[j],[u,v]=A.scale[j+1];
    for(let dy of [6,8,9.65])add('strip',x+t*(u-x),y+t*(v-y)-dy);
  }
  for(let i=-7;i<=7;i++)for(let j=-4;j<=4;j++){
    add('gear',j*1.36,-3.7+i*1.18);
    add('speed',-35+i*1.93,-10+j*1.73);
    add('water',35+i*1.93,-10+j*1.73);
  }
  for(const [x,y,z] of [[0,0,0],[0,-95.5,50],[0,-18,-18],[0,-32,-29],[0,-42,0],[0,-23,0],[0,-20,-32],[0,-68,-23],[0,-88,-26],[0,0,-45],[0,10,-20],[0,24,10],[-24,0,0],[24,0,0]]){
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
    let min=p.z-.19,key='',tube;
    for(const [j,a,tri]of triangles){
     if(!ray.intersectTriangle(...tri,false,v)||v.z>=min||(z===50&&v.z<932))continue;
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
