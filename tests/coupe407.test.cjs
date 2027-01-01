'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return src.slice(i,j);
}
function part(start,a,b){
  const pos=src.indexOf(a,src.indexOf(start)),end=src.indexOf(b,pos);
  assert.ok(pos>=0&&end>pos,a);return src.slice(pos,end);
}
const geometry=[
  section('const f2V = {','// the nose and tail stations'),
  section('function f2Axes(n)','\n'),section('function f2LensAxes(n)','\n'),
  section('const f2Ring =','\n'),
  section('function clipConvex(', 'const LAMP_K ='),
  section('const LAMP_KIND =','\n'),
  section('const TURN_WINDOWS380=','function circuitMap379('),
  section('function lampSegments(', 'function lensBoundary394('),
  section('function lamp37Faces(', 'const lamp37Big =')
].join('\n');


// Exercise the live section construction with a collector for body strips.
// A lens, its UV distance field, its sockets and its damage owner remain real.
const rear407=new Function("ts",geometry+'\n'+[
  section('const lens108 = {','\n};')+'\n};',
  section('function xeLine165(','const xeArc165='),
  section('function f2BendAt(','// a bend moved'),
  section('function profileRim409(','// Extra lamps are appended'),
  section('function lampLip408(','function signalLip408('),
  `const xeMix165=(a,b,k)=>a+(b-a)*k,f=xeLine165,mix=xeMix165,sides=[-1,1],lamps=[];
  const seal=0,body=0,black=0,iron=0,dark=0,silver=0,rear=0,up=0,outside=0,T={},ink=0;
  const noop=()=>{},plate=noop,strip=noop,track=noop,box=noop,rect=noop,sign=noop,screw407=noop,cyl=noop;
  const rims=[],B={begin:noop,end:noop,quad:(a,b,c,d)=>rims.push([a,b,c,d])};
  const mount=(a,b,c,fn)=>fn(),lamp=(kind,[x,y,u],sd,r,w,h,o)=>lamps.push({
    kind,p:[x*.001,y*.001,1.38592-u*.001],n:[0,0,sd],ax:[1,0,0],ay:[0,1,0],w:w*.001,h:h*.001,...o});`,
  part('function keParts198(', ' const optical=(s,kind,xc,yc,zc,loop,knots,hs,sag,cells,depth)=>',' // A cross-section swept'),
  part('function keParts198(', " mount('rearLamps',0,'',()=>{"," // A pressed deck carrying"),
  `const segs=lampSegments(lamps);
  signalCells380({num380:ts?6:47},segs);
  return {lamps,segs,rims,get:f2BendAt};`
].join('\n'));

test('Both rear-engine coupés put clear between the red pair and the amber return',()=>{
  for(const ts of [false,true]){
    const {lamps,segs,rims}=rear407(ts);
    if(!ts){
      assert.equal(rims.length,2*2*(13+4)*2);
      assert.ok(rims.flat(2).every(Number.isFinite));
      for(const lamp of lamps)assert.equal(lamp.bend.vs.length,5);
    }
    assert.equal(lamps.length,2);
    assert.equal(segs.length,8);
    for(const l of lamps){
      const a=segs.filter(s=>s.l===l),sign=Math.sign(l.p[0]);
      assert.deepEqual(a.map(s=>s.g),[3,9,4,sign>0?10:11]);
      assert.deepEqual(a.map(s=>s.cell),['tred','tred','rev','tamb']);
      for(const [i,cell]of a.entries()){
        assert.ok(sign*(cell.x1-cell.x0)>.04);
        if(i)assert.ok(Math.abs(a[i-1].x1-cell.x0)<1e-7);
      }
      assert.ok(Math.abs(a[3].x1)>.76);
    }
  }
});
test('Optical distance increases outwards on both smooth corner returns',()=>{
  for(const ts of [true,false]){
    const {lamps,get}=rear407(ts);
    const [a,b]=lamps;
    const step=l=>Math.sign(l.p[0])*l.w/2;
    const pos=(l,f)=>step(l)*(2*f-1);
    let prior=0;
    for(let j=1;j<=60;j++){
      const x=pos(a,j/60),y=pos(b,j/60);
      const d=get(a.bend.arc,x,0);
      assert.ok(d>prior);
      assert.ok(Math.abs(get(b.bend.arc,y,0)-d)<1e-8);
      assert.ok(Math.abs(get(a.bend,x,0)-get(b.bend,y,0))<1e-8);
      prior=d;
    }
    assert.ok(prior>.50&&prior<.65);
    assert.ok(get(b.bend,step(b),0)<-.28);
  }
});
test('The raked headlamp and each bumper turn cover keep a single source on the skin',()=>{
  const kit=new Function('n',geometry+`
    const lamps=[-1,1].map(s=>({kind:'head',p:[.62*s,.67,2.18],face:'caH4',
      n:[0,.351,.936],bend:{us:[]},r:.104}));
    const rig={lamps};
    turnWindows380(rig,n);
    const out=lampSegments(lamps);
    signalCells380(rig,out);
    return out;
  `);
  for(const n of [47,6]){
    const [a,b,x,y,...others]=kit(n);
    assert.equal(others.length,0);
    for(const l of [a,b])assert.deepEqual(l.bulb,[0,0,.104]);
    assert.deepEqual([x.g,y.g],[10,11]);
    for(const s of [x,y]){
      assert.ok(s.skin380.exposed393);
      assert.equal(s.l.fitting155,'bumperF');
      assert.ok(s.skin380.stations.length>=4);
      let z=Infinity;
      for(const p of s.skin380.stations){
        assert.ok(p.a[2]<z&&p.a[1]<p.b[1]);
        z=p.a[2];
      }
    }
  }
});
test('Lower night lamps leave the inboard ends of both front indicators clear',()=>{
  const specs=part(" else if(night)mount('lightPod',0,'lightPod',()=>{",'for(const [a,y,u,r] of ','){');
  const fixture=JSON.parse(specs.slice(specs.indexOf('of [')+3));
  const lower=fixture.filter(v=>v[1]<500);
  assert.equal(lower.length,1);
  const [[x,y,z,r]]=lower;
  assert.ok(x+r+12<406,'Fog light and rim must clear the brake duct');
  assert.ok(x-r-12>192,'Fog light and rim must clear the number plate');
  assert.ok(Math.hypot(538-x,417-y)>r+12);
  assert.ok(z<-980);
});
