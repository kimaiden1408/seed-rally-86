'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const src=require('node:fs').readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
function block(prefix){
  const i=src.indexOf(prefix),j=src.indexOf('\n}',i);
  assert(i>=0&&j>i,prefix);
  return src.slice(i,j+2);
}
const {p,read,at,animate}=Function([
  'const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),Atmos={dark:0};',
  block('const panel387={')+';',
  block('function base387('),block('function read387('),block('function dashScreen('),
  'return {p:panel387,read:read387,at:base387,animate:dashScreen}'
].join('\n'))();
const sample=(rpm,time=0,updates={})=>{
  const state={};
  const rig={gp334:true,display:{scale:17000,kind:'lcd'},sync({screen}){read(screen,state)}};
  const live={rpm,speed:212.6,phase:time,oilP:2.8,run:rpm>0,water:87.5,metres:300,...updates};
  const car={gear:6,lampTest379:true,...updates};
  animate(rig,car,{redline:16000},.1,true,live);
  return state;
};
test('Single seater has a separate six-lamp recess and an ascending printed scale',()=>{
  assert.equal(p.lamps.length,6);assert.equal(p.colours.length,6);
  assert.deepEqual(p.mounts.map(c=>c[1]),[-27,36,-27]);
  assert.equal(p.scale.length,11);
  for(let i=1;i<p.scale.length;i++){
    assert(p.scale[i][0]>p.scale[i-1][0]);
    assert(p.scale[i][1]>=p.scale[i-1][1]);
  }
  for(let i=0;i<6;i++){
    const [x,y,z]=at(p.lamps[i],64.5,704.02);
    assert(Math.abs(x)<.036);assert(y>.61&&y<.636);assert(z>.703&&z<.705);
    assert(Math.abs(x+at(p.lamps[5-i],64.5,704.02)[0])<1e-7);
  }
});
test('Every quarter of the 7–17 scale responds at its own threshold',()=>{
  for(let i=0;i<40;i++){
    const edge=7000+250*i;
    assert.equal(sample(edge-1).segments,i);
    assert.equal(sample(edge).segments,i);
    assert.equal(sample(edge+1).segments,i+1);
  }
  assert.equal(sample(20500).segments,40);
  assert.equal(sample(2340).segments,0);
});
test('Six independent lens thresholds and the shift pulse use recorded time',()=>{
  for(let i=0;i<6;i++){
    const step=14200+(i+.5)*1550/6;
    assert.equal(sample(Math.floor(step)).count,i);
    assert.equal(sample(Math.ceil(step)).count,i+1);
  }
  for(const time of [.01,.063,.076,.117,.155,81.625,.009]){
    const s=sample(15750,time);
    assert.equal(s.shift,time%.14<.07);
    assert.equal(s.count,s.shift?6:0);
    assert.equal(sample(15749,time).count,6);
  }
});
test('Neutral, reverse and gears one to seven keep speed and temperature',()=>{
  for(let gear=-1;gear<=7;gear++){
    const s=sample(9050,1,{gear});
    assert.equal(s.gear,['R','N','1','2','3','4','5','6','7'][gear+1]);
    assert.equal(s.temp,88);assert.equal(s.speed,213);
  }
});
test('Water and pressure warnings can overlap without appearing on a stopped engine for low oil',()=>{
  for(const phase of [.29,.31]){
    const s=sample(8100,phase,{water:111,oilP:.55});
    assert.equal(s.water,phase<.3?1:2);assert.equal(s.oil,s.water);assert.equal(s.pressure,6);
  }
  assert.equal(sample(8000,.1,{water:110}).water,0);
  assert.equal(sample(8000,.1,{oilP:1}).oil,0);
  assert.equal(sample(0,.1,{oilP:0}).oil,0);
});
test('Isolation wins over the deliberate instrument check',()=>{
  const p=sample(0,.4,{check387:true});
  assert.deepEqual([p.gear,p.count,p.segments,p.speed,p.temp],['8',6,40,888,188]);
  const q=sample(16000,.03,{check387:true,isolate387:true,water:114,oilP:.2});
  assert.deepEqual([q.on,q.gear,q.count,q.segments,q.speed,q.temp,q.water,q.oil,q.shift],[false,'',0,0,0,0,0,0,false]);
});
