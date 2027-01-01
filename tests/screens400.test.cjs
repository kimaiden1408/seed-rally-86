'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function source(start,end){
  const a=html.indexOf(start),b=html.indexOf(end,a+start.length);
  assert.ok(a>0&&b>a,start);
  return html.slice(a,b);
}
const {windscreen400,windowPrint400}=Function(
  'const ckLerp=(a,b,t)=>a+(b-a)*t;'+
  source('function ckFace106(', 'function ckSink(')+
  source('function windowPrint400(', 'function stRoof262(')+
  'return {windscreen400,windowPrint400}')();
const {wiperPads400,plan115,fit115,pose115}=Function('THREE','ckCyl','ckBox',
  source('const wiperSpec115=', 'function ckBox(')+
  'return {wiperPads400,plan115,fit115,pose115}')(THREE,()=>{},()=>{});
const info={yBase:.9,zBase:.82,yTop:1.28,zTop:.23,wBase:1.36,wTop:1.11};
function makePane(count=10,rows=5){
  const p=[],faces=[],glass={p,tri(a,b,c){p.push(...a,...b,...c);faces.push([a,b,c])}};
  const st=[.82,.802,.741,.735,.69,.63,.564,.37,.292,.23];
  const X=[.19,.369,.54,.559,.68,.66,.62,.602,.56,.55];
  const prof=st.map((z,i)=>{
    const t=(.82-z)/.59,y=.9+.38*t+.065*t*(1-t),side=Math.max(0,(.69-z)/.46);
    const q=i<4?.9-.014*(X[i]-.19)/.49:.886+.37*side+.05*side*(1-side);
    return {9:[X[i],q],10:[.19,y]};
  });
  windscreen400(glass,0,st,prof,.82,.69,.23,count,rows);
  glass.screen400=[0,p.length];
  return {st,prof,faces,glass};
}
const point=p=>p.map(v=>v.toFixed(7)).join('/');
test('uneven screen and pillar stations leave exactly the original perimeter',()=>{
  for(const [n,m]of [[8,5],[10,5],[10,6],[12,5]]){
    const {st,prof,faces}=makePane(n,m);
    const E=new Map(),actual=new Set();
    for(const [a,b,c]of faces){
      const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),C=new THREE.Vector3(...c);
      const normal=B.sub(A).cross(C.sub(A));
      assert.ok(normal.y>0&&normal.z>0);
      for(const [u,v]of [[a,b],[b,c],[c,a]]){
        const k=point(u)+'|'+point(v);
        assert.ok(!E.has(k));E.set(k,point(v)+'|'+point(u));
      }
    }
    for(const [k,other]of E)if(!E.has(other))actual.add(k);
    const edge=st.map((z,i)=>[...prof[i][9],z]);
    edge.push([...prof[prof.length-1][10],.23]);
    const left=edge.map(([x,y,z])=>[-x,y,z]).reverse();
    const ring=edge.concat(left);
    assert.equal(actual.size,ring.length);
    for(let i=0;i<ring.length;i++){
      assert.ok(actual.has(point(ring[i])+'|'+point(ring[(i+1)%ring.length])));
    }
  }
});
test('the two parking directions share the same crank and blade transforms',()=>{
  const names=Object.keys(wiperPads400);
  assert.equal(names.length,10);
  const {glass}=makePane();
  for(const id of names){
    const expected=(id==='tasman_6r'||id==='bantam_6x')?-1:1;
    const arms=plan115(id,{},info,glass.p);
    assert.equal(arms.length,2);
    for(const [i,w]of arms.entries()){
      const [x,y,z,,,,,,r,d,h=24]=wiperPads400[id][i];
      assert.equal(w.sx,expected,id);
      assert.equal(w.mir,expected<0,id);
      fit115({bone:0},w,5,8,[],true);
      for(let step=0;step<=32;step++){
        const phase=step/32;
        pose115(w,phase);
        const arm=w.nodes[0],N=new THREE.Vector3(0,w.cs,w.sn);
        assert.ok(arm.position.distanceTo(new THREE.Vector3(x,y,z).addScaledVector(N,h).multiplyScalar(.001))<1e-6,id);
        const angle=w.sweep*phase-w.park;
        for(let j=0;j<4;j++){
          const P=w.nodes[j+1].position;
          const r=w.inner+j*w.len/4,dx=-w.sx*Math.cos(angle),ds=w.sg*Math.sin(angle);
          assert.ok(Math.abs(P.x-w.p0[0]-dx*r-ds*w.crank)<1e-6,id);
          const v=(P.y-w.p0[1])*w.sn-(P.z-w.p0[2])*w.cs;
          assert.ok(Math.abs(v-ds*r+dx*w.crank)<1e-6,id);
        }
      }
    }
  }
});
test('screen bands and overlapping strokes follow the inside of the pane',()=>{
  const {glass,faces}=makePane(),attach=windowPrint400(glass,info);
  const dy=info.yTop-info.yBase,dz=info.zBase-info.zTop,l=Math.hypot(dy,dz);
  const up=new THREE.Vector3(0,dz/l,dy/l);
  const cells=faces.map(tri=>new THREE.Triangle(...tri.map(p=>new THREE.Vector3(...p))));
  const q=(x,z)=>[x,info.yTop-dy/dz*(z-info.zTop),z];
  const rectangle=(a,b,c,d)=>{
    const A=q(a,c),B=q(a,d),C=q(b,d),D=q(b,c);
    return [...A,...B,...C,...A,...C,...D];
  };
  for(const [kind,depth,triangles] of [
    ['screen strip',.00118,rectangle(-.65,.65,.25,.35)],
    ['team lettering',.00049,[...rectangle(-.11,-.08,.26,.34),...rectangle(-.11,.09,.26,.28)]]
  ]){
    const p=[...Array(9).fill(9),...triangles],count=p.length/9;
    const mesh={p,c:p.map((v,i)=>i<9?2:i%3),b:Array(3*count).fill(4),pn:Array(count).fill(3)};
    const part={kind,start:1};
    attach(mesh,part);
    assert.equal(part.film400,true);
    assert.ok(mesh.p.length>9);
    assert.equal(mesh.c.length,mesh.p.length);
    assert.equal(mesh.b.length*3,mesh.p.length);
    assert.equal(mesh.pn.length*9,mesh.p.length);
    assert.deepEqual(mesh.p.slice(0,9),Array(9).fill(9));
    assert.equal(mesh.pn[0],3);
    assert.ok(mesh.b.slice(3).every(k=>k===0)&&mesh.pn.slice(1).every(k=>k===0));
    for(let j=9;j<mesh.p.length;j+=9){
      const points=[j,j+3,j+6].map(k=>new THREE.Vector3().fromArray(mesh.p,k));
      assert.ok(new THREE.Triangle(...points).getArea()>1e-11);
      for(const P of points){
        P.addScaledVector(up,depth);
        assert.ok(cells.some(cell=>cell.closestPointToPoint(P,new THREE.Vector3()).distanceTo(P)<1e-7),kind);
      }
    }
  }
});
test('a lost screen carries its print and leaves unrelated panels intact',()=>{
  const eject=Function('return ({'+source('  screenOut(rig, quiet, push) {','  breakPane(rig, k, quiet, h)')+'}).screenOut')();
  const glass={glass:true,m:{name:'GlassMesh'},g:{attributes:{position:{array:[]}}},gone:new Uint8Array(5)};
  const exterior={m:{name:'BodyMesh'},parts:[
    {kind:'team lettering',tag:'bonnet',start:0,end:2},
    {kind:'team lettering',film400:true,start:2,end:7},
    {kind:'shut',start:7,end:8}
  ],gone:new Uint8Array(8)};
  const H={M:[glass,exterior],broken:{},panes:{ws:[0,2]},paneAt:{}};
  const rig={dv:H,design:{}};
  eject(rig,true);
  assert.deepEqual([...glass.gone],[1,0,1,0,0]);
  assert.deepEqual([...exterior.gone],[0,0,1,1,1,1,1,0]);
  assert.ok(glass.dirty&&exterior.dirty&&H.wsOut);
  const damage=H.cv;
  eject(rig,true);
  assert.equal(H.cv,damage);
});
