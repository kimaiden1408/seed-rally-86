({num,id,level,night})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),C=CarLights,crew=r.crewRig;
 try{
  r.crewRig=null;C.glowFor(r);
  scene.fog ||= new THREE.Fog(0x7890a2,180,650);
  Object.assign(Atmos,{W:{vis:500,rain:0},amb:.11,dark:.89,vis:500});
  Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
  const I=r.I,lamps=r.truckLamps382;
  const axes=[I.tach,I.boost,...[20,3,8,9,11].map(d=>d===8?I.air:I.g35.find(g=>g.dial===d).bone)];
  const get=()=>axes.map(b=>b.rotation.z);
  const require=(v,m)=>{if(!v)throw Error(m)};
  const near=(a,b,k)=>require(Math.abs(a-b)<.00001,k+' '+a+' / '+b);
  const rows=[];
  for(let i=0;i<=120;i++){
   const t=i/120,rpm=i===0?0:3600*t,gear=i===1?-1:1;
   const speed=(gear<0?-1:1)*135*t,p=12*t/1.019716,water=20+125*t,v=16+20*t,oilP=9*t,fuel=t;
   const c={lampTest379:true,rpm,gear,u:speed/3.6,v:0,delta:0,lastThr:t,boost:0,
    es:{Tc:water,Tiat:21,run:rpm>300?'run':'off'},air:{p},fuelFraction:fuel,oilP,volts:v,
    metres381:i*203.6,seconds381:i,phase381:i*.01,lowBrakeFluid:i%11===0,warningTest382:i===109};
   C.mode=i%3===0?'off':i%3===1?'dip':'main';c.signal380=i%4;
   animateInterior(r,c,S,.2,false,false,10);
   const before=get();
   const warn=+(oilP<.75)+2*+(rpm<=300||v<24)+4*+(p<4.5)+8*+(i%11===0)+16*+(i===109);
   near(lamps[6],warn,'warnings');
   C.update(.2,r,c,false);r.sync({wipers:.764});
   const after=get(),lit=Array.from(lamps);
   const norm=x=>Math.min(Math.max(0,x),1);
   const expected=[2.108-4.216*norm(rpm/3000),2.108-4.216*norm(Math.abs(speed)/120),
    .59-1.18*t,.59-1.18*norm(oilP/8),.814-1.628*t,.59-1.18*norm((water-40)/85),.59-1.18*norm((v-18)/14)];
   for(let a=0;a<7;a++){
    near(before[a],after[a],'shared pass moved needle '+a);
    near(after[a],expected[a],'scale '+a);
   }
   near(lit[6],warn,'lamp overwrite');
   near(lit[0],i%4,'turn');
   near(+(lit[3]>0),+(C.mode==='main'),'high beam');
   near(r.trip109.x,c.metres381*.001,'drums');
   rows.push([i,rpm,speed,fuel,oilP,p,water,v,r.trip109.x,...after,...[lit[0],lit[3],lit[6]]]);
  }
  return {num,id,level,night,rows,log:rows.length+' readings '+rows.length*7+' angles'};
 }finally{r.crewRig=crew;C.off();dropCarMesh(r)}
}
