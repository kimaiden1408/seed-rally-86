'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function block(first,next){
  const a=source.indexOf(first),b=source.indexOf(next,a+first.length);
  assert.ok(a>=0 && b>a,first);
  return source.slice(a,b);
}
const game=new Function("THREE","CarLights",[
  block('function damageKeys371(', 'function avocetStyle151('),
  block('function bindPanel155(', 'function lost155('),
  'return {damageKeys371,bindPanel155,r2Saved154,savedLamps371,',
  block('  save(rig) {','  // ---- the panels that open:'),
  '  detach(rig,f){f.gone=true},breakLamp(rig,l){l.broken=true}};'
].join('\n'))(THREE,{glowFor(){}});
const designs=['avocet151','siskin152','dunlin159','jacana161','pipit162','ouzel163'];
const newParts=['flap','flap','flap','flap','exhaust','bumperF','bumperR','mirrorL','mirrorR','hatchWing','roofScoopAir'];
function make(design,parts=newParts,kinds=['head','head','tail','tail','stop','hatch','hatch']){
  return {design:{[design]:true,rally2Detail:true},
    dv:{fits:parts.map(tag=>({tag})),broken:{},lost:[],holes:[],panes:{},cracks:[],wsOut:0},
    lamps:kinds.map(kind=>({kind:kind==='hatch'?'tail':kind,hatch163:kind==='hatch'}))};
}
const save=rig=>JSON.parse(JSON.stringify(game.save(rig)));
const missing=(r,k='fit')=>k==='fit'?save(r).fitKeys371:save(r).lightKeys371;

test('Rally2 loads every round 370 attachment and lamp on its original carrier',()=>{
  for(const [i,design] of designs.entries()){
    const old=['exhaust','bumperF','bumperR',...(i<2?['mirrorL','mirrorR','hatchWing']:['hatchWing','mirrorL','mirrorR']),'roofScoopAir'];
    if(i>=4)old.push('antenna');
    const lamps=['head/0','head/1','tail/0','tail/1',...(i===5?['hatch/0','hatch/1']:[]),'stop/0'];
    for(const [n,key] of old.entries()){
      const r=make(design,[...newParts,'antenna']);
      game.restore(r,{fits:[n],lamps:[],lost:[],layout154:1});
      assert.deepEqual(missing(r),[key+'/0'],design+' '+key);
      assert.deepEqual(missing(r,'lamp'),[]);
    }
    for(const [n,key] of lamps.entries()){
      const r=make(design);
      game.restore(r,{fits:[],lamps:[n],lost:[],layout154:1});
      assert.deepEqual(missing(r,'lamp'),[key],design+' '+key);
    }
  }
});
test('Rally2 damage survives reordering and omits missing fittings',()=>{
  const r=make('avocet151');
  for(const j of [0,3,6,8])r.dv.fits[j].gone=true;
  for(const j of [3,4,5])r.lamps[j].broken=true;
  const v=save(r);
  assert.deepEqual(v.fitKeys371,['flap/0','flap/3','bumperR/0','mirrorR/0']);
  assert.deepEqual(v.lightKeys371,['tail/1','stop/0','hatch/0']);
  const b=make('avocet151',['mirrorR','bumperF','flap','flap','bumperR','flap','flap'],['stop','tail','hatch','tail','hatch']);
  game.restore(b,v);
  assert.deepEqual(save(b).fits,[0,2,4,6]);
  assert.deepEqual(save(b).lamps,[0,2,3]);
  const c=make('avocet151',['exhaust','flap','mirrorR'],['tail','tail']);
  game.restore(c,v);
  assert.deepEqual(save(c).fits,[1,2]);
  assert.deepEqual(save(c).lamps,[1]);
});
test('Pre-154 split bumper saves coalesce without removing an unrelated fitting',()=>{
  const r=make('avocet151',['exhaust','bumperF','bumperR','mirrorL']);
  game.restore(r,{fits:[0,1,2,3,5,6,7],lamps:[],lost:[]});
  assert.deepEqual(save(r).fits,[1]);
  const s=make('siskin152',['mirrorR','flap','bumperR','flap','flap','flap']);
  game.restore(s,{fits:[2,7,8],lamps:[],lost:[]});
  assert.deepEqual(save(s).fits,[2,4]);
});

test('A liftgate rotates light centres, glow points, facet vertices and their direction vectors without accumulating drift',()=>{
  const point=[.51,.836,-2.09],pin=[0,1.29,-1.62];
  const lamp={p:point.slice(),_gp:[1],_fv:[1]};
  const mesh=(vectors)=>{
    const geometry=new THREE.BufferGeometry();
    for(const [k,a] of Object.entries({position:point,...vectors}))
      geometry.setAttribute(k,new THREE.Float32BufferAttribute([0,0,0,...a],3));
    return {geometry};
  };
  const r={_glow:mesh({aN:[0,0,-1]}),_faces:mesh({normal:[0,0,-1],aX:[1,0,0],aY:[0,1,0]})};
  const q={P:{hinge:{p:pin}},g:new THREE.Group(),lamps:[lamp]};
  q.g.position.fromArray(pin);
  game.bindPanel155(r,q);
  const vec=p=>new THREE.Vector3().fromArray(p);
  const near=(a,b)=>assert.ok(a.distanceTo(b)<1e-6);
  for(const angle of [.01,1.13,.024,.78,0,1.13,0]){
    q.g.rotation.x=angle;q.lights155();
    const expected=vec(point).sub(vec(pin)).applyQuaternion(q.g.quaternion).add(q.g.position);
    near(vec(lamp.p),expected);
    for(const mesh of [r._glow,r._faces]){
      for(const [name,attribute] of Object.entries(mesh.geometry.attributes)){
        const p=new THREE.Vector3().fromBufferAttribute(attribute,1);
        const axis=name==='aX'?[1,0,0]:name==='aY'?[0,1,0]:[0,0,-1];
        near(p,name==='position'?expected:vec(axis).applyQuaternion(q.g.quaternion));
        near(new THREE.Vector3().fromBufferAttribute(attribute,0),vec([0,0,0]));
      }
    }
  }
  lamp.broken=true;
  q.g.rotation.x=.75;q.lights155();
  near(vec(lamp.p),vec(point));
});
