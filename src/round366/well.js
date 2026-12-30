({id,num,level,night,extra})=>{
 const r=buildCarMesh(G.spec,false,night),tests={};
 try{
  for(const name of (extra.length?extra:['gS','tS','sn','tWi'])){
    const TW=tyreWheelFor(G.spec,name);if(!TW)continue;
    const wheels=r.wheels.map((w,j)=>{
      const curr=w.piv,base=curr.position.clone(),rot=curr.rotation.clone();
      const trials=[];
      for(const angle of j<2?[0,.13,.21,.3,.34,.41,.48,.54,.61,.67,.72,.76]:[0])for(const a of angle?[angle,-angle]:[angle]){
        curr.position.copy(base);curr.rotation.set(0,a,0);kpShift(w,a);
        trials.push([a,curr.position.toArray(),curr.quaternion.toArray()]);
      }
      curr.position.copy(base);curr.rotation.copy(rot);
      const h=TW.sh[j<2?0:1];
      return {pos:base.toArray(),cap:w.yTop,radius:TW.wheel.R,actual:h.R0,w:h.W,rim:h.rimIn,trials};
    });tests[name]=wheels;
  }
  return {id,num,level,night,tests,log:JSON.stringify(Object.values(tests).map(v=>[v[0].radius,v[0].w,v[2].w,v[0].cap,v[2].cap]))};
 }finally{dropCarMesh(r)}
}
