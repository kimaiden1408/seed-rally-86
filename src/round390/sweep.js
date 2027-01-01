({id,num,level,night})=>{
  const S=G.spec,m=buildCarMesh(S,false,night),C=CarLights;
  try{
    m.crewRig=null;C.glowFor(m);
    scene.fog ||= new THREE.Fog(0x7890a2,180,650);
    Object.assign(Atmos,{W:{vis:500,rain:0},amb:.05,dark:.95,vis:500});
    Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
    const U=m.coLamp249.value,I=m.I,errors=[],values=[],bank=[];
    const d=id=>I.g35.find(a=>a.dial===id).bone.rotation.z*180/Math.PI;
    let total=0,max=0;
    for(let j=0;j<=840;j++){
      const rpm=j*10,speed=j*.31,bar=j*.003;
      const c={lampTest379:true,rpm,es:{Tc:88,Tiat:14},delta:0,u:speed/3.6,v:0,lastThr:.52,gear:3,volts:14.3,oilP:3.8,boostBar:bar,metres381:j*16,section381:j*.002,seconds381:j*.5,phase381:.13};
      animateInterior(m,c,S,.05,false,false,12);
      const actual=[I.tach.rotation.z*180/Math.PI,d(14),d(22)];
      const target=[206.43-233.1644*Math.min(1,rpm/8000),214.45-237.91248*Math.min(1,speed/240),-120*Math.min(2,bar)];
      max=Math.max(max,...actual.map((v,i)=>Math.abs(v-target[i])));total+=actual.length;
      if(j%10===0){
        values.push([rpm,+speed.toFixed(2),+bar.toFixed(3),...actual.map(v=>+v.toFixed(5))]);
        const key=U[0];
        C.mode=j%20?'main':'off';
        C.update(.05,m,c,false);m.sync({wipers:.1});
        if(key!==U[0]||(U[3]>0)!==(C.mode==='main'))errors.push([j,'lamp hold',key,[...U]]);
        const v=[j*.016,speed,j*.5,j*.5,j*.002];
        if([...m.trip109.toArray(),m.leg176.value].some((a,i)=>Math.abs(a-v[i])>1e-5))errors.push([j,'trip']);
      }
    }
    for(let j=0;j<256;j++){
      const test=!!(j&16),cut=!!(j&32);
      const c={lampTest379:true,rpm:j&64?7700:2100,u:0,v:0,delta:0,gear:1,oilP:j&1?1.149:1.15,volts:j&8?0:j&2?12.39:12.4,es:{Tc:j&4?110:109.99},isolate390:cut,check390:test,fuelFraction:j&128?.119:.12,page390:j%6};
      animateInterior(m,c,S,.4,false,false,6);
      const bits=cut||j&8?[-1,0,0]:test?[7,1,1]:[(j%6)*8+(j&128?1:0)+(j&2),+(!!(j&5)),+(!!(j&64))];
      const got=[U[0],U[6],U[7]];
      if(got.some((x,i)=>x!==bits[i]))errors.push([j,'independent signals',bits,got]);
      bank.push(got);
    }
    if(!(max<1e-4))errors.push(['max',max]);
    return {id,num,level,night,errors:errors.slice(0,6),total,max,values,bank,log:[total,max.toExponential(2),bank.length,errors.length].join(' ')};
  }finally{dropCarMesh(m)}
}
