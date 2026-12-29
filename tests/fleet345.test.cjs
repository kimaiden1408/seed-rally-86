'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const THREE=require('../vendor/three.r128.min.js');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function snippet(a,b){
  const i=source.indexOf(a),j=source.indexOf(b,i+1);
  assert.ok(i>0&&j>i,a);
  return source.slice(i,j);
}
const fixture=new Function('THREE',[
  "const skyReflMat=v=>v,lsGet=(k,v)=>v,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);",
  snippet('function compact150(g) {','// Only use a mask'),
  snippet('const WV_FL =','function wvTex('),
  snippet('const WheelViz = {','const Debris = {'),
  'return {wvSection,wvTyreGeo,wvRimGeo,WheelViz,looseWheel345};'
].join('\n'))(THREE);

const shape={sec:.235,Bw:.2032,tw:.207,rb:.2159,R0:.3099,td:.007,cd:.002,fam:'tarmac',N:48};
function clean(g){
  const n=g.attributes.position.count;
  for(const a of Object.values(g.attributes)){
    assert.equal(a.count,n);
    assert.ok(a.array.every(Number.isFinite));
  }
  assert.ok(g.index.array.every(i=>i<n));
  const A=new THREE.Vector3(),B=A.clone(),C=A.clone(),p=g.attributes.position;
  for(let i=0;i<g.index.count;i+=3){
    A.fromBufferAttribute(p,g.index.getX(i));
    B.fromBufferAttribute(p,g.index.getX(i+1));
    C.fromBufferAttribute(p,g.index.getX(i+2));
    assert.ok(B.sub(A).cross(C.sub(A)).lengthSq()>1e-20,'zero-area face '+i/3);
  }
}

test('Rally tyre sections keep the specified width and allow short sidewalls',()=>{
  for(const d of [shape,{...shape,sec:.205,Bw:.1778,tw:.186},
    {...shape,Bw:.19,tw:.225,rb:.25,R0:.30,td:.0125,cd:.007}]){
    const {P}=fixture.wvSection(d);
    assert.equal(Math.max(...P.map(p=>p.x)),d.sec/2);
    for(let i=1;i<P.length;i++)assert.ok(P[i].r>P[i-1].r,'wall folded back');
    const g=fixture.wvTyreGeo(d);
    clean(g);
    g.computeBoundingBox();
    const box=g.boundingBox;
    assert.ok(Math.abs(box.max.x-box.min.x-d.sec)<1e-6);
  }
});

test('The tread is seated in the polygonal carcass and carries the specified number of studs',()=>{
  for(const N of [32,48])for(const [fam,studs] of [['tarmac',0],['gravel',0],['snow',380],['stud',234]]){
    const d={...shape,N,fam,studs,sh:fam==='snow'?.006:.002,td:fam==='snow'?.013:.009};
    const g=fixture.wvTyreGeo(d),p=g.attributes.position,t=g.attributes.aT,b=g.attributes.aB;
    clean(g);
    const profile=fixture.wvSection(d).P.slice().reverse();
    const step=2*Math.PI/N;
    let pins=0,seats=0;
    for(let i=0;i<p.count;i++){
      if(t.getX(i)===3)pins++;
      if(t.getX(i)!==2||b.getX(i)!==0)continue;
      const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i);
      let j=1;
      while(profile[j].x<x)j++;
      const a=profile[j-1],c=profile[j];
      const r=a.r+(x-a.x)*(c.r-a.r)/(c.x-a.x);
      const angle=Math.atan2(y,z),mid=step*(Math.floor(angle/step)+.5);
      const depth=r*Math.cos(step*.5)/Math.cos(angle-mid)-Math.hypot(y,z);
      assert.ok(depth>.0001&&depth<.002,fam+' seat '+depth);
      seats++;
    }
    assert.equal(pins,20*studs);
    assert.ok(seats>1000);
  }
});

test('A detached tyre keeps its sidewall in use across cache eviction',()=>{
  const c=fixture.WheelViz;
  c.tex.clear();c.geo.clear();
  let releases=0;
  const mk=()=>({dispose(){releases++}});
  const held=mk();
  c.tex.set('active',held);
  c.hold345(held,1);c.hold345(held,1);
  for(let i=0;i<10;i++){c.tex.set(i,mk());c.geo.set(i,mk())}
  c.reuse345(c.tex,2);
  c.trim345();
  assert.equal(c.tex.size,4);
  assert.equal(c.geo.size,8);
  assert.ok(c.tex.has(2)&&c.tex.has('active'));
  assert.equal(releases,9);
  c.hold345(held,-1);c.tex.set('next',mk());c.trim345();
  assert.ok(c.tex.has('active'));
  c.hold345(held,-1);c.tex.set('other',mk());c.trim345();
  assert.equal(c.tex.has('active'),false);
  c.tex.clear();c.geo.clear();
});

test('The six-wheeler releases both twins with the correct beam spacing and rotation',()=>{
  const pos=[],skin=[],colour=[],parts=[];
  for(const [bone,d] of [[3,.72],[7,-.72],[4,.72]]){
    const start=pos.length/9;
    for(const x of [-.16,.16]){
      for(const [h,z] of [[.1,0],[-.4,.2],[.45,.3]]){
        pos.push(1+x,.5+h,-2+d+z);skin.push(bone,0,0,0);colour.push(.2,.3,.4);
      }
    }
    parts.push({start,end:start+2,group:'wheel',kind:'tyre'});
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colour,3));
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(skin,4));
  g.userData.gb={parts};
  const w=new THREE.Bone(),w2=new THREE.Bone(),beam=new THREE.Bone();
  const hub345={x:1,y:.5,z:-2},W={w,w2,beam,hub345,td:.72};
  w.position.z=W.td;w2.position.z=-W.td;
  w.rotation.x=.24;w2.rotation.x=.72;beam.rotation.x=-.04;
  w.scale.setScalar(.001);w2.scale.setScalar(.001);
  const rig={buffers150:{src:[g]},wheels:[null,null,W]};
  const mesh=fixture.looseWheel345(rig,2);
  clean(mesh.geometry);
  const p=mesh.geometry.attributes.position,ix=mesh.geometry.index;
  assert.equal(ix.count,12);
  for(let j=0;j<ix.count;j++){
    const wheel=j<6?w:w2;
    const want=new THREE.Vector3().fromArray(pos,j*3);
    want.sub(new THREE.Vector3(1,.5,-2+wheel.position.z));
    want.applyQuaternion(wheel.quaternion).add(wheel.position).applyQuaternion(beam.quaternion);
    const got=new THREE.Vector3().fromBufferAttribute(p,ix.getX(j));
    assert.ok(want.distanceTo(got)<1e-6);
  }
});

test('A thrown rim retains a local dent without modifying any other wheel using the same mesh',()=>{
  const geo=fixture.wvRimGeo({...shape,style:'spokes',ns:5,nuts:4,
    col:new THREE.Color('#cececc'),xh:.034,hubR:.065});
  const {position:p,aR}=geo.attributes,before=p.array.slice();
  const X={rm:{geometry:geo},uR:{uRd:{value:new THREE.Vector4(.018,0,.004,1)},uRw:{value:new THREE.Vector4(.112,0,0,0)}},deb:true,sd:1};
  const m=fixture.WheelViz.piece(X,false);
  const after=m.geometry.attributes.position;
  let count=0;
  for(let j=0;j<p.count;j++){
    const moved=Math.hypot(after.getX(j)-p.getX(j),after.getY(j)-p.getY(j),after.getZ(j)-p.getZ(j));
    if(moved>1e-5){
      assert.equal(aR.getX(j),1);
      count++;
    }
  }
  assert.ok(count>0);
  assert.deepEqual(p.array,before);
  assert.ok(!m.geometry.attributes.aR&&!m.geometry.attributes.aSh);
  assert.ok(geo.attributes.aR&&geo.attributes.aSh);
});
