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
  ...['ckFace106','ckSink','truckTyre330','truckBand330','truckRim330','truckInner330','ckBogies'].map(k=>block('function '+k+'(','\n}')),
  'return {CARS_SP,SP_CARS,ckSink,truckTyre330,truckRim330,truckBand330,truckInner330,ckBogies}'
].join('\n'))();
const id='caisson_6x6',S=kit.CARS_SP.find(c=>c.id===id),D=kit.SP_CARS[id];

test('Caisson five-tonne platform, wheelbase, gear range and peak figures agree',()=>{
  assert.equal(S.litres,11.149);
  assert.equal(S.gears.length,5);
  assert.equal(S.wb-S.tandem.d,4.22);
  assert.deepEqual(S.track,D.track);
  assert.equal(S.wheel.R,D.wheelArch.cy);
  const ps=Math.max(...S.tq.map(([rpm,m])=>rpm*m*Math.PI/30/735.49875));
  const top=2*Math.PI*S.rollR*S.redline*.06/(S.gears.at(-1)*S.final);
  assert.ok(ps>268&&ps<272,ps);
  assert.ok(top>84&&top<86,top);
  assert.ok(D.cockpit.speedo>top);
});

test('Caisson inner and outer tyres are closed bands and the dishes face outwards',()=>{
  const R=S.wheel.R,r=D.rimR,h=D.tyreHalf[1],gap=D.dualGap/2+h;
  const C={rim:[.1,.2,.1],rubber:[.01,.01,.01]};
  for(const fine of [false,true])for(const side of [-1,1])for(const axle of [-1,0,1]){
    const b=kit.ckSink('wheel'),p=(x,y,a)=>[side*(x+axle*gap),R+y*Math.sin(a),y*Math.cos(a)];
    b.begin('tyre',kit.truckBand330(p),true);
    kit.truckTyre330(b,p,R,r,h,24,C,fine);
    const radii=[];
    for(let j=0;j<b.p.length;j+=3)radii.push(Math.hypot(b.p[j+1]-R,b.p[j+2]));
    assert.ok(Math.abs(Math.max(...radii)-R)<1e-6);
    if(fine)assert.ok(radii.some(rho=>Math.abs(rho-(R-.017))<1e-6));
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
    assert.equal(edges.size,fine?1152:432);
    assert.ok([...edges.values()].every(([n,sum])=>n===2&&sum===0));
    b.begin('rim',q=>[q[0]-side,q[1],q[2]],false);
    if(axle<0)kit.truckInner330(b,p,r,24,C);
    else kit.truckRim330(b,p,r,C,axle>0,24,true);
    b.end();
    assert.ok(b.p.every(Number.isFinite));
    assert.ok(b.parts[1].end>b.parts[1].start);
    assert.equal(b.parts[0].end,b.parts[1].start);
  }
});

test('Caisson bogies follow axle support, turn together and unload independently',()=>{
  const rear=spin=>({td:S.tandem.d,beam:{rotation:{}},w:{rotation:{x:spin}},w2:{rotation:{}}});
  const rig={wheels:[null,null,rear(.75),rear(-.41)]};
  kit.ckBogies(rig,{w:[null,null,{Fz:100,bH:.14},{Fz:0,bH:-.28}]});
  const [l,r]=rig.wheels.slice(2);
  assert.equal(l.beam.rotation.x,-Math.atan2(.14,l.td));
  assert.equal(r.beam.rotation.x,0);
  for(const v of [l,r])assert.equal(v.w.rotation.x,v.w2.rotation.x);
});

test('Caisson overhead blades are centred over separate panes and clear the centre rail',()=>{
  const w=D.wipers;
  assert.equal(w.at,'top');
  const x=w.x.map(v=>v-w.len*.5);
  assert.ok(Math.abs(x[0]+x[1])<1e-6);
  for(const u of x){
    const span=(w.len+.032)*Math.abs(Math.cos(w.park));
    assert.ok(Math.abs(u)-span>.024);
    assert.ok(Math.abs(u)+span<.675);
  }
});
