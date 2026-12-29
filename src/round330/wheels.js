({id})=>{
 const S=G.spec,m=buildCarMesh(S,false,false),trials=[];
 for(let w of m.wheels.slice(0,2)){
   const a=w.piv.position.clone(),r=[];
   for(let i=-10;i<=10;i++){
     let d=.044*i;
     w.piv.position.copy(a);w.piv.rotation.set(0,d,0);
     kpShift(w,d);
     r.push([d,w.piv.position.toArray(),w.piv.quaternion.toArray()])
   }
   trials.push(r);
 }
 return {log:m.wheels.map(v=>v.yTop),trials}
}
