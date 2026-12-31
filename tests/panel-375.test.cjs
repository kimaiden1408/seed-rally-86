'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function fn(name){
  const start=html.indexOf('function '+name+'('),end=html.indexOf('\n}',start);
  assert.ok(start>=0&&end>start,name);
  return html.slice(start,end+2);
}
const helpers=['carried375','visitFit375','contact375','unhook375','piStays375'];
const {carried375,contact375,unhook375,piStays375}=new Function('THREE','avoK151',
  helpers.map(fn).join('\n')+'\nreturn {'+helpers.join(',')+'}')(THREE,
  {edge:[.2,.2,.2],coal:[.01,.01,.01],rim:[.03,.03,.03]});
const vector=(...args)=>new THREE.Vector3(...args);
function lifted(){
  const g=new THREE.Group(),p=[0,1.21,-1.47];
  g.position.fromArray(p);
  g.rotation.x=1.18;
  const add=(mi,list)=>{
    const geo=new THREE.BufferGeometry(),a=[],film=[];
    for(const t of list){
      const x=t*.1;
      a.push(x,0,-.48,x+.045,0,-.48,x,.05,-.48);
      for(let j=0;j<3;j++)film.push(t*10+j,50000);
    }
    geo.setAttribute('position',new THREE.Float32BufferAttribute(a,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(a.map(Math.abs),3));
    geo.setAttribute('aFilm344',new THREE.Uint16BufferAttribute(film,2,true));
    geo.computeVertexNormals();
    const m=new THREE.Mesh(geo);
    m.userData.tl={mi,list};g.add(m);return m;
  };
  const panel=add(0,[1,2,3,5,6,12]),fin=add(1,[4,5]);
  const Q={g,P:{hinge:{p}}};
  const H={panels:[Q]};
  const f={tag:'hatchWing',precise155:true,c:[0,1.21,-1.95],onPanel:0,
    items:[{mi:0,start:2,end:4},{mi:1,start:4,end:6},{mi:0,start:12,end:13}]};
  return {Q,H,f,panel,fin};
}
test('A lifted fitting follows the actual deformed triangles, including air between the mounts',()=>{
  const {H,Q,f,panel}=lifted(),pin=vector().fromArray(Q.P.hinge.p);
  const at=(x,z=-.48)=>vector(x,.01,z).applyQuaternion(Q.g.quaternion).add(pin);
  assert.equal(carried375(H,f),Q);
  assert.equal(contact375(Q,f,at(.21),.004),true);
  assert.equal(contact375(Q,f,at(.55),.004),false);
  assert.equal(contact375(Q,f,vector(.21,.01,-.48).add(pin),.004),false);
  for(let j=3;j<6;j++)panel.geometry.attributes.position.setZ(j,-.54);
  assert.equal(contact375(Q,f,at(.21),.004),false);
  assert.equal(contact375(Q,f,at(.21,-.54),.004),true);
  Q.g=null;
  assert.equal(carried375(H,f),null);
});
test('A second break preserves panel face IDs and packed finish, including after a complete submesh loss',()=>{
  const {Q,H,f,panel,fin}=lifted(),disposed=[];
  for(const m of [panel,fin])m.geometry.addEventListener('dispose',()=>disposed.push(m));
  const p=unhook375(Q,f);
  assert.deepEqual(Array.from(p).filter((_,i)=>i%9===0).map(x=>Math.round(x*10)),[2,3,4,5,12]);
  assert.equal(carried375(H,f),null);
  assert.deepEqual(Q.g.children,[panel]);
  assert.equal(new Set(disposed).size,2);
  assert.deepEqual(panel.userData.tl.list,[1,5,6]);
  const attr=panel.geometry.attributes;
  for(const a of Object.values(attr))assert.equal(a.count,9);
  assert.equal(attr.aFilm344.normalized,true);
  assert.deepEqual(Array.from(attr.aFilm344.array.slice(6,12)),[50,50000,51,50000,52,50000]);
  f.items=[{mi:0,start:5,end:6}];f.onPanel=0;
  const part=unhook375(Q,f);
  assert.equal(part.length,9);
  assert.equal(part[0],.5);
  assert.deepEqual(panel.userData.tl.list,[1,6]);
  assert.equal(panel.geometry.attributes.aFilm344.array[6],60);
});
// A shared shoulder edge can fold through the quarter panel before the
// first regular open pose. Use the actual lift axis and GPU float precision.
const [aft,height,rest,maxAngle]=html.slice(html.indexOf('const piHatch375='))
  .match(/lift:\[([^\]]+)\]/)[1].split(',').map(Number);
const front=1.0455;
const pivot=()=>vector(0,height,front-aft);
test('Pipit clears both roof corners from the first fraction of a degree',()=>{
  // The three points at the gate cut and one fixed point on the quarter
  // come from the intact high-detail mesh, in body coordinates.
  const axis=vector(1,0,0),hit=vector(),weights=vector();
  const plane=new THREE.Plane(),line=new THREE.Line3();
  function cuts(edge,face){
    plane.setFromCoplanarPoints(...face);
    return edge.some((p,i)=>{
      const q=edge[(i+1)%3];
      if(!plane.intersectLine(line.set(p,q),hit))return false;
      // Keep the same one-part-per-million barycentric margin as the
      // offline sweep. A tangent may miss the exact edge by a few ulps.
      THREE.Triangle.getBarycoord(hit,...face,weights);
      return Math.min(weights.x,weights.y,weights.z)>=-1e-6;
    });
  }
  for(const sign of [-1,1]){
    const v=(x,h,t)=>vector(...new Float32Array([sign*x,h,front-t]));
    const corner=v(.53156716,1.16450752,2.536),rim=v(.53,1.162,2.543);
    const quarter=[v(.694715,.896526,2.536),rim,corner];
    const leaf=[corner,rim,v(.492,1.176,2.543)];
    const crosses=(pin,angle)=>{
      const gate=leaf.map(p=>vector(...new Float32Array(
        p.clone().sub(pin).toArray())).applyAxisAngle(axis,angle).add(pin));
      return cuts(gate,quarter)||cuts(quarter,gate);
    };
    // The older pivot cleared the margin at 0.002 rad but came too close
    // at 0.0004 rad. Keep a positive control on the segment check.
    const old=vector(0,1.217,front-2.559);
    for(const a of [.0004,.001])assert.ok(crosses(old,a));
    assert.equal(crosses(old,.002),false);
    for(const a of [.0001,.0002,.0004,.0006,.001,.002,.004,.01,.05,.2,rest,maxAngle])
      assert.equal(crosses(pivot(),a),false,`quarter ${sign} at ${a} radians`);
  }
});

test('Pipit gas springs telescope on fixed body sockets through the full gate arc',()=>{
  const g=new THREE.Group(),material=new THREE.MeshLambertMaterial(),z=front;
  const P={hinge:{p:pivot().toArray()}},Q={g,P};
  g.position.fromArray(P.hinge.p);
  piStays375({design:{pipit162:true},cab:{axles:[z]},mech:{mesh:{material}}},Q);
  assert.equal(g.children.length,1);
  const stay=g.children[0],geom=stay.geometry,attr=geom.attributes;
  assert.ok(stay.userData.stay375&&geom.index);
  const n=8,ring=i=>{
    const p=vector();
    for(let j=0;j<n;j++)p.add(vector().fromBufferAttribute(attr.position,i*n+j));
    return p.divideScalar(n).applyMatrix4(g.matrix);
  };
  const rows=attr.position.count/(2*n);
  let last=0;
  for(let k=0;k<=152;k++){
    g.rotation.x=k*maxAngle/152;g.updateMatrix();g.userData.stays375();
    for(const a of [attr.position,attr.normal])assert.ok(a.array.every(Number.isFinite));
    let length;
    for(const i of [0,1]){
      const sign=i?-1:1,b=ring(i*rows),t=ring((i+1)*rows-1);
      const body=vector(sign*.479,1.094,z-2.62);
      const gate=vector(sign*.49,.938,z-2.87).sub(g.position).applyMatrix4(g.matrix);
      assert.ok(body.distanceTo(b)<1e-6&&gate.distanceTo(t)<1e-6);
      length=t.distanceTo(b);
      assert.ok(length>last&&length>.294&&length<.472);
    }
    last=length;
  }
});

test('brake line keeps full sections and consumes slack through five shared spans',()=>{
  const start=html.indexOf('const MechParts = {'),end=html.indexOf('\n};',start);
  assert.ok(start>0&&end>start);
  const M=new Function('THREE',html.slice(start,end+3)+'\nreturn MechParts;')(THREE);
  const h={t:'hose375',n:6,k:[.1,.09,.06],r:.004,bow375:[1,0,0],slack375:.262,
    a:[0,-.097,-.014],knee:[0,-.051,0],start:[0,0,0],
    points375:Array.from({length:8},()=>[0,0,0])};
  const {g,nv}=M.geometry112([h]),tmp=M.scratch117();
  assert.equal(nv,48);assert.equal(g.index.count,84*3);
  assert.equal(new Set(g.index.array).size,nv);
  const bend=h.points375.slice(3,7);
  for(const end of [[.007,.233,.017],[.15,.052,.001],[.2,0,0],[0,.262,0],[0,0,0],[0,.32,0]]){
    const vertices=[];
    h.b=end;
    M.hose375(h,x=>x,(...x)=>vertices.push(x),tmp.basis,tmp.up);
    assert.equal(vertices.length,nv);
    const chord=Math.max(h.slack375,Math.hypot(...end))/5;
    for(let j=0;j<8;j++){
      const c=vector(...h.points375[j]);
      if(j>2)assert.ok(Math.abs(c.distanceTo(vector(...h.points375[j-1]))-chord)<1e-9);
      if(j>2&&j<7)assert.equal(h.points375[j],bend[j-3]);
      const centre=vector();
      for(const [x,y,z,u,v,w] of vertices.slice(j*6,j*6+6)){
        const p=vector(x,y,z),n=vector(u,v,w);
        assert.ok(Math.abs(n.length()-1)<1e-6);
        assert.ok(p.distanceTo(n.multiplyScalar(h.r).add(c))<1e-9);
        centre.add(p);
      }
      assert.ok(centre.divideScalar(6).distanceTo(c)<1e-8);
    }
  }
  g.dispose();
});
