({num,id,level,night})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),T=THREE,C=CarLights,crew=r.crewRig;
 try{
  r.crewRig=null;C.glowFor(r);
  scene.fog ||= new T.Fog(0x7890a2,180,650);
  Object.assign(Atmos,{W:{vis:500,rain:0},amb:.05,dark:.95,vis:500});
  Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
  const I=r.I,a=r.root.getObjectByName('InteriorMesh'),s=a?.skeleton,dash=a?.material.userData.dash,
    q=r.buffers150?.src?.[2]||a?.geometry,attrs=q?.attributes;
  const ids=[];
  const bound={},xyz=new T.Vector3(),flat=o=>o.toArray().map(x=>Math.round(x*1000));
  r.root.updateMatrixWorld(true);
  const test = obj=>{
   if(!obj.geometry?.attributes.aDial)return;
   const {aDial:d,position:p,skinIndex:b}=obj.geometry.attributes;
   for(let i=0;i<d.count;i++){
    if(!d.getZ(i))continue;
    const k=d.getZ(i)+'/'+d.getW(i),box=bound[k]??=new T.Box3();
    xyz.fromBufferAttribute(p,i);
    if(obj.isSkinnedMesh)obj.applyBoneTransform?.(i,xyz);
    box.expandByPoint(xyz.applyMatrix4(obj.matrixWorld));
   }
  };
  r.root.traverse(test);
  for(let k in bound)bound[k]=[flat(bound[k].min),flat(bound[k].max)];
  const centre=t=>t?flat(t.getWorldPosition(xyz)):null;
  const layout={eye:centre(r.eye),wheel:centre(I.wheel),tach:centre(I.tach),boost:centre(I.boost),bound};
  for(const key of ['tach','boost','air'])if(I[key])ids.push([key,I[key]]);
  for(const g of I.g35||[])ids.push(['dial '+g.dial,g.bone]);
  const points=[],bad=[],finite=t=>Number.isFinite(t);
  for(const [key,b] of ids){
    const index=s?.bones.indexOf(b)??-1;
    let n=0,max=0;
    if(attrs?.skinIndex&&index>=0){
      const v=new T.Vector3();
      for(let j=0;j<attrs.skinIndex.count;j++)if(attrs.skinIndex.getX(j)===index){
        n++;v.fromBufferAttribute(attrs.position,j).applyMatrix4(a.bindMatrix).applyMatrix4(s.boneInverses[index]);
        max=Math.max(max,Math.hypot(v.x,v.y));
      }
    }
    points.push({key,index,n,radius:Math.round(max*1e4)*.1,values:[]});
  }
  const tags=[],u=t=>t==null?null:t.toArray?t.toArray():Array.from(t);
  const analog=r.bgDash286||r.nDash282||r.bmDash278||r.evoDash253||r.stDash257||r.gcDash266||r.cpDash270||r.rsDash274;
  const mat=analog||dash;
  const cases=[
   [0,0,0,0,20,0,0,'off'],[S.idle,0,0,0,42,.5,2,'off'],[S.redline*.49,89,3,.33,88,.77,4.1,'dip'],
   [S.redline*.87,150,4,.88,106,.97,5.6,'main'],[S.redline,200,Math.min(S.gears.length,6),1,119,.05,.33,'main'],
   [S.idle+140,-19,-1,0,89,.9,2.1,'off'],[S.redline*.58,114,3,.7,83,.67,4.8,'dip'],
   [S.redline*.59,130,3,.7,82,0,0,'dip']
  ];
  const close=(a,b,k)=>{if(!(Math.abs(a-b)<.0001))bad.push(k+' '+a+' / '+b)};
  const mask=m=>m&&Array.from(m.lit?.value||[]).slice(6);
  for(const [j,[rpm,speed,gear,boost,water,fuel,oilP,mode]] of cases.entries()){
   const zero=j===7;
   const c={lampTest379:true,rpm:Math.round(rpm),gear,u:speed/3.6,v:0,delta:0,signal380:j&3,
     lastThr:boost,boost:S.boost==='na'?0:boost,es:{Tc:water,Tiat:8+12*j},fuelFraction:fuel,oilP,oilT:water+5,
     amps:3*j-12,volts:zero?0:rpm>300?14.15:12.3,diffT:55+13*j,gearT:60+11*j,air:{p:3+fuel*5},oilLevel:fuel,
     metres381:3800*j,seconds381:1213*j,phase381:j*.05,fuelPressure:fuel*4.5};
   C.mode=mode;
   animateInterior(r,c,S,.5,false,false,10);
   const v=ids.map(([,b])=>b.rotation.z),warn=mask(mat);
   C.update(.5,r,c,false);r.sync({wipers:.55});
   for(const [i,[key,b]]of ids.entries()){
    close(v[i],b.rotation.z,'lighting changed '+key);points[i].values.push(+v[i].toFixed(6));
   }
   if(warn&&warn.length)mask(mat).forEach((val,k)=>close(warn[k],val,'warning'));
   const a=r.feed381;
   if(a){
    for(const [k,x]of Object.entries({water,oilP,oilT:c.oilT,fuelFraction:fuel,speed:Math.abs(speed),volts:c.volts,metres:c.metres381,diffT:c.diffT,gearT:c.gearT,amps:c.amps,oil:c.oilLevel,time:c.seconds381,fuelPressure:c.fuelPressure,air:c.es.Tiat}))close(a[k],x,k);
   }
   let digital;
   if(r.display&&r.screen381){
    const s=r.screen381;
    for(const [k,x]of Object.entries({water,oilP,oilT:c.oilT,rpm:c.rpm,speed:Math.abs(speed),volts:c.volts,gear,trip:c.metres381*.001}))close(s[k],x,'screen.'+k);
    if(!r.formula){
     const U=dash.scr.value;
     const fact=[...u(U[1]),...u(U[2]),U[0].z];
     const wanted=[Math.abs(speed),c.rpm,water,c.oilT,oilP,c.metres381*.001,c.volts,a.bar,gear];
     fact.forEach((v,i)=>close(v,wanted[i],'shader.'+i));
     close(U[3].x>0?1:0,+(water>110),'water lamp');close(U[3].y>0?1:0,+(oilP<1&&rpm>300),'oil lamp');
    }
    digital={...s,warn:s.warn.slice()};
   }
   if(r.trip109){close(r.trip109.x,c.metres381*.001,'trip');close(r.trip109.z,c.seconds381,'clock')}
   if(r.trip)close(r.trip.x,c.metres381*.001,'odo');
   const key=({10:'st257',11:'gc266',12:'cp270',13:'rs274',14:'bm278',15:'n282',16:'n282',9:'evo253'})[num];
   const bank=key?u(mat[key].value):null;
   if(bank&&num!==9){
    close(bank[0],c.rpm,'tach');
    close(bank[1],water,'temperature');
    close(bank[2],oilP,'pressure');
    if(num<15)close(bank[3],c.volts,'volts');
   }
   tags.push({input:[c.rpm,speed,gear,c.boost,water,fuel,oilP,c.volts,c.oilT,c.metres381,c.seconds381],digital,bank,warn});
  }
  const live=points.filter(p=>p.n),stuck=live.filter(p=>new Set(p.values).size<=1);
  const log=[id,'live',live.length,'spare',points.length-live.length,'stuck',stuck.map(p=>p.key).join(','),'errors',bad.length,bad[0]||''].join(' ');
  return {num,id,level,night,points,tags,bad,log,layout};
 }finally{r.crewRig=crew;C.off();dropCarMesh(r)}
}
