({num,id,level,night})=>{
 const T=THREE,r=buildCarMesh(G.spec,false,night),xyz=new T.Vector3(),I=r.I;
 try{
  r.root.updateMatrixWorld(true);
  const mm=v=>v.toArray().map(x=>Math.round(x*1e6)*.001);
  const areas={},pins={};
  const obj=r.root.getObjectByName('InteriorMesh'),g=obj.geometry;
  const {position:p,aDial:d}=g.attributes,n=d.array instanceof Int16Array?4096:1;
  for(let i=0;i<d.count;i++)if(d.getZ(i)){
    const k=d.getZ(i)+'/'+(d.getW(i)/n);
    const b=areas[k]??=new T.Box3();
    b.expandByPoint(xyz.fromBufferAttribute(p,i).applyMatrix4(obj.matrixWorld));
  }
  for(const [k,b]of Object.entries(areas))areas[k]=[mm(b.min),mm(b.max)];
  for(const [k,b]of [[2,I.tach],[3,I.boost],[6,I.air],[9,I.g35?.[0]?.bone]])if(b)pins[k]=mm(b.getWorldPosition(xyz));
  CarDmg.prep(r,G.spec);
  const panels=r.dv.panels.map(q=>[q.P.id,q.P.kind,q.st]),fixtures=r.dv.fits.map(f=>f.tag);
  return {num,id,level,night,areas,pins,panels,fixtures,log:[n,Object.keys(areas).length,Object.keys(pins).length].join(' ')};
 }finally{dropCarMesh(r)}
}
