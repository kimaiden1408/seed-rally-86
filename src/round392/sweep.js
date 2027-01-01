({id,num,level,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),C=CarLights;
 try{
  m.crewRig=null;C.glowFor(m);
  const d=m.cpDash270,I=m.I,errors=[],values=[],bank=[];
  let total=0,max=0;
  const c={lampTest379:true,rpm:0,es:{Tc:88,Tiat:14},delta:0,u:24,v:0,lastThr:.52,gear:3,volts:14.3,oilP:3.8,metres381:8110,section381:0,seconds381:3672,phase381:.13};
  function check(){
    animateInterior(m,c,S,.05,false,false,12);
    const r=c.rpm,t=c.es.Tc,p=c.oilP;
    const angle=I.tach.rotation.z*180/Math.PI;
    max=Math.max(max,Math.abs(angle-(175-.0225*Math.min(r,10000))));total++;
    const lights=+(p<=.75||t>=103)+(t>=103?2:0)+(r>=7500?4:0)+(r>=350?8:0)+(c.volts<=12?16:0);
    const w=c.isolate392?-1:c.check392?2079:lights;
    if(d.st389.value!==w||d.cp270.value.z!==p||d.cp270.value.w!==c.volts||d.cp270.value.y!==t)errors.push([r,t,p,w,d.st389.value]);
    return [r,+angle.toFixed(4),w];
  }
  for(let j=0;j<=1050;j++){
    c.rpm=j*10;
    const row=check();
    if(j%10===0)values.push(row);
  }
  for(const r of [0,349,350,351,7499,7500,7501,10000])for(let k=0;k<32;k++){
    c.rpm=r;c.es.Tc=k&1?103:102.99;c.oilP=k&2?.75:.7501;c.volts=k&4?12:12.01;
    c.isolate392=!!(k&8);c.check392=!!(k&16);
    bank.push([c.es.Tc,c.oilP,c.volts,+c.isolate392,+c.check392,...check()]);
  }
  return {id,num,level,night,errors:errors.slice(0,6),total,max,values,bank,log:[total,max.toExponential(2),bank.length,errors.length].join(' ')};
 }finally{dropCarMesh(m)}
}
