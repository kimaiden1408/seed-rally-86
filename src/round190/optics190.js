// Run in the Build 190 game page. Verify the glass against the generated
// mesh and inspect the two sizes of the shared lighting atlas.
()=>{
 const S=carById('felucca_14t'), prior=Gfx.level, before=G.spec, results=[];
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
    for(const u of [524,549,574,607,2779,2802,2818,2860,2905]){
      const back=u>607,pts=rig.design.feRows.find(r=>r.u===u).pts.slice(14,19);
      const a=pts[4],b=pts[0];
      for(const [x,y,z] of pts)for(const side of [-1,1]){
        let error=Infinity;
        for(let i=0;i<screen.count;i++)error=Math.min(error,Math.hypot(
          screen.getX(i)*1000-side*x,screen.getY(i)*1000-y,screen.getZ(i)*1000-1458+z));
        check(error<.001,'glass seam '+error);
      }
      const bow=(back?1:-1)*(a[2]-b[2]);
      check(bow>0,'inverted glass bow');
      rows.push([back?'rear':'front',u,2*b[0],a[1],a[2],b[2],bow]);
    }
    const segments=lampSegments(rig.lamps);
    check(segments.filter(v=>v.cell==='caH4').length===4,'paired lenses');
    for(const kind of ['head','tail']){
      const pair=rig.lamps.filter(l=>l.kind===kind);
      check(pair.length===2,'lamp count');
      const [l,r]=pair;
      check(l.p[0]===-r.p[0]&&l.p[1]===r.p[1]&&l.p[2]===r.p[2],'lamp position');
      if(kind==='tail'){
        const pairA=l.facets,pairB=r.facets;
        check(pairA.length===3 && pairB.length===3,'rear circuits');
        check(l.cells.map(v=>v[1]).join('/')==='tail/stop/none','tail and brake wiring');
        check(pairA[0].uv.every((v,i)=>v===pairA[1].uv[i]),'red lens continuity');
        for(let k=0;k<3;k++){
          const a=pairA[k].poly,b=pairB[k].poly;
          check(a.length>=3&&a.length===b.length,'rear cell shape');
          check(a.every(([x,y])=>b.some(([u,v])=>Math.hypot(x+u,y-v)<1e-6)),'rear mirror');
        }
      }
      const lp=l.poly||l.outline190,rp=r.poly||r.outline190; for(const [j,[x,y]] of lp.entries()){
        check(x===-rp[j][0]&&y===rp[j][1],'mirrored lamp');
        check(Math.abs(f2BendAt(l.bend,x,y)-f2BendAt(r.bend,-x,y))<1e-7,'lens depth');
      }
    }
    results.push([level,canvas.width,rows]);
   }finally{dropCarMesh(rig)}
  }
 }finally{Gfx.level=prior;G.spec=before}
 return results;
}
