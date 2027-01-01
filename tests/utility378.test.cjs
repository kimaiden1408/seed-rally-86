'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function block(s,e){
  const i=src.indexOf(s),j=src.indexOf(e,i+s.length);
  assert.ok(i>=0&&j>i,s);
  return src.slice(i,j+e.length);
}
const {utilityTube378:tube,utilityUV378:uv,ckSink:sink,r2Saved154:lost,utilityOpening378:arch,utilityArch378:profile}=new Function([
  ...['ckSub','ckCross','ckDot'].map(k=>block('const '+k+' =',';')),
  block('const utilityArch378=','\n];'),
  ...['ckFace106','ckSink','utilityTube378','utilityUV378','utilityOpening378','r2Saved154'].map(k=>block('function '+k+'(','\n}')),
  'const CK_CAMO=[null,{key:[.1,.2,.3]}],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));',
  'return {utilityTube378,utilityUV378,ckSink,r2Saved154,utilityOpening378,utilityArch378}'
].join('\n'))();
test('The ladder return and closed tow ring have no loose seams or internal end caps',()=>{
  const rail=[[0,0,0],[0,1,0],[0,1.1,.1],[0,1.1,.25],[0,.7,.25]];
  const loop=Array.from({length:10},(_,i)=>[.2*Math.cos(Math.PI*i/5),.3*Math.sin(Math.PI*i/5),.1]);
  loop.push(loop[0]);
  for(const [p,sides,ends] of [[rail,7,2],[loop,6,0]]){
    const b=sink('rail');
    tube(b,p,.012,[.1,.1,.1],sides);
    assert.ok(b.p.every(Number.isFinite));
    assert.equal(b.parts.length,1);
    assert.equal(b.parts[0].end,2*sides*(p.length-1)+ends*(sides-2));
    const edges=new Set();
    for(let j=0;j<b.p.length;j+=9){
      const vs=[0,3,6].map(k=>b.p.slice(j+k,j+k+3).join('/'));
      for(let k=0;k<3;k++){
        const edge=vs[k]+' '+vs[(k+1)%3];
        assert.equal(edges.has(edge),false);
        edges.add(edge);
      }
    }
    for(const edge of edges)assert.ok(edges.has(edge.split(' ').reverse().join(' ')));
  }
});
test('The outer hem follows the well without crossing its crown',()=>{
  for(const [axle,stations] of profile.entries()){
    for(const [d,h,e]of stations){
      assert.ok(Math.abs(arch(axle,d,1)-h)<1e-8);
      assert.ok(Math.abs(arch(axle,d,2)-e)<1e-8);
    }
    for(let j=-561;j<=561;j++)assert.ok(arch(axle,j/1000,1)>arch(axle,j/1000,2));
  }
});
test('Older Limber recordings split common carriers and preserve opposite-side fittings',()=>{
  const units=['fieldMirror','tailPanelR','lockerL','curtainRR','doorFR.mirror','shieldR',
    'curtainFR','lockerR','hand tools','tailPanelL','aerialL','bow','aerialR','stepR','rear step'];
  const rig={design:{sp331:true},dv:{fits:units.map(n=>({unit:'sp331.'+n}))}};
  const old=ids=>lost(rig,{fits:ids}).map(i=>units[i]);
  assert.deepEqual(old([4]),['fieldMirror']);
  assert.deepEqual(old([5]),['lockerL','tailPanelL']);
  assert.deepEqual(old([7]),['tailPanelR','lockerR','hand tools']);
  assert.deepEqual(old([8]),['curtainRR','shieldR','curtainFR']);
  assert.deepEqual(old([17,18]),['aerialL','bow','aerialR','rear step']);
  assert.deepEqual(lost(rig,{fits:[4,5],units378:['sp331.aerialR','sp331.doorFR.mirror']}),[4,12]);
  assert.deepEqual(old([99]),[]);
});
test('The utility paint distinguishes metal, the grille and rubber on the same draw',()=>{
  const saved=global.THREE;
  try{
    global.THREE={BufferAttribute:class{constructor(array,size,normalized){Object.assign(this,{array,size,normalized})}}};
    const pos=[],colour=[],parts=[];
    for(const [kind,c,d,h]of [['shell',[.1,.2,.3],2,1],['rim',[0,0,0],0,.68],
      ['radiator grille',[.0166,.0387,.0715],-.6,.9945],['tyre',[0,0,0],0,.804]]){
      const start=parts.length;parts.push({kind,start,end:start+1});
      for(const x of [.074,.08,.083]){pos.push(x,h,2-d);colour.push(...c)}
    }
    const g={attributes:{position:{array:pos},color:{array:colour}},userData:{gb:{parts}},
      setAttribute(k,v){this.attributes[k]=v}};
    uv(g,{wb:4,wf:.5,wheel:{R:.471}});
    const attr=g.attributes.aFilm344;
    assert.ok(attr.normalized);
    assert.equal(attr.size,2);
    assert.ok(attr.array instanceof Uint16Array);
    const v=Array.from(attr.array,x=>Math.round(x*512/65535));
    assert.deepEqual(v.slice(0,2),[172,96]);
    assert.deepEqual(v.slice(6,8),[512,0]);
    assert.ok(v[12]>=380&&v[13]>=328&&v[13]<450);
    assert.ok(v[18]>=380&&v[19]>=450);
  }finally{if(saved===undefined)delete global.THREE;else global.THREE=saved}
});
