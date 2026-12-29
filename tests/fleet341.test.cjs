'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
function fragment(start, end='\n}') {
  const i=source.indexOf(start), j=source.indexOf(end,i+start.length);
  assert.ok(i>=0 && j>i, start);
  return source.slice(i, j + (end==='\n}' ? 2 : 0));
}
const recorder = require('./mesh-recorder.cjs');
const {rim,strip,tray,pod}=new Function('ckCyl',[
  fragment('function keRim198('),fragment('function bnVents341('),
  fragment('function bnTray341('), fragment('function bnPod341('),
  source.split('\n').find(line=>line.startsWith('const f2Oct =')),
  'return {rim:keRim198,strip:bnVents341,tray:bnTray341,pod:bnPod341}'
].join('\n'))(()=>{});
test('Bantam rear bumper has seven 46 mm openings with folded edges at both settings',()=>{
  for(const fine of [false,true]){
    const mesh=recorder(),edge={},skin={};
    strip(mesh,0,skin,edge,fine);
    const n=fine?16:8,loops=mesh.loops();
    const holes=loops.filter(q=>q.length===n);
    assert.equal(holes.length,7);
    assert.equal(loops.length,8);
    const mid=ring=>ring.reduce((sum,p)=>sum+p[0],0)/n;
    holes.sort((a,b)=>mid(a)-mid(b));
    for(const [j,ring] of holes.entries()){
      const x=(j-3)*.108;
      assert.ok(Math.abs(mid(ring)-x)<1e-6);
      for(const v of ring)assert.ok(Math.abs(Math.hypot(v[0]-x,v[1]-.515)-.024)<1e-6);
      for(const {a,b,c,k,nr} of mesh.faces){
        if(k===skin)assert.ok(nr[2]<0);
        const side=(p,q)=>(q[0]-p[0])*(.515-p[1])-(q[1]-p[1])*(x-p[0]);
        const signs=[side(a,b),side(b,c),side(c,a)];
        assert.ok(Math.min(...signs)<0 && Math.max(...signs)>0);
      }
    }
  }
});
test('Bantam folded sump plate is closed around a single through slot',()=>{
  const mesh=recorder();
  tray(mesh,0,{},{});assert.deepEqual(mesh.loops(),[]);
  const v=new Set(mesh.faces.flatMap(({a,b,c})=>[a,b,c].map(q=>q.join(','))));
  // One connected component with a tunnel has Euler characteristic zero.
  assert.equal(v.size,mesh.faces.length/2);
  const middle=mesh.faces.filter(f=>[f.a,f.b,f.c].every(p=>Math.abs(p[0])<.062)&&Math.abs(f.nr[1])>1e-8);
  assert.ok(middle.length);
  assert.equal(middle.filter(f=>[f.a,f.b,f.c].some(p=>p[2]<=-.377)&&[f.a,f.b,f.c].some(p=>p[2]>=-.349)).length,0);
});
test('Bantam mirror glass shares the lip of each housing',()=>{
  for(const sd of [-1,1]){
    const mesh=recorder();
    pod(mesh,{},sd,0,.74,.83);
    assert.deepEqual(mesh.loops(),[]);
    const xs=mesh.faces.flatMap(({a,b,c})=>[a,b,c].map(v=>v[0]*sd));
    assert.equal(Math.round(1000*(Math.max(...xs)-Math.min(...xs))),141);
  }
});
test('Bantam wheels keep all five windows open with a deeper rear dish and four studs on a 101.6 mm circle',()=>{
  for(const sd of [-1,1])for(const rear of [false,true])for(const fine of [false,true]){
    const mesh=recorder(),paint={},xf=rear?.1055:.1005,rad=.1905;
    rim(mesh,(x,r,a)=>[sd*x,r*Math.sin(a),r*Math.cos(a)],xf,rad,null,30,xf+.011,{rim:paint},rear,false,fine,true);
    const rr=p=>Math.hypot(p[1],p[2]),loops=mesh.loops();
    const windows=loops.filter(q=>q.length===6&&q.every(p=>rr(p)>.067));
    assert.equal(windows.length,fine?0:5);
    // Project the actual triangles along the axle so a false dark
    // patch or a plate behind a window fails as well.
    function covered(r,a){
      const y=r*Math.cos(a),z=-r*Math.sin(a);
      const side=(p,q)=>(q[1]-p[1])*(z-p[2])-(q[2]-p[2])*(y-p[1]);
      return mesh.faces.some(({a,b,c})=>{
        const signs=[side(a,b),side(b,c),side(c,a)];
        return Math.min(...signs)>=-1e-10||Math.max(...signs)<=1e-10;
      });
    }
    for(let i=0;i<5;i++){
      assert.equal(covered(rad*.6,i*.4*Math.PI),false);
      assert.equal(covered(rad*.6,(i+.5)*.4*Math.PI),true);
    }
    const dish=Math.max(...mesh.faces.filter(f=>f.k===paint&&rr(f.a)<1e-6).map(f=>sd*f.a[0]));
    assert.ok(Math.abs(dish-xf+(rear?.034:.028))<1e-6);
    for(const pts of windows)assert.ok(pts.every(p=>rr(p)<.8*rad));
    assert.equal(loops.filter(q=>q.length===30&&q.every(p=>Math.abs(rr(p)-rad)<1e-7)).length,fine?2:1);
    const studs=mesh.faces.filter(f=>[f.a,f.b,f.c].some(p=>Math.abs(rr(p)-.0508)<1e-7));
    assert.equal(studs.length,24);
    for(const q of mesh.faces.filter(f=>f.k===paint))assert.ok(q.nr[0]*sd>0);
    assert.equal(mesh.faces.length,fine?848:390);
  }
});
