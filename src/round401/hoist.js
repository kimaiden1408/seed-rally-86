// Measure a moving rear arm against an independent transform of the
// original vertices, including a loose panel restored from a damage save.
({id,num,level,night})=>{
  const S=G.spec,T=THREE,old=G.mesh,before=G.car,mode=Damage.mode;
  let m,H,D,Q,w,body,park;
  const checks=[],failures=[];
  function start(){
    if(m)dropCarMesh(m);
    m=G.mesh=buildCarMesh(S,false,night);
    CarLights.glowFor(m);CarDmg.prep(m,S);H=m.dv;
    D=newDamage('real');G.car={dmg:D,u:1,v:0,psi:0,hint:0,lastThr:0,vyb:0};
    Q=H.panels.find(p=>p.P.id==='tail');
    w=m.wipePlans.find(p=>p.rear);
    body=H.M.find(p=>p.m.name==='BodyMesh');
    pose115(w,0);
    park=w.nodes.map(b=>{b.updateMatrix();return b.matrix.clone().invert()});
  }
  function probe(label,N){
    const child=Q.g?.children.find(x=>H.M[x.userData.tl?.mi]===body);
    if(!child)throw Error(label+' panel missing');
    const ids=body.g.attributes.skinIndex,p=child.geometry.attributes.position;
    const map=child.userData.tl.list;
    const orig=body.orig,hp=new T.Vector3(...Q.P.hinge.p),axis=new T.Vector3(...Q.P.hinge.a);
    const refs=body.parts.filter(x=>x.tag==='rearWiper');
    const v=new T.Vector3(),u=v.clone();
    const points=[];
    let inactive=0;
    for(const {start,end} of refs)for(let t=start;t<end;t++){
      const tri=map.indexOf(t);
      if(tri<0||!body.gone[t])inactive++;
      if(tri<0)continue;
      const bn=body.m.skeleton.bones[ids.getX(3*t)],j=w.nodes.indexOf(bn);
      for(let i=0;i<3;i++){
        const a=new T.Vector3().fromArray(orig,9*t+i*3);
        if(j>=0)a.applyMatrix4(park[j]);
        points.push([a,3*tri+i,j]);
      }
    }
    let max=0,stud=0,samples=0;
    for(let i=0;i<N;i++){
      const f=N===1?w.last:i/(N-1);
      pose115(w,f);
      if(i%9===8){D.ver++;CarDmg.deform(m,D,true)}
      Q.th=Q.P.max*(1+Math.sin(f*6.283185307))/2;CarDmg.panelPose(Q);
      Q.g.updateMatrix();
      for(const x of w.nodes)x.updateMatrix();
      for(const [a,k,j]of points){
        v.copy(a);if(j>=0)v.applyMatrix4(w.nodes[j].matrix);
        v.sub(hp).applyAxisAngle(axis,Q.th).add(hp);
        u.fromBufferAttribute(p,k).applyMatrix4(Q.g.matrix);
        const err=u.distanceTo(v)*1000;
        if(j>=0)max=Math.max(err,max);else stud=Math.max(stud,err);
        samples++;
      }
    }
    if(!points.length||!Number.isFinite(max+stud)||max>.003||stud>.003||inactive)failures.push(label);
    checks.push([label,N,points.length/3,samples,Math.round(max*1e6)*1e-6,Math.round(stud*1e6)*1e-6,inactive]);
  }
  try{
    Damage.mode='real';start();
    pose115(w,.4375);Q.st='loose';Q.latch=1;CarDmg.panelLift(m,Q);
    probe('release',1);probe('loose',129);
    const save=JSON.parse(JSON.stringify(CarDmg.save(m)));
    start();CarDmg.restore(m,save,D,true);probe('reload',65);
    CarDmg.panelGone(m,Q);pose115(w,.232);
    if(Q.g||w.hatch401||Q.hatch401)failures.push('detach');
    return {id,num,level,night,checks,failures,log:JSON.stringify([checks,failures])};
  }finally{
    if(m)dropCarMesh(m);
    G.mesh=old;G.car=before;Damage.mode=mode;
  }
}
