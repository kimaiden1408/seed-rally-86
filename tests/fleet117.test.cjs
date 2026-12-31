'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const page=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function block(a,b){
  const i=page.indexOf(a),j=page.indexOf(b,i+a.length);
  assert.ok(i>=0 && j>i,a);
  return page.slice(i,j);
}
const {compact,gear,pipe,sink,panel,group,flame}=new Function('THREE',[
  block('function crewCompact117(', 'function crewGeo('),
  block('const CREW_GROUP =','const CREW_P0'),
  block('const MechParts = {','// Round 108. Longitudinal sections'),
  block('const ckSub =','// Euler rotation in three.js'),
  block('function ckFace106(','// A sink\'s triangles cut'),
  block('function ex36Frame(','// ---- what a car\'s exhaust is made'),
  block('function baySides106(','function coach106('),
  block('function panelColor117(','// ---- the car, as it has been hurt'),
  block('let _ex36FlameG =','function ex36Flame(at'),
  'return {compact:crewCompact117,gear:MechParts,pipe:ex36Run,sink:ckSink,panel:panelColor117,group:CREW_GROUP,flame:ex36FlameGeo};'
].join('\n'))({
  BufferGeometry:class {
    attributes={};
    setAttribute(k,v){this.attributes[k]=v;}
    setIndex(ix){this.index=ix;}
  },
  Float32BufferAttribute:class {constructor(a){this.array=new Float32Array(a);}},
  MeshBasicMaterial:class {}
});

test('both crew levels discard unused samples and preserve seams on different bones',()=>{
  const g={p:[],r:[],c:[],si:[],sw:[],pt:[],c2:[],c3:[],ix:[0,2,3, 0,1,3, 0,4,3]};
  for(const [i,x] of [0,1,0,2,0,10].entries()){
    g.p.push(x,i===3?1:0,0);g.r.push(i);
    g.si.push(i===4?2:1,0,0,0);g.sw.push(1,0,0,0);
    g.pt.push(i,i,i,i);
    for(const k of ['c','c2','c3'])g[k].push(i,i,i);
  }
  compact(g);
  assert.deepEqual(g.ix,[0,1,2,0,3,2]);
  assert.deepEqual(g.r,[0,1,3,4]);
  assert.equal(g.si[12],2);
  for(const k of ['p','c','c2','c3'])assert.equal(g[k].length,12);
  for(const k of ['pt','si','sw'])assert.equal(g[k].length,16);
  assert.equal(g.pt[8],3);
  const copy=structuredClone(g);
  compact(g);
  assert.deepEqual(g,copy);
  for(let i=0;i<=18;i++)assert.equal(group(i),i===18?1:0);
});

test('crew compaction follows the uploaded precision while retaining moving seams',()=>{
  const g={p:[],r:[],c:[],si:[],sw:[],pt:[],c2:[],c3:[],ix:[0,1,2, 0,2,3, 0,2,4, 0,2,5]};
  // 12 nm at the column is less than one float step. The last
  // point has the same position but moves with different weights.
  for(const [i,y] of [.977,.977000012,1.02,.97700012,.977,.977].entries()){
    g.p.push(i===2?.33:.30,y,.245);
    g.si.push(1,2,0,0);
    const w=i===4?.500000001:i===5?.51:.5;
    g.sw.push(w,1-w,0,0);
    g.pt.push(i,i,i,i);
    g.r.push(i);
    for(const k of ['c','c2','c3'])g[k].push(i,i,i);
  }
  assert.equal(Math.fround(g.p[1]),Math.fround(g.p[4]));
  compact(g);
  assert.deepEqual(g.r,[0,2,3,5]);
  assert.deepEqual(g.ix,[0,1,2,0,1,3]);
});

test('vertical, parallel and near-parallel running gear sections remain round at any spin',()=>{
  const {basis:b}=gear.scratch117();
  const dot=(a,c)=>a[0]*c[0]+a[1]*c[1]+a[2]*c[2];
  for(const axis of [[0,1,0],[0,-1,0],[1,0,0],[0,0,1],[1e-8,1,1e-9],[.6,0,.8]]){
    for(const ref of [[0,1,0],[1,0,0],axis])for(const angle of [0,.84,Math.PI]){
      gear.across117(b,...axis,ref,angle);
      const x=b.slice(0,3),y=b.slice(3);
      for(const t of [dot(x,x)-1,dot(y,y)-1,dot(x,y),dot(x,axis),dot(y,axis)])assert.ok(Math.abs(t)<1e-10);
    }
  }
});

test('a bay elbow has contiguous, consistently wound sections and respects a parent part',()=>{
  for(const nested of [false,true]){
    const s=sink('BodyMesh');
    s.group='bay';
    if(nested)s.begin('assembly',null,false,true);
    pipe(s,[[0,0,0],[0,.19,0],[.12,.21,-.03],[.13,.12,-.06]],.026,[.4,.4,.4],7,true,true);
    if(nested)s.end();
    assert.equal(s.parts.length,nested?1:5);
    assert.equal(s.parts[0].start,0);
    assert.equal(s.parts.at(-1).end,s.p.length/9);
    for(const [i,q] of s.parts.entries()){
      assert.equal(q.group,'bay');
      if(i)assert.equal(q.start,s.parts[i-1].end);
    }
    const edges=new Map();
    for(let j=0;j<s.p.length;j+=9){
      const vs=[0,3,6].map(k=>s.p.slice(j+k,j+k+3).join(','));
      for(let k=0;k<3;k++){
        const a=vs[k],b=vs[(k+1)%3],key=a<b?a+' '+b:b+' '+a;
        edges.set(key,(edges.get(key)||0)+(a<b?1:-1));
      }
    }
    assert.ok(edges.size);
    for(const count of edges.values())assert.equal(count,0,"nested "+nested);
  }
});

test('door cards and loose fittings retain their colours after lifting',()=>{
  assert.equal(panel({normalized:true,array:new Uint16Array([155,32767])},1),32767/65535);
  assert.equal(panel({normalized:true,array:new Uint8Array([204])},0),.8);
  assert.equal(panel({array:new Float32Array([1.25])},0),1.25);
});

test('shared flame geometry has one indexed tip and no collapsed triangles',()=>{
  const f=flame();
  assert.equal(f,flame());
  for(const g of [f.core,f.out]){
    const p=g.attributes.position.array;
    assert.equal(p.length,91*3);
    assert.equal(g.attributes.color.array.length,p.length);
    assert.equal(g.index.length,170*3);
    assert.equal(new Set(g.index).size,91);
    for(let j=0;j<g.index.length;j+=3){
      const [a,b,c]=g.index.slice(j,j+3).map(k=>3*k);
      const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
      const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
      assert.ok(Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)>1e-9);
    }
  }
});

test('fleet baselines keep every WRC view and compare consistently by quality level',()=>{
  const compare=require('../tools/compare-models.cjs');
  const fleet=require('../src/round117/fleet.json');
  const wrc=require('../src/round117/wrc.json');
  assert.equal(fleet.length,54);
  assert.equal(wrc.length,8);
  assert.deepEqual(wrc.map(x=>x.id),fleet.filter(x=>x.cls==='WRC').map(x=>x.id));
  for(const x of wrc){
    assert.equal(x.landmarks.length,30);
    assert.ok(x.landmarks.every(m=>m.ok&&m.source));
    assert.ok(fs.existsSync(path.join(__dirname,'../src/round117',x.id+'.jpg')));
  }
  for(const mode of ['high','low','night']){
    const rows=fleet.map(x=>({id:x.id,...x[mode],render:x[mode],shell:x[mode]}));
    for(const {id,...delta} of compare(rows,mode,'117')){
      assert.ok(Object.values(delta).every(d=>d===0),id);
    }
    const old=fleet.map(x=>({id:x.id,...x.before[mode],render:x.before[mode],shell:x.before[mode]}));
    for(const d of compare(old,mode,117)){
      assert.equal(d.calls,2,d.id);
      assert.equal(d.exterior,0,d.id);
      assert.equal(d.boundaryEdges,0,d.id);
    }
  }
  assert.throws(()=>compare([],'high','118'),/baseline/);
});
