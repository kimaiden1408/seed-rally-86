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
  ...['ckFace106','ckSink','utilityTyre331','utilityBand378','truckBand330','utilityRim331','utilityAngle331'].map(k=>block('function '+k+'(','\n}')),
  'return {CARS_SP,SP_CARS,ckSink,utilityTyre331,utilityRim331,utilityBand378,truckBand330,utilityAngle331}'
].join('\n'))();
const id='limber_4x4',S=kit.CARS_SP.find(c=>c.id===id),D=kit.SP_CARS[id];

test('Limber long chassis, integrated body and cab share the axle and wheel datums',()=>{
  assert.equal(S.litres,2.959);
  assert.equal(S.gears.length,8);
  assert.equal(S.wb,3.925);
  assert.deepEqual(S.track,D.track);
  assert.ok(Math.abs(D.hullBox.zf-D.hullBox.zr-S.len)<1e-6&&S.width<=2.204);
  assert.equal(D.shut.length,2);
  assert.equal(D.windows.length,1);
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

// Count both directions. A double-sided surface or two coincident caps
// cannot stand in for a wheel with a closed back.
function closed(p,edgesExpected){
  const edges=new Map(),key=i=>p.slice(i,i+3).map(x=>Math.round(1e6*x)).join('/');
  let volume=0,min=Infinity;
  for(let i=0;i<p.length;i+=9){
    const [a,y,z,u,v,w,l,m,n]=p.slice(i,i+9);
    volume+=a*(v*n-m*w)+y*(l*w-u*n)+z*(u*m-l*v);
    const triangle=Math.hypot((v-y)*(n-z)-(m-y)*(w-z),(l-a)*(w-z)-(u-a)*(n-z),(u-a)*(m-y)-(l-a)*(v-y));
    min=Math.min(min,triangle/2);
    for(let j=0;j<3;j++){
      const f=key(i+3*j),t=key(i+3*((j+1)%3)),k=[f,t].sort().join(' ');
      const q=edges.get(k)||[0,0];q[0]++;q[1]+=f<t?1:-1;edges.set(k,q);
    }
  }
  assert.ok(min>.00001);
  assert.equal(edges.size,edgesExpected);
  assert.ok([...edges.values()].every(([n,sum])=>n===2&&sum===0));
  return volume/6;
}

test('Limber tyre channels and two rows of wheel nuts close independently at both detail settings',()=>{
  const R=S.wheel.R,r=D.rimR,h=D.tyreHalf[1];
  const C={rim:[.1,.2,.1],rubber:[.01,.01,.01]};
  for(const side of [1,-1])for(const fine of [false,true]){
    const b=kit.ckSink('wheel'),p=(x,y,a)=>[side*x,R+y*Math.sin(a),y*Math.cos(a)];
    const ref=kit.utilityBand378(p);
    assert.deepEqual(ref(p(.08,.448,0)),p(.08,0,0));
    assert.deepEqual(ref(p(.14,.341,0)),p(0,.412,0));
    b.begin('tyre',ref,true);
    kit.utilityTyre331(b,p,R,r,h,32,C,fine);
    b.end();
    const offset=b.p.length;
    // Four rows of 32 staggered blocks share the base of the tread.
    const rubber=closed(b.p,fine?2400:1056);
    assert.ok(rubber>.15&&rubber<.154);
    const radius=a=>Math.hypot(b.p[a+1]-R,b.p[a+2]);
    const envelope=(start,end)=>Array.from({length:(end-start)/3},(_,j)=>radius(start+3*j));
    const outer=envelope(0,offset);
    assert.ok(Math.abs(Math.max(...outer)-R)<1e-8);
    assert.ok(Math.abs(Math.min(...outer)-r)<1e-8);
    b.begin('rim',q=>[q[0]+side*(q[0]*side<.088?1:-1),q[1],q[2]],true);
    kit.utilityRim331(b,p,r,C,32,fine);
    b.end();
    const steel=closed(b.p.slice(offset),fine?2010:1386);
    assert.ok(steel>.011&&steel<.013);
    assert.ok(Math.abs(r-Math.max(...envelope(offset,b.p.length))-.0004)<1e-8);
    assert.ok(b.p.every(Number.isFinite));
    assert.ok(b.parts[1].end>b.parts[1].start);
    assert.equal(b.parts[0].end,b.parts[1].start);
  }
});
