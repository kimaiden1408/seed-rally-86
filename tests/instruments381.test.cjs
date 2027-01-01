const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i+1);
  assert.ok(i>=0&&j>i,a);
  return src.slice(i,j);
}
const load=Function([
  'const G={},MP={},CarLights={mode:"dip",fogMode:"off",st:{turn380:1}};',
  'const wrapAngle=a=>a,locate=()=>null;',
  section('const clamp = (x, a, b) => (x < a','\n'),
  section('const smooth = (e0, e1, x) =>','\n'),
  section('function litresOf(S) {','\n'),
  section('const TANK381=', 'function stepCar('),
  section('function instrumentFeed381(', '// steering wheel, rev and boost'),
  section('function recordMeters381(', '// ---- the cameras ----'),
  'const Playback={',section('  frameT(i) { return Rec.ch','  // where the car is at t'),
  section('  toCar(X, c) {','  // the rig as the car sits'),'};',
  'return {G,Rec,Playback,RK,RI,RN,RW,RW0,RP0,RSTEP,TANK381,step:stepMeters381,read:sampleMeters381,feed:instrumentFeed381,screen:dashScreen};'
].join('\n'));
const S={redline:7400,idle:1100,cc:1998,num:10,boost:'turbo'};
const motor=()=>({es:{run:'run',P:140000,load:.94,Tc:89,Tiat:32},boost:.5,rpm:6160,u:40,v:0,gear:4,lastThr:1});
const close=(a,b,epsilon=.0001)=>assert.ok(Math.abs(a-b)<epsilon,a+' ≠ '+b);
test('At a constant load, fuel is integrated once per physics interval and never by the viewer',()=>{
  const {step,read,TANK381}=load();
  assert.equal(TANK381.length,55);
  for(const litres of TANK381.slice(1))assert.ok(litres>=30&&litres<=250);
  const c=motor(),q=motor();
  for(let i=0;i<240*60;i++)step(c,S,1/240,11);
  for(let i=0;i<15*60;i++)step(q,S,1/15,11);
  const v=c.meters381;
  close(v.level,.75-v.flow/(v.capacity*60),1e-10);
  close(v.level,q.meters381.level,1e-10);
  for(const k of ['oilT','gearT','diffT'])close(v[k],q.meters381[k],.015);
  assert.ok(v.diffT<v.gearT&&v.gearT<v.oilT);
  const saved=structuredClone(c);
  for(let i=0;i<625;i++)read(c,S,{});
  assert.deepEqual(c,saved);
});
test('The battery responds to engine state, starting, fans and the lights',()=>{
  const {step}=load();
  const c=motor();
  step(c,S,.02,21);
  const v=c.meters381,run=v.volts,initial=v.level;
  assert.ok(v.amps>0&&run>14);
  c.rpm=0;c.es.run='off';step(c,S,.02,21);
  const parked=v.volts;
  c.lampAmps381=17;
  step(c,S,.02,21);
  const lamps=v.volts;
  c.es.fan=true;step(c,S,.02,21);
  const fan=v.volts;
  c.starter=1;step(c,S,.02,21);
  assert.ok(parked<run&&lamps<parked&&fan<lamps&&v.volts<fan);
  assert.equal(v.level,initial);
});
test('Overrun cuts the fuel outside anti-lag, and a lock stops both flow and oil pressure',()=>{
  const {step,read}=load(),c=motor();
  c.es.P=0;c.lastThr=0;
  step(c,S,.05,14);assert.equal(c.meters381.flow,0);
  step(c,{...S,als:true},.05,14);assert.ok(c.meters381.flow>0);
  c.es.run='lock';step(c,S,.05,14);
  assert.equal(c.meters381.flow,0);
  assert.equal(read(c,S,{}).oilP,0);
  c.es.run='run';c.dmg={eng:.81,oil:0};
  assert.equal(read(c,S,{}).oilP,0);
  c.dmg.oil=.27;const pressure=read(c,S,{}).oilP;
  c.dmg.oil=1;assert.ok(pressure>0&&read(c,S,{}).oilP>pressure);
});
test('Zero telemetry stays zero and reverse speed uses both velocity components',()=>{
  const {read}=load(),c=motor();
  Object.assign(c,{gear:-1,u:-3,v:4,oilP:0,oilT:0,gearT:0,diffT:0,amps:0,volts:0,oilLevel:0,boostBar:0,fuelPressure:0,fuelFraction:0});
  c.es.Tc=c.es.Tiat=0;
  const d=read(c,S,{});
  for(const k of ['water','air','oilP','oilT','oil','gearT','diffT','amps','volts','bar','fuelFraction','fuelPressure'])assert.equal(d[k],0,k);
  assert.equal(d.speed,18);
});
test('Changing the dashboard cannot advance the flash clock or the odometer',()=>{
  const {G,feed,screen}=load(),c=motor();
  const m={display:{kind:'lcd',scale:9000},sync(t){this.rendered=t.screen}};
  G.car=c;G.odo=5890;G.time=84.1;
  Object.assign(c,{oilP:.27,rpm:7310,seconds381:183,metres381:2925,phase381:0});
  c.es.Tc=113;
  const render=dt=>{screen(m,c,S,dt,true,feed(m,c,S));return structuredClone(m.rendered)};
  const a=render(1/20);
  assert.deepEqual(a,render(1/240));
  close(a.trip,2.925,1e-12);assert.deepEqual(a.warn,[1,1]);
  assert.ok(a.shift&&a.leds===1);
  c.phase381=.09;const b=render(.16);
  assert.ok(!b.shift&&b.leds===0);
  c.phase381=.34;assert.deepEqual(render(.05).warn,[2,2]);
  c.rpm=0;c.es.Tc=86;
  assert.deepEqual(render(.2).warn,[0,0]);
});
test('Stage and replay agree across a recovery, a split and the 512-frame buffer boundary',()=>{
  const {G,Rec,Playback,RN,RI,RW0,RP0,RSTEP,feed}=load();
  const c=motor();
  Object.assign(c,{x:3,y:2,z:5,psi:0,Q:[0,0,0,1],V:[2,0,1],Wv:[0,0,0],
     w:Array.from({length:4},(_,i)=>({L:.14+i*.12,x:1.4,z:2.6})),
     air:{p:6.7,load:false},oilLevel:.68,volts:13.64,oilP:3.9,oilT:106.25,fuelPressure:3.68,diffT:81.42,
     boostBar:.97,gearT:87.16,fuelFraction:.61,amps:-21.61});
  Object.assign(Rec,{on:true,phys:S,T:{}});
  const m={trip:{y:0},leg176:{value:0},dv:{panels:[{th:.25}]}};
  Object.assign(G,{car:c,mesh:m,state:'run',penalty:7,phys:S});
  for(let i=0;i<532;i++){
    Rec.t=i/30;Rec.jump=i===505;
    c.oilP=i<505?4.5:2.57;
    c.es.Tc=i<505?101:96;
    G.odo=3900+i;G.time=190+i/30;
    m.trip.y=i<512?4.381:.002;
    m.leg176.value=i<512?4.381:.001;
    Rec.frame(c,m,.7,false);
  }
  assert.equal(Rec.n,532);
  assert.equal(RI.airC,70);
  assert.equal(RI.lights,52);
  assert.equal(RSTEP[RI.sec381],1);
  assert.equal(RSTEP[RI.split381],1);
  const X=new Float32Array(RN),r={Q:[0,0,0,1],V:[0,0,0],Wv:[0,0,0],es:{},air:{},w:[{},{},{},{}]};
  G.car=r;G.odo=0;G.time=0;G.penalty=0;
  let cursor=0;
  for(const j of [530,504.8,510,511.7,512,511.3,429,0,510,505.01]){
    cursor=Playback.sample(j/30,X,cursor);Playback.toCar(X,r);
    close(X[RW0],.14);close(X[RP0],.25);close(r.w[3].L,.5);close(r.air.p,6.7);
    const a=feed({},r,S),t=j>=504&&j<505?504:j;
    close(a.metres,3900+t,.001);
    close(a.time,190+t/30);close(a.phase,t/30);
    close(Playback.raceT-a.time,7);
    close(a.water,t<505?101:96);close(a.oilP,t<505?4.5:2.57);
    close(a.oil,.68);close(a.air,32);close(a.volts,13.64);close(a.oilT,106.25);close(a.bar,.97);
    close(a.gearT,87.16);close(a.diffT,81.42);close(a.amps,-21.61);close(a.fuelFraction,.61);close(a.fuelPressure,3.68);
    close(r.section381,j<511.5?4.381:.001);
    close(r.split381,j<511.5?4.381:.002);
  }
});
