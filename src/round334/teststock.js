({id,num,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night);
 try{
  CarDmg.prep(m,S);
  const E=engineRating(S),r=shellOf(S),geo=r71Geo(S);
  const fits=m.dv.fits.map(q=>[q.tag,q.unit,q.lamps.length]);
  const B=r.boxes,pts=r.pts.map(p=>[p.t71,r71Part(geo,p.v[0],p.v[1]+r.hc,p.v[2],0,-1,0)]);
  const simple=B.map(q=>q.t71||'');
  const report={id,num,power:[E.watts/745.7,E.rpm],n:S.gears.length,kg:S.mass,gp:m.gp334,simple,pts,fits};
  return {...report,log:JSON.stringify(report)};
 }finally{dropCarMesh(m)}
}
