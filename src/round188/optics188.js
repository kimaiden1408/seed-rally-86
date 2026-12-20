// Run in the Build 187 game page. Verify the glass against the generated
// mesh and inspect the two sizes of the shared lighting atlas.
()=>{
 const S=carById('carrack_24'), prior=Gfx.level, before=G.spec, results=[];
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
    for(const back of [false,true])for(const t of caSlices186){
      const a=caScreen186(back,t,0),b=caScreen186(back,t,1);
      for(const r of caSpan186)for(const side of [1,-1]){
        const [x,y,u]=caScreen186(back,t,r);
        let error=Infinity;
        for(let i=0;i<screen.count;i++)error=Math.min(error,Math.hypot(
          screen.getX(i)*1000-side*x,screen.getY(i)*1000-y,screen.getZ(i)*1000-1183.46+u));
        check(error<.001,'glass seam '+error);
      }
      const bow=(back?1:-1)*(a[2]-b[2]);
      check(bow>0,'inverted glass bow');
      rows.push([back?'rear':'front',t,2*b[0],a[1],a[2],b[2],bow]);
    }
    const segments=lampSegments(rig.lamps);
    check(segments.filter(v=>v.cell==='caH4').length===2,'paired lenses');
    for(const kind of ['head','tail']){
      const pair=rig.lamps.filter(l=>l.kind===kind);
      check(pair.length===2,'lamp count');
      const [l,r]=pair;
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
