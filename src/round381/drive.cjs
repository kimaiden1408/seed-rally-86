const fs=require('fs');
function compile(file){
 const src=fs.readFileSync(file,'utf8').split('<script id="sr86core">')[1].split('</script>')[0];
 let state=745;
 const math=Object.create(Math,{random:{value:()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)}});
 const sim=Function('Math',src+';return {generateStage,dressRoad,REGIONS,CARS,setupSpec,setupRec,resetStones,r75SweepReset,makeCar,initTyres,newDamage,stepCar,sender:typeof sampleMeters381==="function"?sampleMeters381:null};')(math);
 const T=sim.dressRoad(sim.generateStage("202",{type:'cedar'}),{wx:'clear',wet:0},sim.REGIONS.cedar,12);
 return base=>{
   const env={surface:T.surface,air:T.air,wet:T.wet,lay:T.lay?.sum,safari:false};
   const B=sim.CARS[base],S=sim.setupSpec(B,sim.setupRec(B,env),env);
   sim.resetStones(T);sim.r75SweepReset(T);
   const c=sim.makeCar(S,T,T.startIdx);sim.initTyres(c,T,S);c.dmg=sim.newDamage('real');
   const step=t=>{
     sim.stepCar(c,S,{auto:true,throttle:t<180?.55:t<780?.94:t<1060?.42:t<1220?0:.4,brake:t>=1060&&t<1220?.72:0,steer:.055*Math.sin(t*.014),handbrake:false},1/240,T,{hold:t<180,noRev:true,ft:false});
     c.ev.length=0
   };
   return {step,c,S,read:()=>sim.sender(c,S,{})}
 };
}
const [a,b]=[process.argv[2]||'380.html',process.argv[3]||'381.html'].map(compile),rows=[];
for(let i=0;i<54;i++){
 const before=a(i),after=b(i),{S,c}=after;
 let drift=0,start,lo=Infinity,hi=0,maxFuel=0;
 for(let t=0;t<1440;t++){
  before.step(t);after.step(t);
  const x=before.c;
  if(t===0)start=c.meters381.level;
  for(const k of ['x','y','z','u','v','rpm','gear','boost','psi','pitch','roll','delta'])drift=Math.max(drift,Math.abs(x[k]-c[k]));
  if(t%8===0){
   const s=after.read();for(let k in s)if(typeof s[k]==='number'&&!Number.isFinite(s[k]))throw Error(S.id+' '+k);
   lo=Math.min(lo,s.oilP);hi=Math.max(hi,s.oilP);maxFuel=Math.max(maxFuel,c.meters381.flow);
  }
 }
 const m=c.meters381;
 const row=[S.num,S.id,drift,start,m.level,(.75-m.level)*m.capacity,maxFuel,lo,hi,m.oilT,m.diffT,m.gearT,m.volts];
 rows.push(row);console.log(S.num,S.id,drift,row[5].toFixed(5),lo.toFixed(2),hi.toFixed(2));
 if(drift!==0||!(m.level<start))throw Error('mismatch '+row);
}
fs.writeFileSync('stage381.json',JSON.stringify(rows));
