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
  // A fitted car already has wheels. Dedicated builders keep that casting
  // while coach106 supplies a new one for cars such as the RS200.
  const base=Object.freeze({rim:Object.freeze(['spokes',8,'#d8b04a']),
    aero:Object.freeze([Object.freeze(['f2Openings',
    Object.freeze({items:[{x:0}]})])]),lamps:Object.freeze({}),livery:Object.freeze({})});
  const retained=new Set(['avocet_16t','siskin_16t','dunlin_16t','jacana_16t','pipit_16t',
    'ouzel_16t','xebec_24v','lugger_18','tartane_16v','pinnace_20']);
  const ids=new Set();
  for (const item of references) {
    const {id,ref,source,before}=item;
    assert.ok(!ids.has(id) && ref && source.startsWith('https://') && before>0);
    ids.add(id);
    if (id==='ballista_v10') continue; // dedicated single-seater builder
    const D=coach106(id,base);
    assert.notEqual(D,base,id);
    assert.notEqual(D.aero,base.aero);
    assert.equal(D.rim===base.rim,retained.has(id),id);
    assert.ok(Number.isInteger(D.rim[1]) && D.rim[1]>=4);
    if(id==='ardent_5t'){
      assert.deepEqual(D.rim,['s1five',5,'#f1eee2']);
      assert.deepEqual(D.lamps.front,['rect',2,.638,.174,.128,.607]);
      assert.deepEqual(D.lamps.rear,['pair',.747,.139,.217]);
    }
    if(id==='bantam_6x'){
      assert.deepEqual(D.rim,['dish',6,'#f3f1e9']);
      assert.deepEqual(D.lamps.front,['rect',2,.627,.217,.147,.548]);
      assert.deepEqual(D.lamps.rear,['pair',.668,.213,.142]);
    }
    if(id==='halberd_x4'){
      assert.deepEqual(D.rim,['rsfive',5,'#b5b5ae']);
      assert.deepEqual(D.lamps.front,['round',2,.608,.0895,0,.551]);
      assert.deepEqual(D.lamps.rear,['pair',.716,.413,.143]);
    }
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
