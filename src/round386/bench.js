({num,id,level,night})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),C=CarLights,crew=r.crewRig;
 try{
  r.crewRig=null;C.glowFor(r);
  scene.fog ||= new THREE.Fog(0x7890a2,180,650);
  Object.assign(Atmos,{W:{vis:500,rain:0},amb:.11,dark:.89,vis:500});
  Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
  CarDmg.prep(r,S);
  const I=r.I,lamps=r.utilityLamps386;
  const axes=[I.tach,I.boost,I.air];
  const get=()=>axes.map(b=>b.rotation.z);
  const require=(v,m)=>{if(!v)throw Error(m)};
  const near=(a,b,k)=>require(Math.abs(a-b)<.00001,k+' '+a+' / '+b);
  const rows=[];
  for(let i=0;i<=120;i++){
   const t=i/120,rpm=6750*t,gear=i%10-1,speed=(gear<0?-1:1)*246*t;
   const water=20+125*t,v=10+4*t,oilP=8*t,fuel=t;
   const c={lampTest379:true,rpm,gear,u:speed/3.6,v:0,delta:0,lastThr:t,boost:0,
    es:{Tc:water,Tiat:21,run:rpm>300?'run':'off'},fuelFraction:fuel,oilP,volts:v,
    metres381:i*203.6,seconds381:i,phase381:i*.01,check386:i===109,centre386:i%3===2,rear386:i%5===2,
    park386:i===0,doorOpen:i%11===4,tailOpen:i%13===7};
   C.mode=['off','side','dip','main'][i%4];C.fogMode=i%5?'on':'off';c.signal380=i%4;
   const hb=i%7===1;
   animateInterior(r,c,S,.2,hb,false,10);
   const before=get();
   const warn=i===109?16383:+(oilP<.55||rpm<=300)+2*+(rpm<=300||v<12.4)+4*+hb+8*+(t<.105)+32*+c.doorOpen+64*+(water<53||water>=115)+1024*+c.centre386+2048*+c.rear386;
   near(lamps[6],warn,'warnings '+i);
   C.update(.2,r,c,false);r.sync({wipers:.764});
   const after=get(),lit=Array.from(lamps);
   const norm=x=>Math.min(Math.max(0,x),1);
   const expected=[1.948-2.084*norm(rpm/6000),2.025-4.05*norm(Math.abs(speed)/140),-2.113+1.48*t];
   for(let a=0;a<3;a++){
    near(before[a],after[a],'shared pass moved needle '+a);
    near(after[a],expected[a],'scale '+a);
   }
   near(lit[6],warn,'overwrite');
   near(lit[0],i%4,'turn');
   near(lit[7]%4,i===0?0:gear===-1?1:gear?3:2,'PRND');
   near(+(lit[3]>0),+(C.mode==='main'),'high beam');
   near(+(lit[4]>0||lit[5]>0),0,'no fog '+i);
   near(+(lit[2]>0),+(C.mode!=='off'),'sides '+i);
   near((lit[7]>>2)&1,+(i!==109&&water<53),'cold '+i);
   near(lit[7]>>4,+(i%100>=50),'flash '+i);
   near(r.utilityGate386.at,lit[7]%4,'lever '+i);
   near(r.trip109.x,c.metres381*.001,'distance');
   near(r.trip109.w,Math.floor(80*t/.185),'range');
   rows.push([i,rpm,speed,fuel,oilP,water,v,r.trip109.x,r.trip109.w,...after,lit[0],lit[3],lit[4],lit[6],lit[7]]);
  }
  const doors=[];
  for(const q of r.dv.panels){
   const st=q.st;q.st='gone';
   utilityLights386(r,{gear:2,centre386:false,rear386:false},{fuelFraction:.5,water:82,volts:14,run:true,oilP:4,phase:7},false,S);
   near(lamps[6],q.P.kind.includes('door')?32:0,'ajar '+q.P.id);
   doors.push([q.P.id,q.P.kind,lamps[6]]);
   q.st=st;
  }
  return {num,id,level,night,rows,doors,log:rows.length+' readings '+rows.length*3+' angles'};
 }finally{r.crewRig=crew;C.off();dropCarMesh(r)}
}
