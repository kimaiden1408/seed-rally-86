({id,num,night,level,extra})=>{
 const f=factoryFor(id),S=G.spec,r=buildCarMesh(S,false,night),q=r.buffers150;
 try{
 if(!q)return {id,num,log:'NOT POOLED'};
 buffers150(q,true);const geo=q.src,xyz=[],parts=[],v=new THREE.Vector3();
 let key='',h=2166136261,count=0;
 r.root.updateMatrixWorld(true);
 const bones=[];
 for(const [i,g] of geo.entries()){
   const p=g.attributes.position.array;key+=p.length/9+'_';
   for(let j=0;j<p.length;j+=37)h=Math.imul(h^Math.round(p[j]*1000),16777619);
   if(!g.attributes?.position)continue;
   const m=q.meshes[i];
   m.skeleton?.update();
   let prev=count;
   if(m.skeleton)bones[i]=m.skeleton.bones.map(o=>[o.name,o.position.toArray(),o.parent?.name]);
   const snap=null;
   if(snap)for(let j=0;j<p.length/3;j++)snap.copyAt(j,q.far[i].attributes.position,q.full[i].index.array[j]);
   const saved=g.attributes.position;
   if(snap)g.setAttribute('position',snap);
   for(let j=0;j<p.length/3;j++){v.fromBufferAttribute(g.attributes.position,j);if(m.isSkinnedMesh)m.boneTransform(j,v);v.applyMatrix4(m.matrixWorld);xyz.push(v.x,v.y,v.z)}
   g.setAttribute('position',saved);
   count+=p.length/9;
   for(const a of g.userData.gb.parts)parts.push([prev+a.start,prev+a.end,a.tag||a.kind,a.kind,a.group,i,g.attributes.skinIndex?.array[a.start*12]]);
 }
 key+=h>>>0;
 const encode=t=>{const b=new Uint8Array(t.buffer);let s='';for(let i=0;i<b.length;i+=20000)s+=String.fromCharCode(...b.subarray(i,i+20000));return btoa(s)};
 const vis=visibility150(geo);
 CarLights.glowFor(r);
 const m=f.debugInspectCar(id,{car:r,quiet:true});
 const shape=carShape(S);
 const wheels=r.wheels.map(w=>w.piv.getWorldPosition(new THREE.Vector3()).toArray());
 const base={id,num,level,night,key,files:{'.bin':encode(new Float32Array(xyz)),...(vis?{'.prev':encode(vis)}:{})},parts,bones,shape,wheels,issues:m.issues,shell:m.shell,budget:m.budget,range:[m.minTriangles,m.triangles],render:m.render.meshes,lod: grid291[id],log:[key,vis?'known':'missing',m.render.meshes.map(t=>t.name+'='+t.triangles)].join(' ')};
 const car=r,ctx={id,num,level,night,extra:[]};
 const svc=(({id,night})=>{
 const S=G.spec,m=car;
 try{
   const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
   ws36Panel.cur={};ws36Panel(m,'engine',true,3);
   const eq=m.detail110?.geometry;if(!eq)return {id,log:'no engine detail'};
   const names=Array(eq.attributes.position.array.length/9).fill('extra');
   for(const o of eq.userData.parts)names.fill((o.unit||'')+'.'+o.tag+'.'+o.kind,o.start,o.end);
   return {id,service:buf(eq.attributes.position.array),names,log:names.length}
 }finally{}
}
)(ctx);
 const wide=(({id,num,level,night,extra})=>{
 const S=G.spec,r=car,tests={},K=carSetup(S),A=K.sp;
 const rad=Math.PI/180;
 const special=num>50;
 const types=special?Object.values(S.tyreSet):['gS','tS','sn','tWi'];
 const list=extra.length?extra:types;
 const lock=S.lock,angle=special?Array.from({length:12},(_,i)=>lock*i/11):[0,.13,.21,.3,.34,.41,.48,.54,.61,.67,.72,.76];
 const heights=w=>Math.round(1000*Math.min(w.yTop??10,w.piv.position.y+Math.min(.1,A.travel||.1)));
 try{
  for(const key of list){
    const tw=tyreWheelFor(S,key);
    if(!special&&!tw)continue;
    const p=!tw?S:{tySh:tw.sh,tyres:tw.sh.map(h=>Math.round(h.W*1000)),tyWheel:tw.wheel,tyDesign:S.tyDesign};
    if(tw?.sh[0].R0!==tw?.sh[1].R0)p.tyRAx=tw.sh.map(h=>h.R0);
    tyreMeshFit(r,p);
    const get=()=>r.wheels.flatMap((w,j)=>{
      const curr=w.piv,base=curr.position.clone(),rot=curr.rotation.clone(),t=w.w;
      const item=(spin,bone,dist)=>{
        const trials=[],offset=spin.position.toArray();
        if(w.beam)offset[2]=0;
        for(const a of j<2?angle:[0])for(const v of a?[a,-a]:[a]){
          const u=Math.tan(v),side=K.W[j].side;
          const theta=special&&j<2?Math.atan(S.wb*u/(S.wb-side*K.twF*A.ack*u)):v;
          curr.position.copy(base);curr.rotation.set(0,theta,0);kpShift(w,theta);
          const c=curr.position.toArray();c[2]+=dist;
          trials.push([theta,c,curr.quaternion.toArray()]);
        }
        curr.position.copy(base);curr.rotation.copy(rot);
        const pos=base.toArray();pos[2]+=dist;
        return {pos,bone,cap:w.yTop??heights(w)*.001,scale:spin.scale.toArray(),offset,trials};
      };
      if(w.w2)return [item(t,j+1,w.td),item(w.w2,j+5,-w.td)];
      return [item(t,j+1,0)];
    });
    const a=get();tyreMeshFit(r,p);const b=get();
    if(JSON.stringify(a)!==JSON.stringify(b))throw Error('repeat fit moved wheel on '+id+' '+key);
    tests[key.startsWith('t61')||key.length>8?'native':key]=a;
  }
  return {id,num,level,night,lock,tests,log:JSON.stringify(Object.values(tests).map(w=>w.map(q=>[q.offset[0],q.scale[0],q.scale[1]])))};
 }finally{}
}
)(ctx);
 const live=(({id,num,night,level,extra})=>{
 const S=G.spec,rig=car,all=[],rad=Math.PI/180;
 const binaries={},registry=new Map();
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
    tyreMeshFit(rig,P);if(level!=='vlow')WheelViz.attach(rig,P,S);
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
          tread:geometry(X?.tm.geometry),rim:geometry(X?.rm.geometry),sign:sd,shift:X?.g.position.x,rb:X?.rb,Bw:X?.Bw,poses});
      }
    }
    WheelViz.detach(rig);
   }
  }
  return {id,num,all,files:binaries,log:JSON.stringify([registry.size,...all.map(u=>u.surface+':'+u.key)])};
 }finally{WheelViz.detach(rig);}
}
)(ctx);
 const {files,...glass}=base,{files:wheel,...stages}=live;
 return {files:{...files,...wheel},glass,service:svc,fit:wide,live:stages,log:JSON.stringify([id,base.issues,base.budget,live.all.length])}
 }finally{dropCarMesh(r)}
}
