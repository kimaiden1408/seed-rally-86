({num,id,level,night})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),a=r.root.getObjectByName('InteriorMesh'),q=r.buffers150?.src?.[2]||a?.geometry;
 try{
 const row=g=>{
   const b=g?.attributes?.aDial;if(!b)return 'missing';
   return [b.array.constructor.name,b.array.byteLength,b.count];
 };
 const active=row(a?.geometry),base=row(q),shared=q===a?.geometry;
 return {id,num,level,night,active,base,shared,log:[active,base,shared].join(' ')};
 }finally{dropCarMesh(r)}
}
