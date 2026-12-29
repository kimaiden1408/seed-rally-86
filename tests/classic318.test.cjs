'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end,include=false){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j+(include?end.length:0));
}
const k=new Function([
  section('const cv3 = {','\n};',true),
  ...['ckSub','ckCross','ckDot'].map(n=>section('const '+n+' =',';',true)),
  ...['ckFace106','ckRot','ckBox','ckCyl','baySides106','ckSink','ckPrism','sweep111','xeBay168'].map(n=>section('function '+n+'(','\n}',true)),
  section('const xeMix165=', 'function xeRim165('),
  'return {xeHull165,ckSink,xeBay168}'
].join('\n'))();
const C={base:[.7,.7,.7],white:[1,1,1],pin:[1,0,0],band:[0,1,0]};
function scene(){
  return {body:k.ckSink('BodyMesh'),glass:k.ckSink('GlassMesh'),C,D:{},a:1.2862,
    hoodP:{n:1},rearP:{n:2},doors:[{n:3,sd:1},{n:4,sd:-1}]};
}
function manifold(sinks){
  // Quantise only to remove arithmetic noise. An undirected edge needs
  // exactly two different faces traversing it in opposite directions.
  const keys=new Map();
  for(const {p,pn,c} of sinks){
    assert.ok(p.every(Number.isFinite)&&c.every(Number.isFinite));
    assert.equal(p.length,pn.length*9);
    for(let i=0;i<p.length;i+=9){
      const v=[0,3,6].map(j=>p.slice(i+j,i+j+3).map(x=>Math.round(x*1e7)).join(','));
      assert.equal(new Set(v).size,3);
      for(let j=0;j<3;j++){
        const a=v[j],b=v[(j+1)%3],e=a<b?a+' '+b:b+' '+a;
        const q=keys.get(e)||[0,0];
        q[a<b?0:1]++;
        keys.set(e,q);
      }
    }
  }
  for(const [e,n] of keys)assert.deepEqual(n,[1,1],e);
}
test('Xebec body and glazing close across the two clamshell and liner seams',()=>{
  const ctx=scene();
  k.xeHull165(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.deepEqual([...new Set(glass.pn)].sort(),[0,2,3,4]);
  assert.deepEqual(hoodP.hinge.a,[1,0,0]);
  assert.deepEqual(rearP.hinge.a,[-1,0,0]);
  const at=u=>D.xeSections.find(q=>q.u===u).pts;
  assert.equal(Math.max(...at(1225).map(q=>q[1])),1140);
  assert.ok(at(690)[14][2]-at(690).at(-1)[2]>480);
  assert.ok(at(-263)[1][0]<413&&at(0)[2][1]>=750);
});
test('The V6 cradle stays on the car and each cover takes its own fittings',()=>{
  const {body,a,hoodP,rearP}=scene();
  const bay=k.xeBay168(body,C,a,a-2.18,hoodP,rearP);
  assert.ok(body.p.every(Number.isFinite)&&body.c.every(Number.isFinite));
  const units=new Set();
  let last=0;
  for(const p of body.parts){
    const name=p.unit.slice(6);
    assert.ok(p.unit.startsWith('xe168.'));
    units.add(name);
    assert.equal(p.start,last,name);
    last=p.end;
    const owner=name==='noseLining'?1:name==='tailLining'?2:0;
    assert.ok(body.pn.slice(p.start,p.end).every(q=>q===owner),name);
  }
  assert.equal(last,body.p.length/9);
  for(const id of ['noseLining','tailLining','final drive','clutch','headers forward','headers aft','twin choke','toeBoard','transaxle','cradle','saddle','silencer'])assert.ok(units.has(id),id);
  assert.equal(bay.exhaust.ends.length,2);
  assert.ok(bay.exhaust.runs.length>50);
  assert.ok(Math.abs(bay.drive.r.z-(a-2.18))<.00001);
});
