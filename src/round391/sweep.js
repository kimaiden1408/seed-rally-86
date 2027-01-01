({id,num,level,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),C=CarLights;
 try{
  m.crewRig=null;C.glowFor(m);
  const d=m.gcDash266,I=m.I,errors=[],values=[],bank=[];
  let total=0,max=0;
  const c={lampTest379:true,rpm:0,es:{Tc:88,Tiat:14},delta:0,u:24,v:0,lastThr:.52,gear:3,volts:14.3,oilP:3.8,metres381:8110,section381:0,seconds381:3672,phase381:.13};
  function check(){
    animateInterior(m,c,S,.05,false,false,12);
    const r=c.rpm,t=Math.min(125,Math.max(40,c.es.Tc));
    const a=[I.tach.rotation.z*180/Math.PI,I.boost.rotation.z*180/Math.PI];
    const target=[-5-.034*Math.min(8000,r),t<=100?126-1.5*t:76-t];
    max=Math.max(max,...a.map((v,i)=>Math.abs(v-target[i])));total+=a.length;
    const p=c.point391??7000,g=c.gap391??600;
    const led=[p-3*g,p-2*g,p-g,p].reduce((s,v,i)=>s+(r>=v?2**i:0),0);
    const w=c.isolate391?-1:c.check391?2303:led+(c.oilP<=.75?32:0)+(c.es.Tc>=103?64:0)+((c.adjust391&1)?16:0)+((c.adjust391&2)?128:0);
    if(d.st389.value!==w||d.gc266.value.z!==c.oilP||d.gc266.value.w!==c.volts)errors.push([r,t,c.oilP,w,d.st389.value]);
    return [r,c.es.Tc,...a.map(v=>+v.toFixed(4)),w];
  }
  for(let j=0;j<=840;j++){
    c.rpm=j*10;c.es.Tc=10+j*.15;
    const row=check();
    if(j%10===0)values.push(row);
  }
  for(const point of [2000,6000,7000,20000])for(let gap=0;gap<=600;gap+=100)for(let k=0;k<4;k++)for(let j=-1;j<=1;j++){
    c.point391=point;c.gap391=gap;c.rpm=point-k*gap+j;c.es.Tc=88;
    bank.push([point,gap,...check()]);
  }
  for(let k=0;k<64;k++){
    c.rpm=6900;c.es.Tc=k&1?103:102.99;c.oilP=k&2?.75:.7501;
    c.adjust391=(k>>2)&3;c.isolate391=!!(k&16);c.check391=!!(k&32);
    bank.push([k,-1,...check()]);
  }
  return {id,num,level,night,errors:errors.slice(0,6),total,max,values,bank,log:[total,max.toExponential(2),bank.length,errors.length].join(' ')};
 }finally{dropCarMesh(m)}
}
