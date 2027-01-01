'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const start=html.indexOf('const wiperSpec115=');
const end=html.indexOf('function ckBox(',start);
assert.ok(start>0&&end>start);
const {wiperPads401,rearPads401,plan115,fit115,pose115,liftWiper401,dropWiper401}=
  Function('THREE','ckCyl','ckBox',html.slice(start,end)+
    'return {wiperPads401,rearPads401,plan115,fit115,pose115,liftWiper401,dropWiper401}')(
    THREE,(s,a,b,r,col,n,closed)=>s.posts.push({a,b,r,n,closed,bone:s.bone,tag:s.tag}),()=>{});
const vec=(...p)=>new THREE.Vector3(...p);
function fixture(id,rows,rear=false){
  const upper=id==='caisson_6x6';
  const D={sp330:upper,wipers:{at:upper?'top':'base',x:rows.map(v=>v[0]/1000)}};
  const sign=rear?-1:1;
  const info={wBase:1.76,wTop:1.65,yBase:upper?1.888:.88,yTop:upper?2.389:1.49,
    zBase:upper?2.054:sign*1.48,zTop:upper?2.002:sign*.86};
  const a=[-.85,info.yBase,info.zBase],b=[.85,info.yBase,info.zBase];
  const c=[.85,info.yTop,info.zTop],d=[-.85,info.yTop,info.zTop];
  return plan115(id,D,info,[...a,...b,...c,...a,...c,...d],rear);
}
function build(w,fine){
  const s={bone:0,tag:'panel',posts:[]};
  fit115(s,w,5,7,[],fine);
  assert.equal(s.bone,0);
  assert.equal(s.tag,'panel');
  assert.equal(s.posts.length,1);
  return s.posts[0];
}
test('single, paired, upper and rear pivots use the correct station and face',()=>{
  assert.equal(Object.keys(wiperPads401).length,14);
  assert.deepEqual(Object.keys(rearPads401).sort(),['bastion_rs','hiryu_18t','palanquin_25d']);
  for(const rear of [false,true])for(const [id,rows]of Object.entries(rear?rearPads401:wiperPads401)){
    const plan=fixture(id,rows,rear);
    assert.equal(plan.length,rows.length,id);
    for(const [i,w]of plan.entries()){
      const [x,y,z,inner,len,park,arc,crank,r=9,inset=4,h=24]=rows[i];
      const axis=vec(0,w.cs,w.sn);
      const anchor=vec(x,y,z).multiplyScalar(.001);
      const pivot=anchor.clone().addScaledVector(axis,h*.001);
      assert.equal(w.rear,rear);
      assert.equal(w.segments,rear?4:id==='xebec_24v'?6:id==='palanquin_25d'?8:4);
      assert.equal(w.sg,rear||id==='caisson_6x6'?-1:1);
      assert.ok(Math.abs(w.len-len*.001)<1e-7);
      assert.ok(Math.abs(w.inner-inner*.001)<1e-7);
      assert.ok(Math.abs(w.sweep-arc*Math.PI/180)<1e-7);
      assert.ok(Math.abs(w.park+park*.001)<1e-7);
      assert.ok(Math.abs(w.crank-crank*.001)<1e-7);
      for(const fine of [false,true]){
        const p=build(w,fine);
        assert.equal(p.tag,rear?'rearWiper':'wiper');
        assert.equal(p.bone,0);
        assert.ok(p.closed&&Math.abs(p.r-.001*r)<1e-7);
        assert.ok(vec(...p.a).addScaledVector(axis,inset*.001).distanceTo(anchor)<1e-7,id);
        assert.ok(vec(...p.b).addScaledVector(axis,-.006).distanceTo(pivot)<1e-7,id);
        for(let q=0;q<=64;q++){
          pose115(w,q/64);
          const arm=w.nodes[0],saddle=w.nodes[1+w.segments/2];
          arm.updateMatrix();
          assert.ok(arm.position.distanceTo(pivot)<1e-7,id);
          const end=vec(w.mid,0,0).applyMatrix4(arm.matrix);
          assert.ok(saddle.position.clone().addScaledVector(axis,.018).distanceTo(end)<1e-7,id);
        }
      }
    }
  }
});
test('a lifted hatch carries the current sweep through deformation and stops updating after release',()=>{
  const w=fixture('bastion_rs',rearPads401.bastion_rs,true)[0];
  build(w,true);
  const bone=w.nodes[0],pivot=[0,1.4,-1.12];
  bone.updateMatrix();
  const inverse=bone.matrix.clone().invert();
  const p=vec(w.mid,0,0).applyMatrix4(bone.matrix).sub(vec(...pivot));
  const skin=new THREE.Uint16BufferAttribute([0,0,0,1,1,1],1);
  const body={m:{name:'BodyMesh',skeleton:{bones:[null,bone],boneInverses:[null,inverse]},bindMatrix:new THREE.Matrix4()},
    g:{attributes:{skinIndex:skin}}};
  const mesh=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial());
  mesh.userData.tl={mi:0,list:[0,1]};
  const fixed=[0,0,.1,.1,0,0,0,.1,0];
  const points=[...p.toArray(),...p.clone().add(vec(.01,0,0)).toArray(),...p.clone().add(vec(0,.01,0)).toArray()];
  const pos=new THREE.Float32BufferAttribute([...fixed,...points],3);
  mesh.geometry.setAttribute('position',pos);
  const Q={P:{hinge:{p:pivot}},g:new THREE.Group()};
  Q.g.add(mesh);
  const rig={dv:{M:[body]},wipePlans:[w]};
  pose115(w,.74);
  liftWiper401(rig,Q);
  const sample=()=>vec().fromBufferAttribute(pos,3).add(vec(...pivot));
  const expected=()=>vec(w.mid,0,0).applyMatrix4(bone.matrix);
  assert.ok(sample().distanceTo(expected())<1e-6);
  const delta=vec(0,-.026,.007);
  pos.array.set(points,9);
  pos.setXYZ(3,p.x,p.y+delta.y,p.z+delta.z);
  Q.hatch401.move(true);
  for(let j=0;j<=32;j++){
    pose115(w,j/32);
    const q=p.clone().add(vec(...pivot)).add(delta).applyMatrix4(inverse).applyMatrix4(bone.matrix);
    assert.ok(sample().distanceTo(q)<1e-6);
    assert.deepEqual(pos.array.slice(0,9),new Float32Array(fixed));
  }
  const last=pos.array.slice();
  dropWiper401(Q);
  pose115(w,.15);
  assert.equal(w.hatch401,null);
  assert.equal(Q.hatch401,null);
  assert.deepEqual(pos.array,last);
});
