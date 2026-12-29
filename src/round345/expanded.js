({id,num,night,level,extra})=>{
 const S=G.spec,rig=buildCarMesh(S,false,night),all=[],rad=Math.PI/180;
 const noframe=extra.includes('simple'),binaries={},registry=new Map();
  function profile(X){
    if(!X)return null;
    const g=X.tm.geometry,C=X.rm.geometry,p=g.attributes.position,t=g.attributes.aT,b=g.attributes.aB;
    const source=C.userData.source345;
    let n=0,air=0,peak=-1,min=1,width=0,pins=0,foot=0,invalid=0;
    for(const geo of [g,C]){
      const u=geo.attributes.position,idx=geo.index.array;
      for(const q of Object.values(geo.attributes))if(!q.array.every(Number.isFinite)||q.count!==u.count)invalid++;
      const A=new THREE.Vector3(),B=A.clone(),D=A.clone();
      for(let j=0;j<idx.length;j+=3){
        A.fromBufferAttribute(u,idx[j]);B.fromBufferAttribute(u,idx[j+1]);D.fromBufferAttribute(u,idx[j+2]);
        if(!(B.sub(A).cross(D.sub(A)).lengthSq()>1e-20))invalid++;
      }
    }
    while(n<p.count&&t.getX(n)<1.5)n++;
    let first=0;
    while(first<n&&Math.abs(p.getY(first))<1e-7)first++;
    const slices=n/first-1;
    // Recover the radius of the faceted casing directly from its mesh,
    // without consulting the builder's section or sampling function.
    const ring=[];
    if(n<p.count)for(let j=Math.floor(first/2);j>=0;j--)ring.push([p.getX(j),p.getZ(j)]);
    for(let j=0;j<p.count;j++){
      const tag=t.getX(j),x=Math.abs(p.getX(j));
      width=Math.max(width,x*2);
      if(tag===3){pins++;continue}
      if(tag!==2||b.getX(j)!==0)continue;
      foot++;
      let k=1;
      while(k<ring.length&&ring[k][0]<x)k++;
      if(k>=ring.length){air++;continue}
      const [x1,r1]=ring[k-1],[x2,r2]=ring[k];
      const r=r1+(r2-r1)*(x-x1)/(x2-x1);
      const y=p.getY(j),z=p.getZ(j),rad=Math.hypot(y,z);
      const da=2*Math.PI/slices,mid=da*(.5+Math.floor(Math.atan2(y,z)/da));
      const gap=rad-r*Math.cos(.5*da)/Math.cos(mid-Math.atan2(y,z));
      if(gap>1e-6)air++;
      peak=Math.max(peak,gap);min=Math.min(min,gap);
    }
    return {source,invalid,rimTri:C.index.count/3,rimVert:C.attributes.position.count,tyreTri:g.index.count/3,
      width:+(1e3*width).toFixed(2),want:Math.round(1000*(X.sh.sec||X.sh.W)),pins:pins/20,sheet:X.sh.studs||0,air,foot,
      min:foot?+(min*1000).toFixed(3):null,peak:foot?+(peak*1000).toFixed(3):null};
  }

 function geometry(g){
   if(!g)return -1;
   if(registry.has(g))return registry.get(g);
   const j=registry.size;registry.set(g,j);
   const B=g.attributes.position.array,I=g.index?.array;
   const ix=I||Uint32Array.from({length:B.length/3},(_,j)=>j);
   const out=new ArrayBuffer(4+4*B.length+4*ix.length);
   new Uint32Array(out,0,1)[0]=B.length;
   new Float32Array(out,4,B.length).set(B);new Uint32Array(out,4+4*B.length).set(ix);
   const bytes=new Uint8Array(out);
   let data='';
   for(let j=0;j<bytes.length;j+=16384)data+=String.fromCharCode(...bytes.subarray(j,j+16384));
   binaries['_'+j+'.buf']=btoa(data);
   return j;
 }
 try{
  const used=new Map();
  for(const surface of ['gravel','tarmac','snow']){
   const env={surface,air:surface==='snow'?-3:17,wet:0,lay:{gravel:surface==='gravel'?1:0,snow:surface==='snow'?1:0,ice:0,slush:0}};
   const r=setupRec(S,env),list=tyresFor(S,surface);
   for(const c of list){
    const P=setupSpec(S,{...r,c},env),K=carSetup(P),A=K.sp;
    if(P.tyreKey!==c)throw Error('missing tyre '+c);
    const key=JSON.stringify([A.camF,A.camR,K.dcg,P.tySh?.map(t=>[t.W,t.rw,t.tw,t.sec,t.td,t.R0,t.studs]),P.tyreC?.fam]);
    if(used.has(key)){used.get(key).also.push(surface+'-'+c);continue}
    const row={surface,key:S.tyDesign?'own':c,also:[],wheels:[]};
    used.set(key,row);all.push(row);
    tyreMeshFit(rig,P);WheelViz.attach(rig,P,S);
    for(const [i,w]of rig.wheels.entries()){
      const X=rig.wv?.W[i],R=w.piv,base=R.position.clone(),orig=R.quaternion.clone(),G0=K.W[i],F=G0.front;
      const side=G0.side,staticHeight=A.hcg-(K.dcg||0)-G0.lst;
      const gain=(F?A.gainF:A.gainR),st=(F?A.camF:A.camR),caster=A.caster,kpi=A.kpi;
      const skA=+(F?A.solidF:A.solidR)||0;
      const pad=(F?A.toeF:A.toeR)||0,rate=(F?A.toeGainF:A.toeGainR)||0;
      const steps=F?6:0;
      const poses=[];
      for(let j=-steps;j<=steps;j++){
        const steer=steps?j/steps:0,tdl=Math.tan(steer*P.lock);
        const dc=Math.atan(P.wb*tdl/(P.wb-side*K.twF*A.ack*tdl));
        for(const dy of [-G0.droop,-.04,0,.04,.075,G0.travel]){
           const delta=dc-side*(pad+rate*dy)*rad;
           const cam=rad*(st+(1-skA)*gain*dy+(F?side*caster*Math.sin(delta)+kpi*(1-Math.cos(delta)):0));
           R.position.copy(base);R.position.y=staticHeight+dy;
           R.rotation.set(0,delta,-side*cam);kpShift(w,delta);
           if(!Number.isFinite(R.quaternion.w+R.position.y))throw Error('pose '+id);
           poses.push([Math.round(1000*dy),steer,R.position.toArray(),R.quaternion.toArray(),delta,cam]);
        }
      }
      R.position.copy(base);R.quaternion.copy(orig);
      for(const j of w.w2?[0,1]:[0]){
        const spin=j?w.w2:w.w;
        const sd=X?.g.scale.x;
        const pos=base.toArray(),dist=w.w2?(j?-1:1)*w.td:0;
        pos[2]+=dist;
        row.wheels.push({i,j,bone:i+1+j*4,staticHeight,side,pos,dist,base:spin.scale.toArray(),offset:spin.position.x,
          tread:geometry(X?.tm.geometry),rim:geometry(X?.rm.geometry),sign:sd,shift:X?.g.position.x,rb:X?.rb,Bw:X?.Bw,info:noframe||i%2?null:profile(X),poses});
      }
    }
    WheelViz.detach(rig);
   }
  }
  return {id,num,all,files:binaries,log:JSON.stringify([registry.size,...all.map(u=>u.surface+':'+u.key)])};
 }finally{for(const x of WheelViz.geo.values())x.dispose();WheelViz.geo.clear();for(const x of WheelViz.tex.values())x.dispose();WheelViz.tex.clear();dropCarMesh(rig)}
}
