'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const references = require('../src/round106/reference.json');
function section(a,b) {
  const i = html.indexOf(a), j = html.indexOf(b,i+1);
  assert.ok(i>=0 && j>i,a);
  return html.slice(i,j);
}
const {coach106,ckFloor106,ckFace106,baySides106} = new Function(
  section('const KIT136 =','function kitStyle136(')+
  section('function baySides106(', '// The grille panels')+
  section('function ckFace106(', 'function ckSink(')+
  section('function ckFloor106(', '// A transverse engine')+
  'return {coach106,ckFloor106,ckFace106,baySides106};')();

test('each reviewed car maps to one reference and leaves cached factory data untouched',()=>{
  const base=Object.freeze({aero:Object.freeze([Object.freeze(['f2Openings',
    Object.freeze({items:[{x:0}]})])]),lamps:Object.freeze({}),livery:Object.freeze({})});
  const ids=new Set();
  for (const item of references) {
    const {id,ref,source,before}=item;
    assert.ok(!ids.has(id) && ref && source.startsWith('https://') && before>0);
    ids.add(id);
    if (id==='ballista_v10') continue; // dedicated single-seater builder
    const D=coach106(id,base);
    assert.notEqual(D,base,id);
    assert.notEqual(D.aero,base.aero);
    assert.ok(Number.isInteger(D.rim[1]) && D.rim[1]>=4);
    assert.deepEqual(D,coach106(id,base));
  }
  assert.equal(ids.size,54);
  assert.equal(coach106('custom-build',base),base);
});
test('floor apertures remap non-contiguous cuts, materials, panel IDs, skin weights and bumper covers',()=>{
  const s={floorCut:new Set([5,1,2,7]),parts:[{start:0,end:4},{start:4,end:8},{start:8,end:9}]};
  const stream=(n,w)=>Array.from({length:n*w},(_,i)=>Math.floor(i/w));
  const streams={p:9,c:9,b:3,pn:1,d:12,g:12};
  for(const [k,w] of Object.entries(streams)) s[k]=stream(9,w);
  const cov=stream(7,1);
  ckFloor106(s,cov);
  for(const [k,w] of Object.entries(streams))
    assert.deepEqual(s[k],[0,3,4,6,8].flatMap(i=>Array(w).fill(i)),k);
  assert.deepEqual(cov,[0,3,4,6]);
  assert.deepEqual(s.parts,[{start:0,end:2},{start:2,end:4},{start:4,end:5}]);
  ckFloor106(s,cov);
  assert.deepEqual(cov,[0,3,4,6]);
});
test('geometry precision and cylinder resolution follow purpose',()=>{
  assert.ok(!ckFace106([1,0,0],[1+1e-10,0,0],[0,1,0]));
  assert.ok(ckFace106([0,0,0],[0.001,0,0],[0,0.001,0]));
  assert.equal(baySides106({group:'bay'},0.01,8),4);
  assert.equal(baySides106({group:'wheel'},0.01,8),8);
});
