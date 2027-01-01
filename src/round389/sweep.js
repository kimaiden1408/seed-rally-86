({id,num,level,night})=>{
  const S=G.spec,m=buildCarMesh(S,false,night),C=CarLights;
  try{
    m.crewRig=null;C.glowFor(m);
    scene.fog ||= new THREE.Fog(0x7890a2,180,650);
    Object.assign(Atmos,{W:{vis:500,rain:0},amb:.05,dark:.95,vis:500});
    Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
    const D=m.stDash257,I=m.I,errors=[],values=[],bank=[];
    let total=0,max=0;
    for(let j=0;j<=840;j++){
      const rpm=j*10;
      const c={lampTest379:true,rpm,es:{Tc:88,Tiat:14},delta:0,u:rpm/224,v:0,lastThr:.52,gear:3,volts:14.3,oilP:3.8,metres381:7654,seconds381:64.6,phase381:.13};
      animateInterior(m,c,S,.05,false,false,12);
      const actual=I.tach.rotation.z*180/Math.PI,expected=223.63-34.1366*Math.min(8,rpm*.001);
      max=Math.max(max,Math.abs(actual-expected));total++;
      const v=D.st389.value;
      const z=[7100,6500,5900,5300,4700,4100,7200].reduce((w,t,k)=>w+((rpm>=t)<<k),rpm<350?512:0);
      if(j%10===0)values.push([rpm,+actual.toFixed(5),v]);
      if(z!==v)errors.push([rpm,'active mask',z,v]);
      if(j%10===0){
        C.mode=j%20?'main':'off';
        C.update(.05,m,c,false);m.sync({wipers:.1});
        if(v!==D.st389.value)errors.push([rpm,'stale']);
        if(Math.abs(m.trip109.x-7.654)>1e-5||Math.abs(m.trip109.y-c.u*3.6)>1e-4||Math.abs(m.trip109.z-64.6)>1e-5)errors.push('clock');
      }
    }
    for(let j=0;j<128;j++){
      const test=!!(j&16),cut=!!(j&32);
      const c={lampTest379:true,rpm:j&64?7280:2100,u:0,v:0,delta:0,gear:1,oilP:j&1?.75:.751,volts:j&8?0:j&2?12.39:12.4,es:{Tc:j&4?103:102.99},isolate389:cut,check389:test};
      animateInterior(m,c,S,.4,false,false,6);
      const b=cut||(j&8)?-1:test?3071:(j&64?127:0)+(j&1?128:0)+(j&4?256:0)+(j&2?512:0);
      if(D.st389.value!==b)errors.push([j,'independent signals',b,D.st389.value]);
      bank.push(D.st389.value);
    }
    if(max>1e-4)errors.push(['max',max]);
    return {id,num,level,night,errors:errors.slice(0,6),total,max,values,bank,log:[total,max.toExponential(2),bank.length,errors.length].join(' ')};
  }finally{dropCarMesh(m)}
}
