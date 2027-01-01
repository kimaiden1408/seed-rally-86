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
  section('const f2Oct =','\n'),section('const f2Ring =','\n'),
  section('function clipConvex(', 'const LAMP_K ='),
  section('const LAMP_KIND =','\n'),
  section('const TURN_WINDOWS380=','function circuitMap379('),
  section('function lampSegments(', 'function lensBoundary394('),
  section('function lamp37Faces(', 'const lamp37Big =')
].join('\n');
// Assemble the production body, turn windows and retractors in a small fixture.
const make=new Function('night',geometry+'\n'+[
 section('const ckArea2 =','\n'),
 section('const cv3 = {','\n};')+'\n};',
 ...['ckSub','ckCross','ckDot'].map(n=>section('const '+n+' =',';')+';'),
 ...['ckFace106','ckRot','ckBox','ckCyl','baySides106','ckSink','worksMark303'].map(n=>section('function '+n+'(','\n}')+'\n}'),
 section('const xeMix165=', 'function xeRim165('),
 section('function rim410(', 'function xeGauges167('),
 section('function f2BendAt(', '// a bend moved'),
 section('function dome408(', 'function quarterLamp408('),
 section('function profileRim409(', 'function feParts190('),
 'const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));',
 'const THREE={Bone:class {constructor(){this.position={set(){}};this.rotation={}}}};',
 `const C={base:[.8,.8,.8],band:[.1,.6,.2],pin:[.6,.1,.1],white:[1,1,1]},
 body=ckSink('BodyMesh'),trim=ckSink('TrimMesh'),glass=ckSink('GlassMesh'),D={},a=1.2862;
 const hoodP={n:1},rearP={n:2},doors=[{id:'doorFL',n:3,sd:1},{id:'doorFR',n:4,sd:-1}],lamps=[];
 xeHull165({body,glass,D,C,a,hoodP,rearP,doors});
 const c={body,trim,glass,C,D,axles:[[a]],base115:13,extras115:[],night,lamps,
   shellTop(x,z){return xeWing410(D.xeSections,1000*x,1000*(a-z))*.001},
   addLamp(kind,p,n,r,w,h,o){lamps.push({kind,p,n,r,w,h,...o})}};
 xeParts165(c,[hoodP,rearP,...doors],39);
 const rig={lamps,pods:c.pods};
 turnWindows380(rig,39);
 const segs=lampSegments(lamps);
 signalCells380(rig,segs);
 return {D,body,glass,rig,lamps,segs};`
].join('\n'));
const day=make(false),night=make(true);
test('Xebec retains both clamshells, two pivoting headlamps and separate night fittings',()=>{
 for(const {D,body,rig,lamps}of[day,night]){
  assert.ok(body.p.every(Number.isFinite));
  assert.ok(body.c.every(Number.isFinite));
  assert.equal(rig.pods.lamps.length,2);
  assert.equal(rig.park391,true);
  for(const {light}of rig.pods.lamps){
    assert.equal(light.panel155,1);
    assert.equal(light.kind,'head');
    assert.ok(light.dome408.rise>.009);
    assert.ok(Math.abs(Math.abs(light.p[0])-.56)<1e-6);
  }
  for(const l of lamps){
    assert.equal(l.panel155,l.p[2]>0?1:2);
    assert.ok(l.bend||l.dome408||l.skin380,l.kind);
  }
  for(const tag of ['roofLip','deckSpoiler','flap','air intake','mirrorL','mirrorR']){
    assert.ok(body.parts.some(p=>p.tag===tag),tag);
  }
  for(const p of body.parts)if(['deck airfoil','louvre','louvre end','tail bezel'].includes(p.kind)){
    assert.ok(body.pn.slice(p.start,p.end).every(q=>q===2));
  }
  assert.equal(D.xeSections.at(-1).pts[8][2],2830);
 }
 assert.equal(day.lamps.length,12);
 assert.equal(night.lamps.length,18);
 assert.deepEqual(night.lamps.filter(l=>l.kind==='fog').map(l=>l.fitting155),['bumperF','bumperF']);
 assert.equal(night.lamps.filter(l=>l.kind==='aux'&&l.fitting155==='lightPod').length,4);
});
test('Xebec shares one circular cover between the tail, the reflector and a turn bulb',()=>{
 for(const {segs,lamps}of[day,night]){
  const tail=lamps.filter(l=>l.kind==='tail');
  assert.equal(tail.length,2);
  for(const l of tail){
    const cells=segs.filter(s=>s.l===l);
    assert.deepEqual([...new Set(cells.map(s=>s.g))].sort((a,b)=>a-b),[3,7,l.p[0]>0?10:11]);
    assert.ok(cells.some(s=>s.cell==='tref'&&s.g===7));
    assert.ok(l.bend.d.flat().every(Number.isFinite));
  }
  for(const g of [10,11])assert.equal(new Set(segs.filter(s=>s.g===g).map(s=>s.l)).size,3);
 }
});
