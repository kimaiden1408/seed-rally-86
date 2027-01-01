'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function span(first,last){
  const i=src.indexOf(first),j=src.indexOf(last,i+first.length);
  assert.ok(i>=0&&j>i,first);
  return src.slice(i,j);
}
const {luFairing411,guardGlass411,damage}=new Function('THREE','CarLights',[
  span('function luFairing411(','function luParts170('),
  'return {luFairing411,guardGlass411,damage:{',
  span('  breakLamp(rig, l, quiet) {','  // glass breaking up into bits'),
  '}};'
].join('\n'))({BufferAttribute:class{constructor(array,n){this.array=array;this.itemSize=n}}},{glowFor(){}});
function assembly(){
  const glass={
    pn:[3,4],faces:[],begin(){},end(){},
    tri(a,b,c){this.faces.push([a,b,c]);this.pn.push(0)},
    quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d)}
  };
  const D={luPanes171:['L','R']};
  const lamps=[-1,1].map(s=>{
    const light={p:[s*.554,.542,1.796]};
    luFairing411({glass,D,C:{white:[1,1,1]}},light,s,(x,y,z)=>[x*.001,y*.001,1.344-z*.001]);
    return light;
  });
  return {glass,D,lamps};
}
test('Lugger headlight covers are separate watertight parts outside the side windows',()=>{
  const {glass,D,lamps}=assembly();
  assert.deepEqual(D.luPanes171.slice(0,2),['L','R']);
  assert.ok(D.luPanes171.slice(2).every(p=>p==='lamp411'));
  assert.equal(glass.pn.length,D.luPanes171.length);
  assert.equal(lamps[0].guard411[0],2);
  assert.equal(lamps[0].guard411[1],lamps[1].guard411[0]);
  assert.equal(lamps[1].guard411[1],glass.pn.length);
  const key=p=>p.map(n=>Math.round(n*1e6)).join(',');
  for(const l of lamps){
    const [a,b]=l.guard411,edges=new Map();
    for(const tri of glass.faces.slice(a-2,b-2)){
      const v=tri.map(key);
      assert.equal(new Set(v).size,3);
      for(let j=0;j<3;j++){
        const p=v[j],q=v[(j+1)%3],id=[p,q].sort().join('/');
        if(!edges.has(id))edges.set(id,[]);
        edges.get(id).push(p<q?1:-1);
        assert.ok(tri[j][0]*l.p[0]>0);
      }
    }
    assert.ok(edges.size>100);
    for(const dirs of edges.values())assert.deepEqual(dirs.sort(),[-1,1]);
  }
});
test('Breaking one outer lamp only retracts its own guard and retains the glass shader',()=>{
  const {glass,lamps}=assembly();
  const n=glass.pn.length,calls=[];
  const position={count:n*3,setXYZ(i,...p){calls.push([i,...p])}};
  const g={attributes:{position},setAttribute(name,attr){this.attributes[name]=attr}};
  const material={defines:{BEFORE:1},onBeforeCompile(shader){shader.previous=true}};
  guardGlass411({geometry:g,material},lamps);
  const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
  material.onBeforeCompile(shader);
  assert.ok(shader.previous&&material.defines.BEFORE);
  assert.match(shader.vertexShader,/vGuard411=aGuard411/);
  assert.match(shader.fragmentShader,/mix\(diffuseColor\.a,0\.094,vGuard411\)/);
  const mark=g.attributes.aGuard411.array;
  assert.equal(mark.length,n*3);
  assert.ok(mark.every((v,i)=>i<6?v===0:v===1));
  const pane={m:{name:'GlassMesh'},g,gone:new Uint8Array(n),glass:true};
  const rig={dv:{M:[pane],ver:1}};
  for(const lamp of lamps.slice().reverse()){
    const [a,b]=lamp.guard411;
    calls.length=0;
    damage.breakLamp(rig,lamp,true);
    damage.breakLamp(rig,lamp,true);
    assert.equal(calls.length,(b-a)*3);
    calls.forEach((item,i)=>assert.deepEqual(item,[a*3+i,...lamp.p]));
    assert.ok(pane.gone.every((v,i)=>v===Number(i>=a)));
    assert.ok(pane.dirty&&position.needsUpdate);
    assert.equal(rig.dv.ver,-1);
  }
});
