({id,num,level})=>{
 const S=G.spec,checks=[],failures=[],V=THREE.Vector3;
 for(const type of ['show','gS','tS','sn','tWi']){
  const tw=type==='show'?null:tyreWheelFor(S,type);
  if(type!=='show'&&!tw)continue;
  const P=tw?{...S,tySh:tw.sh,tyreC:TYRE_C[type],tyWheel:tw.wheel,_wh:null,
    tyres:tw.sh.map(t=>t.W*1000),tyRAx:tw.sh.map(t=>t.R0)}:S;
  const r=buildCarMesh(S,false,false,null,P),M=r.mech,W=r.wheels;
  try{
    tyreMeshFit(r,P);
    detail110(r,true);
    const C=r.motion169;
    for(let j=0;j<4;j++){
      const w=W[j];
      w.a=.72+j*.56;
      w.w.rotation.x=w.a;
      w.piv.position.y+=.035*(j-2);
      w.piv.rotation.set(.03,j<2?.52:0,.023);
      kpShift(w,j<2?.52:0);
    }
    MechParts.sync(r,M,null);
    MechParts.sync(r,C,null);
    const pp=C.mesh.geometry.attributes.position;
    for(const fitted of tw&&level!=='vlow'?[false,true]:[false]){
      if(fitted)WheelViz.attach(r,P,S);
      for(const [i,w] of W.entries()){
        const X=r.wv?.W[i],m=w.piv.position,ax=Math.sign(m.x);
        const off=ax*w.wheelOffset353,pts=new Map();
        const add=(x,y,z)=>{
          if(y*y+z*z<.08**2)pts.set([x,y,z].map(v=>Math.round(v*1e6)).join(),[x,y,z]);
        };
        if(X){
          const g=X.rm.geometry.attributes.position;
          for(let j=0;j<g.count;j++)add(g.getX(j)+ax*X.g.position.x,g.getY(j),g.getZ(j));
        }else{
          const {p,r:h,ranges}=wheelSource345(r,i);
          for(const part of ranges)if(part.kind==='rim')
            for(let j=9*part.start;j<9*part.end;j+=3)
              add(ax*(p[j]-h.x)*w.w.scale.x+off,(p[j+1]-h.y)*w.w.scale.y,(p[j+2]-h.z)*w.w.scale.z);
        }
        const vs=Array.from(pts.values()),base=Math.min(...vs.map(p=>p[0]));
        const bore=vs.filter(p=>Math.abs(p[0]-base)<1e-5&&Math.hypot(p[1],p[2])<.051);
        const register=bore.map(p=>2e3*Math.hypot(p[1],p[2]));
        const local=new THREE.Matrix4().copy(C.Sp[i]).invert();
        const bolts=[],key=[level,type,fitted?'fitted':'skinned',i];
        let flange=-Infinity;
        for(const t of C.P)if(t.id==='five stud flange'&&t.wheel===i){
          const metal=Array.from({length:t.nv},(_,j)=>new V().fromBufferAttribute(pp,t.o+j).applyMatrix4(local));
          const x=metal.map(p=>p.x*ax);
          if(t.t==='ring')flange=Math.max(...x);
          if(t.t!=='tube'||t.r!==.0065)continue;
          const c=metal.reduce((p,q)=>p.add(q),new V()).multiplyScalar(1/metal.length);
          const hole=vs.filter(([d,y,z])=>Math.abs(d-base)<1e-5&&Math.abs(Math.hypot(y-c.y,z-c.z)-.0082)<1e-5);
          const cy=hole.reduce((s,p)=>s+p[1],0)/hole.length;
          const cz=hole.reduce((s,p)=>s+p[2],0)/hole.length;
          const radial=Math.hypot(c.y-cy,c.z-cz)*1e3,pcd=Math.hypot(cy,cz)*2e3;
          bolts.push([hole.length,radial,pcd,1e3*(Math.max(...x)-base)]);
        }
        const axial=Math.abs(flange-base)*1e3;
        if(!!X!==fitted||bore.length!==30||bolts.length!==5||!(axial<.001)||
          register.some(l=>Math.abs(l-100.1)>.001)||
          bolts.some(([n,delta,pcd,thread])=>n!==8||!(delta<.001)||Math.abs(pcd-135)>.001||Math.abs(thread-28)>.001))
          failures.push([key,bore.length,axial,bolts]);
        checks.push([...key,axial,Math.min(...register),Math.max(...register),...bolts.flat()]);
      }
    }
  }finally{dropCarMesh(r)}
 }
 return {id,num,level,checks,failures,log:JSON.stringify([checks.length,failures.length,failures[0]])}
}
