({id,num,level,night})=>{
 const S=G.spec,f=factoryFor(id),r=buildCarMesh(S,false,night),q=r.buffers150,C=CarLights;
 try{
  C.glowFor(r);
  const a=f.debugInspectCar(id,{car:r,quiet:true}),G0=r.circuits379.groups;
  const road=!!a.roadHeadings;
  const g=r._faces.geometry.attributes,points=r._glow.geometry.attributes;
  const errors=[];
  for(const attr of [g,points])for(const [name,v]of Object.entries(attr)){
    if(!v.array.every(Number.isFinite))errors.push(name);
  }
  const turns=G0.slice(10,12).map((s,i)=>s.fixtures.map(t=>{
    const x=t.l,sides=x._fv?.filter(j=>[10+i,12+i].includes(g.aG.getX(j)))||[];
    const rows=sides.map(j=>new THREE.Vector3().fromBufferAttribute(g.position,j).toArray().map(v=>Math.round(v*1000)));
    if(!rows.length)errors.push('blank '+i+' '+t.cell);
    return [t.cell,r.lamps.indexOf(x),x.p.map(u=>Math.round(u*1000)),rows.length,t.indices.length,x.fitting155||'',x.panel155||0,rows]
  }));
  const lamps=r.lamps.map(l=>[l.kind,l.p.map(x=>Math.round(x*1000)),Array.from(new Set((l._fv||[]).map(k=>g.aG.getX(k))))]);
  const cells=r.lamps.map(l=>({n:l.n,ax:l.ax,ay:l.ay,p:l.p,w:l.w,h:l.h,poly:l.poly,bend:l.bend,base:l.cells,facets:l.facets,type:l.kind,segments:(l._fv||[]).map(j=>[g.aG.getX(j),...new THREE.Vector3().fromBufferAttribute(g.position,j).toArray().map(v=>+(1000*v).toFixed(4))])}));
  const log=[a.triangles,a.drawCalls,a.shell.boundaryEdges,road?'masked':'full',r.num380,turns[0].map(t=>t[0]+':'+t[2][2]).join(','),turns[1].length,...a.issues,...errors].join(' ');
  return {id,num,level,night,road,turns,lamps,cells,errors,log,issues:a.issues,range:[a.minTriangles,a.triangles],budget:a.budget};
 }finally{dropCarMesh(r)}
}
