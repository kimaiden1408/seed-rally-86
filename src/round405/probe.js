({id,num,level,night})=>{
 if(TEX.lens?.image.width!==(lamp37Big()?2048:1024)){
   TEX.lens?.dispose();TEX.lens=null;
   CarLights.lmat.uniforms.uTex.value=lensAtlas();
 }
 const S=G.spec,r=buildCarMesh(S,false,night),s=carShape(S);
 try{
   CarLights.glowFor(r);
   const map=r.circuits379,A=r._faces.geometry.attributes,p=r._glow.geometry.attributes.position;
   const F=r._faces.geometry.index.array;
   const corners=[],points=[],reflectors=[],logs=[],state=[];
   const xyz=j=>[p.getX(j),p.getY(j),p.getZ(j)];
   const uv=TEX.lensUV;
   function key(i){
     const u=A.uv.getX(i),v=A.uv.getY(i);
     return Object.keys(uv).find(k=>{let q=uv[k];return u>=q.u0-1e-6&&u<=q.u1+1e-6&&v>=q.v0-1e-6&&v<=q.v1+1e-6});
   }
   for(const [j,l]of r.lamps.entries()){
     if(l.kind!=='head'&&l.kind!=='tail')continue;
     let faces=new Set(l._fv),cell={};
     for(let i=0;i<F.length;i+=3){
       const q=F[i];if(!faces.has(q))continue;
       const a=F[i+1],b=F[i+2],g=A.aG.getX(q);
       const row=[q,a,b].map(t=>[A.position.getX(t),A.position.getY(t),A.position.getZ(t),A.aL.getX(t),A.aL.getY(t),A.uv.getX(t),A.uv.getY(t)]);
       const k=key(q)||key(a)||key(b),type=g+'.'+k;
       cell[type]=(cell[type]||0)+1;
       corners.push([j,g,k,...row]);
     }
     reflectors.push({j,n:l.n,p:l.p,kind:l.kind,cell,owner:l.fitting155||null,points:l._gp?.length||0});
   }
   map.groups.forEach(({fixtures},g)=>fixtures.forEach(f=>{for(let i of f.indices)points.push([r.lamps.indexOf(f.l),g,f.cell,i,...xyz(i)])}));
   const a=new Array(14).fill(0),b=a.slice(),u={uSide:{value:0}};
   function switches(label,mask,turn=0){
     const args=Array.from({length:8},(_,j)=>+(mask>>j&1));
     const st=lampSwitch379({mode:'off'},r,{},...args);
     st.turnL=turn&1;st.turnR=(turn>>1)&1;
     lampOutput379(r,st,a,b,u);
     state.push([label,mask,turn,a.slice(),b.slice(),u.uSide.value]);
   }
   switches('dark',0);switches('park',1);switches('dip',3);switches('main',7);
   switches('fog',8);switches('rear fog',16);switches('stop',32);switches('reverse',64);
   switches('turn left',0,1);switches('turn right',0,2);switches('hazards',0,3);
   switches('stop with tail',33);switches('all',127,3);
   return {id,num,level,night,front:s.zf,rear:s.zr,atlas:TEX.lens.image.width,uv,reflectors,corners,points,state,log:[s.zf,s.zr,reflectors.map(o=>o.cell),points.length]};
 }finally{dropCarMesh(r)}
}
