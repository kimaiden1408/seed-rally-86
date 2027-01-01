({id,num,level,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),C=CarLights;
 try{
  scene.fog ||= new THREE.Fog(0x7890a2,180,650);
  m.crewRig=null;C.glowFor(m);
  const d=m.rsDash274,errors=[],values=[],bank=[];
  let total=0,max=0;
  const c={lampTest379:true,rpm:0,es:{Tc:88,Tiat:14},delta:0,u:24,v:0,lastThr:.52,gear:3,volts:14.3,oilP:3.8,metres381:8110,section381:0,seconds381:3672,phase381:.13};
  Object.assign(Atmos,{W:{vis:400,rain:0},amb:.55,dark:.45,vis:400});
  const g=m.circuits379.groups;
  for(const [i,n]of [[0,2],[2,2],[3,2],[4,2],[5,1],[8,2],[9,2],[10,2],[11,2]]){
    if(g[i].fixtures.length!==n)errors.push(['socket',i,n,g[i].fixtures.length]);
  }
  if(!(g[5].fixtures[0]?.l.p[0]>0))errors.push('fog side');
  for(const i of [10,11]){
    const a=g[i].fixtures.find(f=>f.l.p[2]>0);
    if(a?.l.fitting155!=='bumperF'||Math.abs(a?.l.p[1]-.48)>.006)errors.push('bumper');
  }
  if(!g[8].fixtures.every(f=>f.l.p[1]>.63))errors.push('parking');
  C.mode='off';C.fogMode='off';
  C.update(.05,m,c,false,0,0);
  function check(turn=0,beam=0){
    animateInterior(m,c,S,.05,false,false,13);
    const r=c.rpm,t=c.es.Tc,p=c.oilP;
    const raw=d.rs274.value;
    max=Math.max(max,Math.abs(raw.x-r),Math.abs(raw.y-t),Math.abs(raw.z-p),Math.abs(raw.w-c.volts));total++;
    const lights=+(!!turn)+(beam?2:0)+(c.volts<=12?4:0)+(p<=.75?8:0);
    const w=c.isolate393?-1:c.check393?2063:lights;
    if(d.st389.value!==w||max>1e-6)errors.push([r,t,p,w,d.st389.value]);
    return [r,raw.y,raw.z,raw.w,d.st389.value];
  }
  for(let j=0;j<=840;j++){
    c.rpm=j*10;c.oilP=j%91/10;c.es.Tc=27+j%99;c.volts=10+j%53/10;
    const row=check();
    if(j%5===0)values.push(row);
  }
  // Send telemetry first and lights first. Both must settle to the same
  // mask, including a battery cut, a diagnostic test and hazards.
  for(const r of [0,6999,7000,7001])for(let k=0;k<128;k++){
    c.rpm=r;c.es.Tc=r>=7000?103:102.99;c.oilP=k&1?.75:.7501;c.volts=k&2?12:12.01;
    c.isolate393=!!(k&4);c.check393=!!(k&8);
    const turn=k>>4&3,beam=+(k>=64);
    const switchInput={...c,lampTest379:!!(k&1),signal380:turn};C.mode=beam?'main':'off';C.update(.05,m,switchInput,false,0,turn);
    const row=check(turn,beam);
    bank.push([turn,beam,+c.isolate393,+c.check393,...row]);
    C.update(.05,m,switchInput,false,0,turn);
    if(d.st389.value!==row[4]||C.st.main!==beam||C.st.turn380!==turn)errors.push([k,'light update']);
  }
  return {id,num,level,night,errors:errors.slice(0,6),total,max,values,bank,log:[total,max.toExponential(2),bank.length,errors.length,JSON.stringify(errors.slice(0,2))].join(' ')};
 }finally{dropCarMesh(m)}
}
