({id,num,level,night,extra})=>{
 const r=buildCarMesh(G.spec,false,night),tests={};
 try{
  for(const key of (extra.length?extra:['gS','tS','sn','tWi'])){
    const tw=tyreWheelFor(G.spec,key);
    if(!tw)continue;
    const p={tySh:tw.sh,tyres:tw.sh.map(h=>Math.round(h.W*1000)),tyWheel:tw.wheel};
    if(tw.sh[0].R0!==tw.sh[1].R0)p.tyRAx=tw.sh.map(h=>h.R0);
    tyreMeshFit(r,p);
    const get=()=>r.wheels.map((w,j)=>{
      const curr=w.piv,base=curr.position.clone(),rot=curr.rotation.clone(),t=w.w;
      const trials=[];
      for(const angle of j<2?[0,.13,.21,.3,.34,.41,.48,.54,.61,.67,.72,.76]:[0])for(const a of angle?[angle,-angle]:[angle]){
        curr.position.copy(base);curr.rotation.set(0,a,0);kpShift(w,a);
        trials.push([a,curr.position.toArray(),curr.quaternion.toArray()]);
      }
      curr.position.copy(base);curr.rotation.copy(rot);
      return {pos:base.toArray(),cap:w.yTop,scale:t.scale.toArray(),offset:t.position.toArray(),trials};
    });
    const a=get();tyreMeshFit(r,p);const b=get();
    if(JSON.stringify(a)!==JSON.stringify(b))throw Error('repeat fit moved wheel on '+id+' '+key);
    tests[key]=a;
  }
  return {id,num,level,night,tests,log:JSON.stringify(Object.values(tests).map(w=>w.map(q=>[q.offset[0],q.scale[0],q.scale[1]])))};
 }finally{dropCarMesh(r)}
}
