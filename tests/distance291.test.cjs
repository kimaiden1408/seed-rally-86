'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const {readFileSync} = require('node:fs');
const THREE = require('../vendor/three.r128.min.js');
const src = readFileSync(path.join(__dirname, '..', 'index.html'),'utf8');
const extract = key => {
  const a=src.indexOf('function '+key+'(');
  assert.notEqual(a,-1);
  return src.slice(a,src.indexOf('\n}',a)+2);
};
const {distance291,select150,sector150}=new Function('THREE',
  ['distance291','select150','sector150'].map(extract).join('\n')+
  '\nconst eye150=new THREE.Vector3();return {distance291,select150,sector150}')(THREE);

function stream(x,bone,kind,collapsed=false){
  const g=new THREE.BufferGeometry();
  const v=[x,0,0,x,collapsed ? .005 : .2,0,x,0,.2];
  g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute([bone,0,0,0,bone,0,0,0,bone,0,0,0],4));
  g.setIndex([0,1,2]);
  g.userData.gb={parts:[{start:0,end:1,kind}]};
  return g;
}
function sample(trim,glass){
  const full=[stream(.1,0,'shell'),trim,stream(.12,0,'seat',true),glass];
  const src=full.map(g=>g.clone()),far=full.slice(0,3).map(g=>g.clone());
  const q={full,src,far,bits:new Uint32Array([0xffffffff,0xffffffff,0xffffffff])};
  distance291(q,50);return q;
}
test('the distance mesh joins the glass to its frame, preserving independent pivots and source coordinates',()=>{
  const q=sample(stream(.091,2,'wheel'),stream(.109,0,'glass'));
  assert.deepEqual(q.far[0].attributes.position.array,q.paneLow.attributes.position.array);
  assert.deepEqual(q.far[1].attributes.position.array,q.full[1].attributes.position.array);
  assert.notDeepEqual(q.far[0].attributes.position.array,q.full[0].attributes.position.array);
  for(let i=0;i<4;i++){
    assert.deepEqual(q.src[i].attributes.position.array,q.full[i].attributes.position.array);
    assert.deepEqual([...q.full[i].index.array],[0,1,2]);
  }
  for(let i=0;i<32;i++){
    select150(q,i);
    assert.deepEqual(q.far.map(g=>g.drawRange.count),[3,3,0]);
    assert.equal(q.paneLow.drawRange.count,3);
  }
});
test('the painted layer keeps its offset, while a collapsed pane submits no faces',()=>{
  const q=sample(stream(.102,0,'door paint'),stream(.108,0,'glass',true));
  assert.equal(q.far[1].attributes.position.getX(0),Math.fround(.102));
  assert.equal(q.paneLow.drawRange.count,0);
  assert.notEqual(q.far[0].attributes.position.getX(0),q.far[1].attributes.position.getX(0));
});
test('distance selection accounts for truck size, active crew, elevation and zoom',()=>{
  const body=new THREE.Group(),cam=new THREE.PerspectiveCamera(60,16/9,.1,300);
  const crewRig={mesh:{visible:false},low:{visible:false}},rig={body,crewRig,id:'lugger_18'};
  const sample=(y,z)=>{cam.position.set(0,y,z);cam.updateMatrixWorld();return sector150({rig},cam,720)};
  assert.equal(sample(2,49),0);
  assert.equal(sample(2,18),-1);
  assert.equal(sample(18,49),-1);
  rig.id='caisson_6x6';
  assert.equal(sample(2,49),-1);
  assert.equal(sample(2,100),0);
  crewRig.low.visible=true;
  assert.equal(sample(2,100),-1);
  rig.formula=true;
  assert.equal(sample(2,100),0);
  cam.zoom=3;cam.updateProjectionMatrix();
  assert.equal(sample(2,100),-1);
});

test('a van jamb stays fixed, with the return and inside trim assigned to the moving door',()=>{
  const statement=src.match(/const ckArea2 = .*?; \};/);
  assert.ok(statement);
  const build=new Function('THREE',statement[0]+'\n'+extract('ckDoorCap')+'\nreturn ckDoorCap')(THREE);
  const J={x:.79,y0:.63,th:.045}, triangles=[],pn=[];
  let tag=0,part='shell';
  const sink={pn,begin(k){part=k;},end(){},tri(a,b,c){triangles.push([part,a,b,c]);pn.push(tag||0);},
    quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d);}};
  build(sink,[[-.99,.22],[.99,.22],[.96,1.34],[-.96,1.34]],-2.56,J,[1,1,1],5,k=>tag=k);
  assert.equal(tag,null);
  assert.equal(J.top,1.34);
  const inner=triangles.filter(t=>t[0]==='lining');
  assert.equal(inner.length,2);
  assert.ok(triangles.every((t,i)=>t[0]!=='lining'||pn[i]===5));
  assert.ok(triangles.some((t,i)=>pn[i]===0&&t.slice(1).some(p=>p[2]>-2.5)));
  assert.ok(triangles.some((t,i)=>pn[i]===5&&t[0]==='shell'&&t.slice(1).every(p=>p[2]===-2.56)));
});
test('broad graphics ride above the distant shell without pulling the body outwards',()=>{
  for(const side of [1,-1]){
    const panels=stream(side*.1,0,'shell'),field=stream(side*.11,0,'wing stripe');
    panels.setAttribute('position',new THREE.Float32BufferAttribute([
      ...panels.attributes.position.array,...field.attributes.position.array
    ],3));
    panels.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(new Uint16Array(24),4));
    panels.setIndex([0,1,2,3,4,5]);
    panels.userData.gb.parts.push({start:1,end:2,kind:'wing stripe',followSkin297:true});
    const full=[panels,stream(-.51,1,'wheel'),stream(.25,0,'seat'),stream(side*.1,0,'glass')];
    const q={rig:{id:'pavane_2s'},full,src:full.map(g=>g.clone()),
      far:full.slice(0,3).map(g=>g.clone()),bits:new Uint32Array(4).fill(0xffffffff)};
    distance291(q,74);
    const view=q.far[0].attributes.position;
    assert.equal(view.getX(0),Math.fround(side*.1));
    assert.ok(Math.abs(view.getX(3)-view.getX(0)-side*.0034)<1e-7);
    assert.equal(panels.attributes.position.getX(3),Math.fround(side*.11));
    assert.deepEqual([...q.bits],Array(4).fill(0xffffffff));
  }
});

test('Katana Evo retains the original wheel vertices while reducing the rest of the body',()=>{
  for(const bone of [0,1,2,3,4,5]){
    const wheel=bone>=1&&bone<=4;
    const full=[stream(.4,bone,wheel?'tyre':'shell',true),stream(.1,0,'mirror'),
      stream(.12,0,'seat',true),stream(.42,0,'glass')];
    const src=full.map(g=>g.clone()),far=full.slice(0,3).map(g=>g.clone());
    const q={full,src,far,rig:{id:'katana_evo'},bits:new Uint32Array(3).fill(0xffffffff)};
    distance291(q,96);
    assert.equal(q.bits[0],wheel?0xffffffff:0);
    if(wheel)assert.deepEqual(q.far[0].attributes.position.array,q.full[0].attributes.position.array);
    assert.deepEqual(q.full[0].attributes.position.array,q.src[0].attributes.position.array);
    assert.equal(q.bits[2],0);
  }
});
