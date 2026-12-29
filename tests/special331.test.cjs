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
const kit=new Function([
  block('const CARS_SP = [','\n];'),block('const SP_CARS = {','\n};'),
  ...['ckDot','ckCross','ckSub'].map(k=>block('const '+k+' =',';')),
  ...['ckFace106','ckSink','utilityTyre331','truckBand330','utilityRim331','utilityAngle331'].map(k=>block('function '+k+'(','\n}')),
  'return {CARS_SP,SP_CARS,ckSink,utilityTyre331,utilityRim331,truckBand330,utilityAngle331}'
].join('\n'))();
const id='limber_4x4',S=kit.CARS_SP.find(c=>c.id===id),D=kit.SP_CARS[id];

test('Limber long chassis, cabin and workshop share the axle and wheel datums',()=>{
  assert.equal(S.litres,2.959);
  assert.equal(S.gears.length,8);
  assert.equal(S.wb,3.925);
  assert.deepEqual(S.track,D.track);
  assert.ok(D.hullBox.zf-D.hullBox.zr<=6&&S.width<=2.204);
  assert.equal(D.shut.length,4);
  assert.equal(D.windows.length,4);
  assert.equal(D.wipers.x.length,3);
  assert.ok(D.ribs.every((r,i)=>!i||r.z<D.ribs[i-1].z));
  assert.deepEqual(S.brakeKind,['disc','disc']);
  assert.ok(Math.abs((16*25.4+315*1.7)/2-S.wheel.R*1000)<.5);
  assert.ok(Math.abs(Math.max(...S.tq.map(([rpm,m])=>rpm*m*Math.PI/30/735.49875))-225)<1);
});

test('Limber pointers follow their own dial limits, including fuel on the right',()=>{
  const {utilityAngle331:a}=kit;
  assert.equal(D.cockpit.speedo,140);
  assert.equal(D.cockpit.gauges[2].bone,6);
  assert.ok(Math.abs(a(3,.5))<1e-6);
  assert.ok(a(2,4000/6000)>0&&a(2,1)<0);
  for(const k of [2,3,6]){
    assert.equal(a(k,1),a(k,2));assert.equal(a(k,-1),a(k,0));
    assert.ok((a(k,1)-a(k,0))*(k===6?1:-1)>1);
  }
});

test('Limber and door spare have a closed casing with a separate hub and rim',()=>{
  const R=S.wheel.R,r=D.rimR,h=D.tyreHalf[1];
  const C={rim:[.1,.2,.1],rubber:[.01,.01,.01]};
  for(const side of [1,-1])for(const spare of [false,true]){
    const b=kit.ckSink('wheel'),p=(x,y,a)=>spare?[Math.cos(a)*y,Math.sin(a)*y,-x]:[side*x,R+y*Math.sin(a),y*Math.cos(a)];
    b.begin('tyre',spare?q=>p(0,.341,Math.atan2(q[1],q[0])):kit.truckBand330(p),true);
    kit.utilityTyre331(b,p,R,r,h,32,C);
    b.end();
    const edges=new Map(),key=i=>b.p.slice(i,i+3).map(x=>Math.round(1e6*x)).join('/');
    let volume=0;
    for(let i=0;i<b.p.length;i+=9){
      const [a,y,z,u,v,w,l,m,n]=b.p.slice(i,i+9);
      volume+=a*(v*n-m*w)+y*(l*w-u*n)+z*(u*m-l*v);
      for(let j=0;j<3;j++){
        const f=key(i+3*j),t=key(i+3*((j+1)%3)),k=[f,t].sort().join(' ');
        const q=edges.get(k)||[0,0];q[0]++;q[1]+=f<t?1:-1;edges.set(k,q);
      }
    }
    assert.ok(volume>0);
    assert.equal(edges.size,864);
    assert.ok([...edges.values()].every(([n,sum])=>n===2&&sum===0));
    b.begin('rim',q=>[q[0]-side,q[1],q[2]],false);
    kit.utilityRim331(b,p,r,C,32,!spare);
    b.end();
    assert.ok(b.p.every(Number.isFinite));
    assert.ok(b.parts[1].end>b.parts[1].start);
    assert.equal(b.parts[0].end,b.parts[1].start);
  }
});
