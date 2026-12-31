({id})=>{
 const m=buildCarMesh(G.spec,false,false),issues=[],counts=[];
 m.root.traverse(o=>{
  if(!/^CrewMesh/.test(o.name))return;
  const geo=o.geometry,p=geo.attributes.position.array,sk=geo.attributes.skinIndex.array,sw=geo.attributes.skinWeight.array,tris=geo.index.array;
  counts.push([o.name,p.length/3,tris.length/3]);
  const same=(a,b)=>p[a*3]===p[b*3]&&p[a*3+1]===p[b*3+1]&&p[a*3+2]===p[b*3+2]
    &&[0,1,2,3].every(j=>sk[a*4+j]===sk[b*4+j]&&sw[a*4+j]===sw[b*4+j]);
  for(let i=0;i<tris.length;i+=3){
   const [a,b,c]=tris.subarray(i,i+3);
   if(same(a,b)||same(b,c)||same(c,a))issues.push([o.name,i/3,...[a,b,c].map(u=>[u,...p.subarray(u*3,u*3+3).map(x=>Math.round(1000*x)),sk[4*u],o.skeleton.bones[sk[4*u]].name])]);
  }
 });
 dropCarMesh(m);
 return {counts,issues,log:JSON.stringify([counts,issues.length,issues[0]])};
}
