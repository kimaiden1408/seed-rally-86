'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function block(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i+1);
  assert.ok(i>=0 && j>i,a);
  return html.slice(i,j);
}
const {plan115,drive115,smoothstep115,foil115}=new Function(
  block('const wiperSpec115=', 'function pose115(')+
  block('function retract115(', 'const CarLights = {')+
  block('function foil115(', 'function plane115(')+
  'return {plan115,drive115,smoothstep115,foil115}')();

test('the headlamp motor reverses without resetting, stops at both limits and gates light',()=>{
  const pods={pin:.75,edge:1.52,angle:.67,step:0,bone:{rotation:{}},lamps:[]};
  const rig={pods};
  drive115(rig,.18,true);
  assert.ok(Math.abs(pods.step-.5)<1e-7);
  assert.equal(smoothstep115(pods.step),0);
  const angle=pods.bone.rotation.x;
  drive115(rig,.1,false);
  assert.ok(pods.step>0 && pods.bone.rotation.x>angle);
  drive115(rig,1,false);
  assert.equal(pods.bone.rotation.x,pods.angle);
  drive115(rig,.36,true);
  assert.equal(pods.step,1);
  assert.equal(pods.bone.rotation.x,0);
  assert.equal(smoothstep115(pods.step),1);
  drive115({},1,true);
});

test('each screen gets its own independent rubber lengths, stops and orientation',()=>{
  const info={zBase:1,zTop:.5,yBase:.94,yTop:1.46,wBase:1.47,wTop:1.13};
  const front=plan115('sentai_gt4',{},info,[]);
  assert.equal(front.length,2);
  assert.notEqual(front[0].sweep,front[1].sweep);
  assert.notEqual(front[0].len,front[1].len);
  const truck=plan115('limber_4x4',{wipers:{at:'top',x:[-.44,.01,.445],mir:true,len:.37,park:-.27,t:.9}},
    {...info,wTop:1.54},[]);
  assert.equal(truck.length,3);
  assert.ok(truck.every(a=>a.sg===-1 && a.sx===1 && a.p0[1]>1.35));
  const tail=plan115('sentai_gt4',{}, {...info,zBase:-1.8,zTop:-.91},[],true);
  assert.equal(tail.length,1);
  assert.ok(tail[0].sn<0 && tail[0].sg===-1);
  for(const a of [...front,...truck,...tail]){
    assert.ok(a.reach>a.inner && a.inner>0 && a.sweep>0);
    assert.ok(a.table.every(Number.isFinite));
    for(let i=0;i<=32;i++){
      const s=(a.p0[1]-a.baseY)*a.sn-(a.p0[2]-a.baseZ)*a.cs;
      const y=Math.abs(s+a.sg*a.reach*Math.sin(i/32*a.sweep-a.park));
      assert.ok(y<a.height);
    }
  }
});

test('rain clearing mid-upstroke completes the wipe and leaves the next start parked',()=>{
  const W={rain:1,snow:0};
  const motor=new Function('Atmos','ScreenFx','G','clamp',
    block('const Wipers = {','// what the windscreen')+'return Wipers')(
    {W,precipK:1},{wipesWanted:()=>0},{camMode:1},(x,a,b)=>Math.max(a,Math.min(x,b)));
  const pos=motor.update(.21,0);
  W.rain=0;
  assert.ok(motor.update(.05,0)>pos);
  for(let i=0;i<100;i++)motor.update(.01,0);
  assert.equal(motor.pos,0);
  assert.equal(motor.phase,0);
  W.rain=.09;
  assert.ok(motor.update(.01,0)<.001);
});

test('coarse and fine wing lofts pair each oriented edge exactly once with its reverse',()=>{
  for(const fine of [false,true]){
    const edges=new Map(),s={
      begin(){},end(){},
      tri(a,b,c){
        for(const [u,v] of [[a,b],[b,c],[c,a]]){
          assert.ok(u.every(Number.isFinite));
          assert.notDeepEqual(u,v);
          const key=u+'>'+v;
          assert.ok(!edges.has(key));
          edges.set(key,v+'>'+u);
        }
      },
      quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d);}
    };
    foil115(s,[[-.7,-1,1,.25,.04,.045],[0,-1.03,1.06,.29,.05,.046],[.7,-1,1,.25,.04,.045]],[],fine);
    assert.ok(edges.size>36);
    for(const reverse of edges.values())assert.ok(edges.has(reverse));
  }
});
