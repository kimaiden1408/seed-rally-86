// Run in the Solo page after CarLights.init(). Check the actual glow
// points, physical lens, tangent directions and illumination surfaces.
({id,night,level})=>{
 const T=THREE,S=G.spec=carById(id),m=buildCarMesh(S,false,night),rows=[];
 const assert=(v,name)=>{if(!v)throw Error(name)};
 try{
  CarLights.glowFor(m); CarDmg.prep(m,S);
  const q=m.dv.panels.find(Q=>Q.P.id==='hood');
  const pivot=new T.Vector3().fromArray(q.P.hinge.p);
  const axis=new T.Vector3().fromArray(q.P.hinge.a);
  const coord=([x,y,z])=>new T.Vector3(x,y,z);
  const targets=[];
  for(const [j,l]of m.lamps.entries()){
    const hood=q.lamps.includes(l),p=coord(l.p);
    if(hood)assert(l.p[2]>2.3,'rear lens on hood');
    const v=[];
    for(const [mesh,ids,keys]of [[m._glow,l._gp,['position','aN']],[m._faces,l._fv,['position','normal','aX','aY']]]){
     for(const i of ids||[])for(const k of keys){
      const a=mesh.geometry.attributes[k];
      const x=new T.Vector3().fromBufferAttribute(a,i);
      if(k==='normal') assert(Math.abs(x.length()-1)<.00002,'invalid optical normal');
      v.push([a,i,k,x]);
     }
    }
    targets.push({j,l,v,hood,p});
  }
  assert(targets.filter(t=>t.hood).length===8,'wrong lens count');
  assert(targets.filter(t=>t.l.crown).length===4,'round covers');
  const normals=targets.filter(t=>t.l.crown).map(t=>t.v.filter(x=>x[2]==='normal'));
  for(const a of normals){
   assert(a.length>=20,'missing face');
   assert(a.some(v=>v[3].distanceTo(a[0][3])>.09),'flat normal');
  }
  q.st='loose';CarDmg.panelLift(m,q);
  const v=new T.Vector3(),u=v.clone(),rot=new T.Quaternion();
  const angles=[...Array.from({length:121},(_,i)=>i*q.P.max/120),q.P.stay,.3,0];
  for(const t of angles){
    q.th=t;CarDmg.panelPose(q);
    rot.setFromAxisAngle(axis,t);
    let moving=0,stationary=0,diff=0,skew=0;
    for(const {l,p,hood,v:att}of targets){
      const map=(x,point)=>{
        u.copy(x);
        if(hood){
          if(point)u.sub(pivot);
          u.applyQuaternion(rot);
          if(point)u.add(pivot);
        }
        return u;
      };
      diff=Math.max(diff,map(p,true).distanceTo(coord(l.p)));
      for(const [a,i,k,x]of att){
        const d=v.fromBufferAttribute(a,i).distanceTo(map(x,k==='position'));
        if(k==='position')diff=Math.max(diff,d);else skew=Math.max(skew,d);
        if(hood)moving++;else stationary++;
      }
    }
    rows.push([level,night?'night':'day',t,moving,stationary,diff*1000,skew]);
    assert(diff<.000001&&skew<.000001,'incorrect light pose '+[t,diff,skew]);
  }
  return {rows,log:[rows.length,rows[0].slice(3,5),Math.max(...rows.map(v=>v[5]))]};
 } finally {dropCarMesh(m)}
}
