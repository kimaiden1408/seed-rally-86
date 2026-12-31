({id,level,night})=>{
 const car=buildCarMesh(G.spec,false,night);
 CarDmg.prep(car,G.spec);
 detail110(car,true);
 for(const [i,w]of car.wheels.entries()){
   w.piv.position.y=i<2?.174:.17;
   w.w.visible=false;
 }
 const M=car.mech;
 MechParts.sync(car,M,null);
 const v=M.mesh.geometry.attributes.position.array, parts=[];
 for(const p of M.P){
   const a=new Float32Array(v.buffer,p.o*12,p.nv*3),lo=[1,1,10],hi=[-1,-1,-10];
   for(let i=0;i<a.length;i++){
     const k=i%3;
     lo[k]=Math.min(lo[k],a[i]);hi[k]=Math.max(hi[k],a[i]);
   }
   parts.push([p.t,p.kit293||'',p.wheel||0,...[...lo,...hi].map(x=>Math.round(x*10000)*.1)]);
 }
 dropCarMesh(car);
 return {id,parts,log:parts.length};
}
