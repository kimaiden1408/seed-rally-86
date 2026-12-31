({id,num,level,night})=>{
 const car=buildCarMesh(G.spec,false,night);
 try{
  buffers150(car.buffers150,true);CarLights.glowFor(car);
  const lamps=[],v=car._faces.geometry.attributes.position;
  for(const lamp of car.lamps){
    const set=new Set(lamp._fv);
    if(!set.size) continue;
    const pts=Array.from(set,i=>[v.getX(i)*1000,1022.13-v.getZ(i)*1000,v.getY(i)*1000]);
    lamps.push([lamp.kind,lamp.type,pts]);
  }
  return {id,lamps,log:JSON.stringify(lamps.map(([a,b,v])=>[a||b,v.length,v[0].map(Math.round)]))};
 }finally{dropCarMesh(car)}
}
