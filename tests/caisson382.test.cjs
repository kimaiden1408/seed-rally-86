'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const src=readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const block=(p,q)=>{
  const i=src.indexOf(p),j=src.indexOf(q,i+p.length);
  assert.ok(i>=0&&j>i,p);
  return src.slice(i,j+q.length);
};
const {S,D,turn,position,step,read,alert,airStep}=new Function([
  block('const CARS_SP = [','\n];'),block('const SP_CARS = {','\n};'),
  block('const clamp = (x, a, b) => (x < a','\n'),
  block('const smooth = (e0, e1, x) =>','\n'),
  block('function litresOf(S) {','\n'),
  block('const TANK381=', 'return v;\n}'),
  block('function airInit(S) {','\n'),block('function airStep(c, S,','\n}'),
  ...['truckAngle382','truckHand382','truckAlerts382'].map(k=>block('function '+k+'(','\n}')),
  'return {S:CARS_SP.find(c=>c.num===51),D:SP_CARS.caisson_6x6,turn:truckAngle382,position:truckHand382,step:stepMeters381,read:sampleMeters381,alert:truckAlerts382,airStep}'
].join('\n'))();
const close=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,a+' vs '+b);
test('Caisson has a matched upper pair, five lower faces and seven unique hand bones',()=>{
  const gauges=D.cockpit.gauges;
  assert.equal(new Set(gauges.map(g=>g.bone)).size,7);
  const sorted=y=>gauges.filter(g=>g.y===y).sort((a,b)=>b.x-a.x);
  const high=sorted(-.077),low=sorted(-.175);
  assert.deepEqual(high.map(g=>g.dial),[1,7]);
  assert.deepEqual(low.map(g=>g.dial),[20,3,8,9,11]);
  close(high[0].x-high[1].x,.152);
  for(let i=0;i<4;i++)close(low[i].x-low[i+1].x,.075);
  close(low[2].x,(high[0].x+high[1].x)/2);
});
test('Caisson upper faces use separate RPM and road speed scales, lower hands have individual stops',()=>{
  const bone=()=>({rotation:{z:1}});
  const I={tach:bone(),boost:bone(),air:bone(),g35:[20,3,9,11].map(dial=>({dial,bone:bone()}))};
  const readout=()=>[I.tach,I.boost,I.air,...I.g35.map(g=>g.bone)].map(g=>g.rotation.z);
  const full={rpm:1500,speed:60,airBar:6/1.019716,fuelFraction:.5,oilP:4,water:82.5,volts:25};
  position(I,full,1);readout().forEach(v=>close(v,0));
  const field=Object.keys(full);
  for(const [i,k]of field.entries()){
    const copy={...full,[k]:0};
    position(I,copy,1);
    readout().forEach((v,j)=>close(v,i!==j?0:i<2?2.108:i===2?.814:.59));
    position(I,{[k]:Number.NaN},1);
    close(readout()[i],i<2?2.108:i===2?.814:.59);
    position(I,{[k]:1e4},.5);
    readout().forEach(v=>close(v,0));
  }
  close(turn(8,12),-.814);
});
test('Caisson series batteries supply the charging hand and the low-voltage lamp independently of low oil and air',()=>{
  const c={rpm:1550,es:{Tc:82,run:'run',P:75600},air:{p:7.6},u:10,lastThr:.58,gear:2};
  step(c,S,1/240,18);
  const d=read(c,S,{});
  assert.ok(d.volts>27.9&&d.volts<28.4);
  const lamps=(o={})=>alert({...d,...o},S.air.warn);
  assert.equal(lamps(),0);
  assert.equal(lamps({volts:23.999}),2);
  assert.equal(lamps({volts:24}),0);
  assert.equal(lamps({run:false,oilP:0}),3);
  assert.equal(lamps({oilP:.74}),1);
  assert.equal(lamps({oilP:.75}),0);
  assert.equal(lamps({airBar:S.air.warn}),0);
  assert.equal(lamps({airBar:S.air.warn-.001}),4);
  assert.equal(lamps({lowBrakeFluid:true}),8);
  assert.equal(lamps({warningTest382:true}),16);
  assert.equal(lamps({oilP:0,volts:0,airBar:0,lowBrakeFluid:true,warningTest382:true}),31);
  c.rpm=0;c.es.run='off';step(c,S,1/240,18);
  const k=read(c,S,{});
  assert.ok(k.volts>24&&k.volts<26);
  assert.equal(alert(k,S.air.warn),3);
  c.volts=0;assert.equal(read(c,S,{}).volts,0);
});
test('The compressor and real service chambers drive the low-air warning before the parking springs apply',()=>{
  const c={rpm:0,ev:[],es:{run:'off',Tc:78}},dt=1/240;
  let low=-1,park=-1,free=-1,clear=-1,prev=Infinity;
  const drive=(i,running)=>{
    const a=airStep(c,S,running?0:+(i%240<120),false,running,c.rpm,dt);
    const d=read(c,S,{});
    close(a.p,d.airBar);
    const angle=turn(8,d.airBar*1.019716);
    const alarm=(alert(d,S.air.warn)&4)!==0;
    assert.equal(alarm,a.p<S.air.warn);
    if(!running){
      assert.ok(a.p<=prev+.00001);
      if(low<0&&alarm)low=i;
      if(park<0&&a.popped)park=i;
    }else{
      if(free<0&&!a.knob)free=i;
      if(clear<0&&!alarm)clear=i;
    }
    prev=a.p;
    return angle;
  };
  const first=drive(0,false);
  for(let t=1;t<240*40&&park<0;t++)drive(t,false);
  assert.ok(low>0&&park>low,'warning at step '+low+', springs at '+park);
  assert.ok(drive(park+1,false)>first);
  c.rpm=1800;c.es.run='run';
  let i=0,theta;
  while(i<240*180&&c.air.load)theta=drive(i++,true);
  assert.ok(free>0&&free<clear,'release at '+free+', warning clears at '+clear);
  assert.ok(!c.air.load&&theta<first);
  assert.ok(c.ev.some(x=>x.startsWith('air:dry:')));
});
