({id,num,level,night})=>{
 const S=G.spec,f=factoryFor(id),r=buildCarMesh(S,false,night),q=r.buffers150;
 try{
  CarLights.glowFor(r);
  const a=f.debugInspectCar(id,{car:r,quiet:true});
  const road=!!a.roadHeadings;
  const log=[a.triangles,a.drawCalls,a.shell.boundaryEdges,road?'masked':'full',...a.issues].join(' ');
  return {id,num,level,night,road,log,issues:a.issues,range:[a.minTriangles,a.triangles],budget:a.budget,detail:a.detail?.triangles,shell:a.shell};
 }finally{dropCarMesh(r)}
}
