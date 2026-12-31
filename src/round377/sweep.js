({id,num,level,night,extra})=>{
  const [kind='stock',step='10',style='normal']=extra;
  const stock=kind==='stock',winter=kind==='winter',surface=winter?'snow':kind;
  const S=G.spec,env={surface,air:surface==='snow'?-3:17,wet:0,
    lay:{gravel:+(surface==='gravel'),snow:+(surface==='snow'),ice:0,slush:0}};
  const tune=stock?{}:setupRec(S,env);
  const extreme=style==='high'||style==='low'||/^e[0-7]$/.test(style);
  if(extreme){
    const n=style==='low'?0:style==='high'?7:+style[1];
    tune.toeR=(n&1)?.8:-.8;
    tune.camR=(n&2)?-4:.5;
    tune.rhR=(n&4)?45:-65;
  }
  const F=stock?null:setupSpec(S,{...tune,c:winter?'tWi':tyresFor(S,surface)[0]},env);
  if(winter&&(F.tyreKey!=='tWi'||F.tySh[1].rimIn!==18))throw Error('Winter setup omitted');
  const m=buildCarMesh(S,false,night,null,F),M=m.mech,W=m.wheels;
  try{
    if(F)tyreMeshFit(m,F);
    detail110(m,true);
    const C=m.motion169,T=THREE,K=carSetup(F||S),A=K.sp,rest=W.map(w=>w.piv.position.clone());
    const r=K.W[2],h=stock?rest[2].y:A.hcg-(K.dcg||0)-r.lst;
    const rows=[],poses=[],steps=[],hubs=[],G=[];
    const buffer=v=>{
      const u=new Uint8Array(v.buffer,v.byteOffset,v.byteLength);let a='';
      for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)
    };
    const pos=C.mesh.geometry.attributes.position,remap=new Int32Array(pos.count).fill(-1),parts=[],sel=[];
    for(const [j,p] of C.P.entries()){
      if(p.wheel<2||!['duct ribs','flex hose','brake union','caliper','five stud flange','rotating hub','shaft'].includes(p.id))continue;
      parts.push([sel.length,p.nv,p.id,j,p.wheel,p.t,p.r]);
      for(let i=p.o;i<p.o+p.nv;i++){remap[i]=sel.length;sel.push(i)}
    }
    const idx=[];
    for(const i of C.mesh.geometry.index.array)if(remap[i]>=0)idx.push(remap[i]);
    const V=new Float32Array(sel.length*3);
    const points=new Set(stock?[0,-150,130]:[0,-Math.round(r.droop*1000)-20]);
    if(F){points.add(-Math.round(1000*r.droop));points.add(Math.round(1000*r.travel))}
    for(let i=stock?-150:-Math.round(r.droop*1000);i<=(stock?130:Math.round(r.travel*1000));i+=+step)points.add(i);
    if(style.startsWith("e")||style==="high"||style==="low"){
      for(const y of [.205,.23,.284,.333,.376,.41])points.add(Math.round((y-h)*1000));
    }
    for(const mm of [...points].sort((a,b)=>a-b)){
      const dy=mm*.001;
      steps.push([mm/10,0]);
      for(let j=2;j<4;j++){
        const w=W[j],p=w.piv.position,g=w.rear377,u=K.W[j],side=u.side;
        const rad=-side*Math.PI/180;
        const cam=stock?0:rad*(A.camR+(A.gainR||0)*dy);
        const yaw=stock?0:rad*(A.toeR+(A.toeGainR||0)*dy);
        p.copy(rest[j]);p.y=h+dy;
        w.piv.rotation.set(0,yaw,cam);w.w.rotation.x=mm*.058;
        kpShift(w,yaw);
        if(g?.bent)throw Error('Missing setup '+[id,j,kind,g.toe,yaw,h,g.height]);
        const q=w.piv.rotation;
        rows.push([j,mm,stock||(-r.droop-1e-8<=dy&&dy<=r.travel+1e-8),p.y,(p.x-(g?.hubX??rest[j].x))*side,p.z-(g?.hubZ??rest[j].z),
          yaw/rad,cam/rad,q.y/rad,q.z/rad,Math.abs(h+dy-p.y)>1e-7,Math.sqrt(g?.span2||0)]);
      }
      MechParts.sync(m,M,null);
      MechParts.sync(m,C,null);
      poses.push(buffer(M.mesh.geometry.attributes.position.array));
      hubs.push(W.map(w=>[...w.piv.position.toArray(),...w.piv.quaternion.toArray()]));
      const src=pos.array;
      for(let i=0;i<sel.length;i++)V.set(src.subarray(3*sel[i],3*sel[i]+3),i*3);
      G.push(buffer(V))
    }
    const data={id,num,level,kind,style,rim:F?.tySh[1].rimIn,key:F?.tyreKey||'stock',h,travel:r.travel,droop:r.droop,
      rows,poses,steps,hubs,index:Array.from(M.mesh.geometry.index.array),
      P:M.P.map(p=>[p.o,p.nv,p.kit293||p.po213||p.t,p.wheel]),
      sections:M.P.map(p=>[p.n,!!p.cap,p.r,p.t])};
    return {data,brakes:{G,steps,idx,parts},log:[id,kind,steps.length,sel.length,parts.length,data.key].join(' ')};
  }finally{dropCarMesh(m)}
}
