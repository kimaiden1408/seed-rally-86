([level,night])=>{
 Gfx.level=level;const S=carById('felucca_14t');G.spec=S;Damage.mode='real';
 const rows=[];
 for(const [kit,f,c] of [['base'],['tS','tarmac','tS'],['gS','gravel','gS'],['sn','snow','sn'],['tWi','tarmac','tWi']]){
  const env={surface:f,wet:c==='tWi'?1:0,air:c==='sn'?-6:18},P=f?setupSpec(S,{...setupRec(S,env),c},env):null;
  const m=buildCarMesh(S,false,night,null,P);if(P)tyreMeshFit(m,P);CarLights.glowFor(m);
  const d=carFactory.debugInspectCar(S.id,{car:m,quiet:true}),sh=d.shell,h=d.roadHeadings||[];
  if(d.issues.length||!sh.closed||!sh.outward||!valid150(m.buffers150)||h.length!==32||h.some(([n,dc])=>n<2400||n>5100||dc!==4))throw Error([level,night,kit,d.issues,h.length,d.drawCalls].join(' '));
  rows.push(['G4',S.id,S.name,level,(night?'Night ':'Day ')+kit,sh.boundaryEdges,sh.nonManifoldEdges,sh.windingConflicts,sh.volumeM3,d.sourceTriangles,d.sourceVertices,d.indexedVertices,d.detailRender.triangles,d.detailRender.calls,h.length,Math.min(...h.map(a=>a[0])),Math.max(...h.map(a=>a[0])),2400,5100,4,4,4,4,'']);
  dropCarMesh(m);
 }
 return rows;
}