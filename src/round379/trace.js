// In a neutral build, cast samples from 90 mm in front of the
// instrument surface, at the same angle as a panel close-up. The
// report includes intentional foreground parts such as needles.
({id,num,night,level})=>{
 const r=buildCarMesh(G.spec,false,night),q=r.buffers150,T=THREE,V=T.Vector3,round=x=>Math.round(x*1e5)/100;
 try{
  ws35Crew(r,true);r.root.updateMatrixWorld(true);
  if(!q)return {id,num,night,level,log:'independent rig'};
  buffers150(q,true);
  const scene=[],target=[],bounds=new T.Box3(),sx=r.I?.wheel?.getWorldPosition(new V())||new V();
  for(let i=0;i<q.src.length;i++){
    const g=q.src[i],f=q.meshes[i],p=g.attributes.position,A=g.attributes.aDial;
    if(!A)continue;
    if(f.isSkinnedMesh)f.skeleton.update();
    for(const a of g.userData.gb.parts){
      const bone=f.skeleton?.bones[g.attributes.skinIndex?.getX(a.start*3)]?.name||'',title=[a.kind,a.unit,bone].filter(Boolean).join('/');
      for(let j=a.start;j<a.end;j++){
        const k=j*3,so=A.getZ(k),v=[];
        for(let b=k;b<k+3;b++){
          const u=new V().fromBufferAttribute(p,b);
          if(f.isSkinnedMesh)f.boneTransform(b,u);
          u.applyMatrix4(f.matrixWorld);v.push(u);
        }
        if(v.every(t=>t.y<sx.y-.34||t.z<sx.z-.27))continue;
        const tr=new T.Triangle(...v);
        const useful=so>0&&![88,89].includes(so);
        if(useful){
          if(tr.getArea()<.00001)continue;
          const n=tr.getNormal(new V());
          if(Math.abs(n.z)<.42)continue;
          for(const u of v)bounds.expandByPoint(u);
          target.push({i,j,so,title,tr,v});
        }else if(!so){
          const box=new T.Box3().setFromPoints(v);scene.push({box,v,j,title});
        }
      }
    }
  }
  const pad=new V(.012,.025,.11);bounds.expandByVector(pad);
  const solids=scene.filter(s=>s.box.intersectsBox(bounds)),tests={},masks={};
  function cast(t,pt){
    const dir=new V(0,-.137,1).normalize(),ray=new T.Ray(pt.clone().addScaledVector(dir,-.09),dir),hit=new V();
    let first,dist=.08935;
    for(const s of solids){
      if(s.box.max.z<pt.z-.09||s.box.min.z>=pt.z)continue;
      if(s.box.max.x<pt.x||s.box.min.x>pt.x||s.box.max.y<pt.y||s.box.min.y>pt.y+.013)continue;
      if(!ray.intersectTriangle(...s.v,false,hit))continue;
      const d=ray.origin.distanceTo(hit);
      if(d<dist){dist=d;first=s}
    }
    const key=t.so+'|'+t.title;
    tests[key]=(tests[key]||0)+1;
    if(first){
      const ref=key+'|'+first.title,m=masks[ref]||={lo:1e6,hi:0,count:0,example:[]};
      m.lo=Math.min(m.lo,round(.09-dist));m.hi=Math.max(m.hi,round(.09-dist));
      if(!m.count)m.example=[first.j,...pt.toArray().map(round)];
      m.count++;
    }
  }
  for(const t of target){
    const [a,b,c]=t.v,n=Math.min(16,Math.ceil(Math.sqrt(t.tr.getArea()/.000054)));
    for(let j=0;j<n;j++)for(let k=0;k<n-j;k++){
      const u=(j+.33)/n,w=(k+.33)/n;
      cast(t,a.clone().multiplyScalar(u).addScaledVector(b,w).addScaledVector(c,1-u-w));
    }
  }
  const sum=x=>x.reduce((a,b)=>a+b,0);
  return {id,num,night,level,tests,masks,log:[sum(Object.values(tests)),sum(Object.values(masks).map(m=>m.count)),Object.keys(masks).length]};
 }finally{dropCarMesh(r)}
}
