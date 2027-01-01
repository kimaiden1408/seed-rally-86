({id,num,level,night})=>{
 const r=buildCarMesh(G.spec,false,night),q=r.buffers150;
 try{
  if(!q)return {id,num,night,level,log:'special'};
  const keys=[];
  for(const stage of ['as built','lamp setup']){
    if(keys.length)CarLights.glowFor(r);
    const geo=[...q.src.slice(0,3),q.pane];
    let h=2166136261,key='';
    for(const g of geo){
      const p=g.attributes.position.array;key+=p.length/9+'_';
      for(let i=0;i<p.length;i+=37)h=Math.imul(h^Math.round(p[i]*1000),16777619);
    }
    key+=h>>>0;keys.push([key,!!VIS150[key],!!visibility150(geo)]);
  }
  return {num,id,night,level,keys,log:keys[0][0]+' '+keys.map(k=>k[2]?'ok':'missing').join(' ')};
 }finally{dropCarMesh(r)}
}
