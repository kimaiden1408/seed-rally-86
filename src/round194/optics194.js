// Run in the Build 194 game page. Verify the glass against the generated
// mesh and inspect the two sizes of the shared lighting atlas.
()=>{
 const S=carById('barque_21t'), prior=Gfx.level, before=G.spec, results=[];
 const check=(ok,what)=>{if(!ok)throw Error(what)};
 try{
  G.spec=S;CarLights.init();
  for(const level of ['high','vlow']){
   Gfx.level=level;
   const {canvas,uv}=lensCanvas(),tile=uv.caH4;
   check(tile.u1<=1&&tile.v0>0&&tile.v1<=.5&&tile.u0>uv.ledr.u1,'H4 atlas bounds');
   const rig=buildCarMesh(S,false,false);
   try{
    const screen=rig.root.getObjectByName('GlassMesh').geometry.attributes.position;
    const rows=[];
    for(const back of [false,true])for(const u of baSlices194){
      const pts=baSpan194.map(r=>baScreen194(back,u,r));
      const a=pts.at(-1),b=pts[0];
      for(const [x,y,z] of pts)for(const side of [-1,1]){
        let error=Infinity;
        for(let i=0;i<screen.count;i++)error=Math.min(error,Math.hypot(
          screen.getX(i)*1000-side*x,screen.getY(i)*1000-y,screen.getZ(i)*1000-1009.6+z));
        check(error<.001,'glass seam '+error);
      }
      // Measure at 84% of each half-span to exclude the corner radius of the seal.
      const c=pts[baSpan194.indexOf(.84)],bow=(back?1:-1)*(a[2]-c[2]);
      check(bow>0,'inverted glass bow');
      rows.push([back?'rear':'front',u,2*b[0],a[1],a[2],b[2],c[2],bow]);
    }
    const segments=lampSegments(rig.lamps);
    check(segments.filter(v=>v.cell==='caH4').length===2,'paired lenses');
    for(const kind of ['head','tail']){
      const pair=rig.lamps.filter(l=>l.kind===kind);
      check(pair.length===2,'lamp count');
      const [l,r]=pair;
      if(kind==='tail'){
        check(l.cells.map(x=>x[1]).join('/')==='tail/stop/none/rev/none/none','rear circuits');
        for(const [i,a] of l.facets.entries()){
          const b=r.facets[i];
          check(a.poly.length>=3&&a.poly.length===b.poly.length,'lens coverage');
          for(const [x,y] of a.poly)check(b.poly.some(([u,v])=>Math.hypot(x+u,y-v)<1e-6),'lens facet symmetry');
        }
        for(const lens of pair)check(lens.facets[0].uv.every((v,i)=>v===lens.facets[1].uv[i]),'red optic');
      }
      check(l.p[0]===-r.p[0]&&l.p[1]===r.p[1]&&l.p[2]===r.p[2],'lamp position');
      for(const [j,[x,y]] of l.poly.entries()){
        check(x===-r.poly[j][0]&&y===r.poly[j][1],'mirrored lamp');
        check(Math.abs(f2BendAt(l.bend,x,y)-f2BendAt(r.bend,-x,y))<1e-7,'lens depth');
      }
    }
    results.push([level,canvas.width,rows]);
   }finally{dropCarMesh(rig)}
  }
 }finally{Gfx.level=prior;G.spec=before}
 return results;
}
