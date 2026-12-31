({id})=>{
 const v=cut169(G.spec),m=v.m,T=THREE,R=v.wp[2].z;
 const rows=[];

 const spans=Array.from({length:25},(_,i)=>i*10-140);
 const meshes=[];
 function encode(a){
   const u=new Uint8Array(a.buffer);let s='';
   for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));
   return btoa(s)
 }
 try{
   v.axleView('rear');
   const typeOf=k=>{
    const x=k.kit293||k.id||k.po213||k.t;
    return /^toe /.test(x)?1: /^(wishbone|adjustable leg|joint|bushing|pickup bolt|pin|ball seat)$/.test(x)?2:
      /^(bar |drop |upper spacer|lower spacer)/.test(x)?3:
      /hose|reservoir|bottle collar|brake union/.test(x)?4:0
   };
   v.root.traverse(o=>{
     if(!o.isMesh||!o.visible)return;
     const g=o.geometry,count=Math.min(g.index.count,g.drawRange.count);
     if(!count)return;
     const parts=[m.mech,m.motion169].find(p=>p.mesh.geometry===g);
     const a=g.attributes.position,c=g.attributes.color;
     const mark=new Uint8Array(a.count);
     if(parts)for(const k of parts.P)mark.fill(typeOf(k),k.o,k.o+k.nv);
     const idx=g.index.array.slice(g.drawRange.start,g.drawRange.start+count);
     const use=Array.from(new Set(idx));const map=new Int32Array(a.count).fill(-1);use.forEach((i,j)=>map[i]=j);
     const vcol=new Uint8Array(use.length*4);
     const pack=x=>Math.round(255*Math.sqrt(Math.min(1,Math.max(0,x))));
     for(const [j,i] of use.entries())vcol.set([pack(c.getX(i)),pack(c.getY(i)),pack(c.getZ(i)),mark[i]],j*4)
     if(use.length>=65536)throw Error('Large mesh');
     meshes.push({a,use,live:!!parts,faces:encode(Uint16Array.from(idx,i=>map[i])),colors:encode(vcol),frames:[]})
   });
  const part=(name)=>{
    const p=m.mech.P.find(q=>q.wheel===2&&q.kit293===name),g=m.mech.mesh.geometry.attributes.position.array;
    if(!p)throw Error('missing '+name);
    const out=[0,2].map(u=>{
      const v=new T.Vector3();
      for(let i=0;i<p.n;i++)v.add(new T.Vector3().fromArray(g,3*(p.o+i*4+u)));
      return v.multiplyScalar(1/p.n)
    });
    return out;
  };
  const travel=spans;
  for(let k=0;k<travel.length;k++){
    const mm=travel[k];
    m.wheels.forEach((w,j)=>{
      w.piv.position.copy(v.wp[j]);w.piv.rotation.set(0,0,0);
      if(j>=2){w.piv.position.y+=mm*.001;kpShift(w,0)}
      w.w.rotation.x=.31;
    });
    MechParts.sync(m,m.mech,null);MechParts.sync(m,m.motion169,null);
    const rod=part('toe arm'),arm=part('adjustable leg'),wish=part('wishbone'),drop=part('drop link');
    const w=m.wheels[2],hub=w.piv.position,position=v.wp[2];
    rows.push({mm,height:hub.y*1e3,x:(hub.x-position.x)*1e3,offset:(hub.z-position.z)*1e3,
      yaw:w.piv.rotation.y*180/Math.PI,lengths:[rod,arm,wish,drop].map(([a,b])=>1000*a.distanceTo(b))});

    for(const {a,use,live,frames}of meshes){
     if(!live&&k)continue;
     const p=new Int16Array(3*use.length);
     for(let j=0;j<use.length;j++)for(let d=0;d<3;d++){
       const u=Math.round((a.array[use[j]*3+d]-(d===2?R:0))*28000);
       if(Math.abs(u)>32767||!isFinite(u))throw Error('range '+u);
       p[j*3+d]=u;
     }
     frames.push(encode(p))
    }
  }
  return {id,rows,meshes:meshes.map(({a,use,live,...data})=>data),
    counts:[m.mech.nv,m.mech.mesh.geometry.index.count/3],
    log:meshes.map(z=>[z.use.length,z.frames.length])}
 }finally{v.dispose()}
}
