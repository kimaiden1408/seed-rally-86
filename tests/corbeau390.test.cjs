'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j);
}
const {angle,value,lamps}=Function('clamp',section('const CO_BAR249=','function coPrint249(')+
  'return {angle:coAngle249,value:coValue249,lamps:coLamps249}')((v,a,b)=>Math.min(b,Math.max(a,v)));
const rows=f=>fs.readFileSync(path.join(__dirname,'../src/round390/'+f+'.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(a=>a.split(','));
const near=(a,b,e=1e-8)=>assert.ok(Math.abs(a-b)<e,a+' differs from '+b);

test('Corbeau · two independent scales follow 55 marks on the photographed dial pair',()=>{
  const csv=rows('angles');
  for(const [id,num,count,cap]of [['rpm',1,33,.18],['km/h',14,22,.31]]){
    const a=csv.filter(r=>r[0]===id);
    assert.equal(a.length,count);
    let sum=0;
    for(const [,v,,,measured,,offset]of a){
      const error=360-angle(num,+v)*180/Math.PI-Number(measured);
      near(error,+offset,.000012);
      assert.ok(Math.abs(error)<2);sum+=Math.abs(error);
    }
    assert.ok(sum/count<cap);
  }
});

test('Corbeau · the absolute gauge makes one turn from zero to three with ambient at noon',()=>{
  for(let j=0;j<=300;j++){
    const bar=j/100-1;
    near(value(22,{bar})*180/Math.PI,-120*bar);
    near(value(21,{bar}),angle(21,bar));
  }
  near(value(22,{bar:2.2}),angle(22,3));
  near(value(22,{bar:-1.2}),angle(22,0));
});

test('Corbeau · four independent warnings, six trip pages, power loss and lamp test',()=>{
  const u=[0,.7,.65,.6,.5,.4,1,0];
  for(let i=0;i<128;i++)for(let page=0;page<6;page++){
    lamps(u,i&1?7700:2500,7800,i&2?.5:2,89,i&4?12.39:12.4,i&8?.119:.12,!!(i&16),!!(i&32),page);
    const cut=i&32,test=i&16;
    assert.deepEqual([u[0],u[6],u[7]],cut?[-1,0,0]:test?[7,1,1]:
      [page*8+(i&4?2:0)+(i&8?1:0),+(!!(i&2)),+(!!(i&1))]);
    assert.deepEqual(u.slice(1,6),[.7,.65,.6,.5,.4]);
  }
  lamps(u,0,7800,0,0,12.5,.9);
  assert.deepEqual([u[0],u[6],u[7]],[2,1,0]);
});

test('The Corbeau quarter light flips a diagonal at sub-millimetre precision while leaving a sound pair alone',()=>{
  const flip=Function(section('function paneSeam390(','function ckBandFaces(')+'return paneSeam390')();
  const a=[[0,0],[.002,.000020],[.004,0],[.002,-.006]],t=[[0,1,2],[0,2,3]];
  const before=JSON.stringify(a);
  flip(a,t);
  assert.equal(JSON.stringify(a),before);
  assert.equal(t.length,2);
  for(const tri of t)assert.ok(tri.includes(1)&&tri.includes(3));
  const saved=JSON.stringify(t);
  flip(a,t);assert.equal(JSON.stringify(t),saved);
});
