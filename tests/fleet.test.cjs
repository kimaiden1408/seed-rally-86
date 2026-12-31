'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');

function section(start,end) {
  const i=html.indexOf(start), j=html.indexOf(end,i+start.length);
  assert.ok(i>=0 && j>i,start);
  return html.slice(i,j);
}

class BufferAttribute {
  constructor(array,itemSize,normalized=false) {
    Object.assign(this,{array,itemSize,normalized,count:array.length/itemSize});
  }
  setUsage() { return this; }
}
class BufferGeometry {
  attributes={};
  userData={};
  drawRange={start:0,count:Infinity};
  setAttribute(name,value) { this.attributes[name]=value; }
  setIndex(ix) { this.index=new BufferAttribute(Uint16Array.from(ix),1); }
}
const THREE={BufferAttribute,BufferGeometry,Sphere:class {},Vector3:class {}};
const {skin,key,prep,metrics,gear}=new Function('THREE',[
  section('function ckKey112(', '{ const flat = THREE.BufferGeometry.prototype.computeVertexNormals'),
  section('function ckMetrics112(', 'function ckFace106('),
  section('const MechParts = {','// Round 108. Longitudinal sections'),
  'return {skin:ckSkin112,key:ckKey112,prep:ckCreasePrep,metrics:ckMetrics112,gear:MechParts}'
].join('\n'))(THREE);

test('rigid skins keep exact CPU and GPU weights and widen for large skeletons',()=>{
  for (const limit of [255,256,900]) {
    const g=new BufferGeometry();
    skin(g,[0,1,limit]);
    const {skinIndex:i,skinWeight:w}=g.attributes;
    assert.equal(i.array.BYTES_PER_ELEMENT,limit<=255?1:2);
    assert.equal(i.array[8],limit);
    assert.equal(w.normalized,false);
    assert.deepEqual([...w.array],[1,0,0,0,1,0,0,0,1,0,0,0]);
  }
});

test('weld keys preserve boundaries and crease offsets cannot wrap at 65536 vertices',()=>{
  const keys=new Set(), points=[-65537,-65536,-1,0,1,65535,65536];
  for (const x of points) for (const y of points) for (const z of points) keys.add(key(x,y,z));
  assert.equal(keys.size,points.length**3);
  for (const n of [3,65535,65538]) {
    const g=new BufferGeometry();
    g.setAttribute('position',new BufferAttribute(new Float32Array(n*3),3));
    prep(g);
    const {cnt,list,part}=g.userData.crease;
    assert.equal(cnt[1],n);
    assert.equal(list[n-1],n-1);
    assert.equal(part[0],-1);
    assert.equal(cnt.BYTES_PER_ELEMENT,n<=65535 ? 2:4);
  }
});

test('draw accounting respects visibility, indexed material groups, clipping and shared storage',()=>{
  const g=new BufferGeometry();
  g.setAttribute('position',new BufferAttribute(new Float32Array(24),3));
  g.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);
  g.groups=[{start:0,count:6,materialIndex:0},{start:6,count:6,materialIndex:1}];
  g.drawRange={start:3,count:9};
  const a={isMesh:true,name:'active',geometry:g,material:[{visible:true},{visible:true}]};
  const root={traverse:fn=>[a,{...a,name:'hidden'}].forEach(fn),traverseVisible:fn=>fn(a)};
  let m=metrics(root);
  assert.deepEqual([m.calls,m.triangles,m.geometryBytes],[2,3,120]);
  a.material[1].visible=false;
  m=metrics(root);
  assert.deepEqual([m.calls,m.triangles],[1,1]);
});

test('running gear keeps indices local to each part with shared ring edges and opposing caps',()=>{
  const parts=[{t:'tube',n:6,cap:true},{t:'cone',n:5},{t:'ring',n:12},{t:'coil',turns:3.5},{t:'box'}];
  for (const p of parts) Object.assign(p,{k:[1,0,0],k2:[0,1,0],k3:[0,0,1]});
  const {g,nv}=gear.geometry112(parts);
  assert.equal(nv,36+20+144+252+24);
  const ix=g.index.array;
  assert.equal(ix.length/3,20+10+96+126+12);
  assert.deepEqual([...ix.slice(36,42)],[24,26,25,30,31,32]);
  for(let j=0;j<ix.length;j+=3) {
    const p=parts.find(p=>ix[j]>=p.o && ix[j]<p.o+p.nv);
    const tri=ix.slice(j,j+3);
    assert.equal(new Set(tri).size,3);
    assert.ok(p && tri.every(i=>i>=p.o && i<p.o+p.nv));
  }
  const ring=parts[2].o*3;
  assert.deepEqual([...g.attributes.color.array.slice(ring,ring+3)],[0,0,1]);
  assert.deepEqual([...g.attributes.color.array.slice(ring+12,ring+15)],[1,0,0]);
});

test('a curved face uses its lamp axis, a wall keeps its housing reference and a reversed face fails',()=>{
  const inward=new Function(
    section('const ckSub =','// Euler rotation in three.js')+
    section('const inwardFaces = (pos, part)','const groups = [];')+
    'return inwardFaces;')();
  const part={start:0,end:1,ref:[0,0,1],faceAxis:[0,0,1],frontCount:1};
  assert.equal(inward([0,0,0,1,0,0,0,1,0],part),0);
  assert.equal(inward([0,0,0,0,1,0,1,0,0],part),1);
  assert.equal(inward([0,0,0,1,0,0,0,1,0],{...part,frontCount:0}),1);
});

test('dropping a car releases its two crew levels and their shared skeleton once',()=>{
  const disposed=[];
  const drop=new Function('disposeGroup',section('function dropCarMesh(m) {','const LEGACY_ID =')+
    'return dropCarMesh;')(g=>disposed.push(g));
  const crew={dispose:()=>disposed.push('crew')},body={dispose:()=>disposed.push('body')};
  const root={traverse:fn=>[body,crew,crew].forEach(skeleton=>fn({skeleton}))};
  drop({root,bench111:{intake:{view:'bench'}}});
  assert.deepEqual(disposed,['bench','body','crew',root]);
});

test('opaque masks use normalized bytes on cold and cached builds, glass keeps floats and old variants expire',()=>{
  const bake=new Function('THREE','clamp','smooth',
    section('const CarLook = {',"// a car's own body and trim materials")+'}; return CarLook;')(
      THREE,(v,a,b)=>Math.min(b,Math.max(a,v)),(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a))));
  const mesh=()=>{
    const g=new BufferGeometry();
    g.setAttribute('position',new BufferAttribute(new Float32Array([0,0,0,0,0.1,0,0.1,0,0]),3));
    g.setAttribute('normal',new BufferAttribute(new Float32Array([0,0,-1,0,0,-1,0,0,-1]),3));
    return g;
  };
  const add=k=>{
    const b=mesh(), gl=mesh();
    bake.bake(k,b,null,null,[],0.3,0.12,gl);
    for(const name of ['aOcc','aDirtM']) {
      assert.ok(b.attributes[name].normalized);
      assert.ok(b.attributes[name].array instanceof Uint8Array);
      assert.ok(!gl.attributes[name].normalized);
      assert.ok(gl.attributes[name].array instanceof Float32Array);
    }
    return b.attributes.aOcc.array;
  };
  const first=add('first');
  for(let i=0;i<23;i++) add(i);
  assert.equal(add('first'),first);
  add('last');
  assert.equal(bake.cache.size,24);
  assert.ok(!bake.cache.has('0:3,3') && bake.cache.has('first:3,3'));

  // The painted surfaces and dark inserts share one draw. Only marked
  // body triangles get a second, fully matte channel.
  let previous;
  for(let run=0;run<2;run++){
    const body=mesh(), trim=mesh(), glass=mesh();
    bake.bake('first',body,trim,null,[],0.3,0.12,glass,[{start:0,end:1}]);
    for(const [g,expected] of [[body,255],[trim,0]]){
      const mask=g.attributes.aOcc;
      assert.equal(mask.itemSize,2);
      assert.ok(mask.normalized && mask.array instanceof Uint8Array);
      assert.equal(mask.count,3);
      for(let j=0;j<3;j++){
        assert.equal(mask.array[2*j],first[j]);
        assert.equal(mask.array[2*j+1],expected);
      }
      assert.equal(g.attributes.aDirtM.itemSize,1);
    }
    assert.equal(glass.attributes.aOcc.itemSize,1);
    assert.ok(glass.attributes.aOcc.array instanceof Float32Array);
    if(run)assert.equal(previous,body.attributes.aOcc.array);
    previous=body.attributes.aOcc.array;
  }
  const plain=mesh();
  bake.bake('first',plain,mesh(),null,[],0.3,0.12,mesh());
  assert.equal(plain.attributes.aOcc.itemSize,1);
  assert.deepEqual(plain.attributes.aOcc.array,first);
});

test('fleet comparison tracks the eight Group A references and all three render modes',()=>{
  const refs=require('../src/round106/reference.json');
  const fleet=require('../src/round112/fleet.json');
  const compare=require('../tools/compare-models.cjs');
  assert.deepEqual(fleet.map(s=>[s.id,s.cls]),refs.map(s=>[s.id,s.cls]));
  const cars=fleet.filter(s=>s.cls==='A');
  assert.equal(cars.length,8);
  for(const mode of ['high','low','night']) {
    const rows=cars.map(c=>({id:c.id,...c[mode],render:c[mode],shell:c[mode]}));
    assert.ok(compare(rows,mode).every(row=>Object.values(row).slice(1).every(delta=>delta===0)));
    rows[0].exterior+=6;
    assert.equal(compare(rows,mode)[0].exterior,6);
    assert.throws(()=>compare([rows[0],rows[0]],mode),/repeated car/);
  }
});

test('a continuous spring shares each wire ring, including half turns and adjoining parts',()=>{
  for(const steps of [4,6]) {
    const p={t:'coil',turns:3.5,steps,k:[1,0,0]};
    const parts=[{t:'box',k:p.k},p,{t:'tube',k:p.k,n:5}];
    const {g,nv}=gear.geometry112(parts);
    const count=steps*p.turns;
    assert.equal(p.nv,3*(1+count));
    assert.equal(nv,24+p.nv+20);
    const ix=g.index.array.slice(36,-30);
    assert.equal(ix.length,18*count);
    const edges=new Map();
    for(let i=0;i<ix.length;i+=3) for(let j=0;j<3;j++) {
      const a=ix[i+j], b=ix[i+(j+1)%3];
      assert.ok(a!==b && a>=p.o && a<p.o+p.nv);
      const key=Math.min(a,b)+','+Math.max(a,b);
      edges.set(key,(edges.get(key)||0)+Math.sign(b-a));
    }
    // Only the two end sections have an unmatched edge.
    const open=[...edges].filter(([,n])=>n!==0);
    assert.equal(open.length,6);
    for(const [k] of open) assert.ok(k.split(',').map(Number).every(v=>v<p.o+3||v>=p.o+p.nv-3));
  }
});
test('disc faces and bores agree with their normals on both sides of the car',()=>{
  for(const pat of ['plain','drilled','slotted','vented'])for(const sd of [-1,1]){
    const r={t:'ring',n:19,ri:.124,ro:.1775,x0:-sd*.016,x1:sd*.016,pat,
      k:[1,0,0],k2:[0,1,0],k3:[0,0,1]};
    const {g,nv}=gear.geometry112([r]),v=[];
    const m=[0,1,0,0,1,0,0,0,0,0,-1,0,-.19,.31,2.4,1];
    gear.ring375(r,m,(...a)=>v.push(a));
    assert.equal(nv,r.n*(pat==='plain'?8:12));
    assert.equal(nv,v.length);
    const ix=g.index.array;
    assert.equal(ix.length,24*r.n);
    assert.equal(new Set(ix).size,nv);
    const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
    const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
    let volume=0;
    for(let i=0;i<ix.length;i+=3){
      const a=v[ix[i]],b=v[ix[i+1]],c=v[ix[i+2]],n=cross(sub(b,a),sub(c,a));
      for(const p of [a,b,c]){
        assert.ok(n[0]*p[3]+n[1]*p[4]+n[2]*p[5]>0);
        assert.ok(Math.abs(Math.hypot(p[3],p[4],p[5])-1)<1e-6);
      }
      volume+=(a[0]*n[0]+a[1]*n[1]+a[2]*n[2])/6;
    }
    const area=r.n*Math.sin(2*Math.PI/r.n)*(r.ro**2-r.ri**2)*.5;
    assert.ok(Math.abs(volume-.032*area)<1e-9);
  }
});
