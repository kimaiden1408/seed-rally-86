'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const THREE=require('../vendor/three.r128.min.js');
const s=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function get(start,end){
  const i=s.indexOf(start),j=s.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return s.slice(i,j+end.length);
}
const {S,P,fit,boxes,cut,part,loss,road,seat}=new Function('THREE',[
  get('const CARS_SP = [','\n];'),
  get('const FM63_STOCK = {','};'),
  get('function gp334Fits(p)','\n}'),
  get('const fm63P =','\n'),get('const fm63M =','\n'),
  get('const FM63_FW =','\n'),get('const FM63_RW =','\n'),
  'const fm68Of=()=>null;',
  ...['fm64Boxes','r71Part','r71Boxes','fm64Torn','gp334Road','gp334Driver'].map(name=>get('function '+name+'(','\n}')),
  get('function r71TagBoxes(','\n'),
  'return {S:CARS_SP.find(x=>x.id==="ballista_v10"),P:FM63_STOCK,fit:gp334Fits,boxes(S,K){const b=[];fm64Boxes(S,K,0,b);r71TagBoxes(S,b);return b},cut:r71Boxes,part:r71Part,loss:fm64Torn,road:gp334Road,seat:gp334Driver}'
].join('\n'))(THREE);

test('Ballista uses its own V10 package and keeps the configurable kits available',()=>{
  assert.equal(S.mass,595);
  assert.equal(S.cyl,10);
  assert.equal(S.gears.length,7);
  assert.ok(S.gears.every((r,i)=>!i||S.gears[i-1]>r));
  assert.equal(S.lever,'paddle');
  assert.deepEqual(S.track,[P.trF,P.trR]);
  assert.equal(S.wb,P.wb);
  assert.equal(P.tyF.rimR,.1651);
  assert.equal(P.tyR.rimR,.1651);
  const peaks=S.tq.map(([n,t])=>[n,n*t*Math.PI/30/745.7]).sort((a,b)=>b[1]-a[1]);
  assert.equal(peaks[0][0],15500);
  assert.ok(Math.abs(peaks[0][1]*745.7/735.49875-720)<.01);
  assert.ok(fit(P)&&fit({...P,shape:'gp',fwa:3,rwa:5}));
  for(const change of [{name:'CUSTOM'},{shape:'f3'},{wb:2.56},{fw:'none'},{cover:'low'},
      {lever:'seq'},{eng:{...P.eng,cyl:8}},{tyR:{...P.tyR,W:.336}},{drive:'AWD'}]){
    assert.equal(!!fit({...P,...change}),false);
  }
});
test('The collision shell follows the endplates, both rails and diffuser independently',()=>{
  const front=S.wb*(1-S.wf);
  const K={sp:{},W:[1,-1,1,-1].map((side,i)=>({lx:side*S.track[i>>1]/2,lz:front-(i<2?0:S.wb)}))};
  const B=boxes(S,K);
  const rails=B.filter(b=>b.t71==='rw'&&b[3]-b[0]<.1);
  assert.equal(rails.length,2);
  assert.ok(rails.some(b=>b[3]<-.48)&&rails.some(b=>b[0]>.48));
  assert.deepEqual(B.slice(-4).map(b=>b.cw),[0,1,2,3]);
  assert.ok(B.every(b=>b.every(Number.isFinite)&&b.slice(0,3).every((x,i)=>x<b[i+3])));
  for(const gone of [{},{rw:true},{gpDiffuser:true},{fw:true},{rw:true,gpDiffuser:true,fw:true}]){
    const b=cut(S,{gone},B);
    for(const [k,n] of [['fw',1],['rw',3],['gpDiffuser',1]]){
      assert.equal(b.filter(a=>a.t71===k).length,gone[k]?0:n);
    }
    assert.deepEqual(b.slice(-4).map(a=>a.cw),[0,1,2,3]);
  }
  const G={...P,gp334:true,dcg:0,Ui:z=>z-front};
  for(const [x,y,d,tag] of [[.715,.055,-.893,'fw'],[.497,.554,2.439,'rw'],
    [.314,.415,.721,'barge1'],[-.273,.523,.665,'barge2'],[-.41,.409,.926,'pod2'],
    [0,.97,1.563,'hoop'],[.085,.71,2.18,'cover']]){
    assert.equal(part(G,x,y,front-d,1,0,0),tag);
  }
});
test('Repaired suspension ends restore their exact attachments and request an immediate update',()=>{
  const a={f:'b'},b={f:'w2'},left={t:'tube',o:13,a,b},right={t:'tube',o:14,a,b:{f:'w3'}};
  const rig={dv:{lost:[0,0,1,0]}},M={P:[left,right,{f:'s2',t:'ring'},{f:'s3',t:'ring'}]};
  loss(rig,M);
  assert.equal(M.tornSync,true);
  assert.equal(M.P[2].hid,true);
  assert.equal(M.P[3].hid,false);
  assert.notEqual(left.b,b);
  assert.equal(right.b.f,'w3');
  M.tornSync=false;
  loss(rig,M);assert.equal(M.tornSync,false);
  rig.dv.lost.fill(0);
  loss(rig,M);
  assert.equal(M.tornSync,true);
  assert.equal(left.a,a);assert.equal(left.b,b);
  assert.equal(M.P[2].hid,false);
});
test('Distant road views keep live gear and hide stock tyres only when replacements are present',()=>{
  const coach=new THREE.BufferGeometry();
  const ix=Array.from({length:15},(_,i)=>i);
  coach.setIndex(ix);
  const q={rig:{},coach,bits:new Uint32Array([1,0x80000001,0x80000000]),src:[{userData:{gb:{parts:[{group:'wheel',start:1,end:2}]}}}]};
  const heading=k=>{
    const m=road(q,k);
    assert.equal(m,q.roadShell);
    return [...m.index.array.slice(0,m.drawRange.count)];
  };
  assert.deepEqual(heading(0),ix.slice(0,6).concat(ix.slice(9)));
  q.rig.wv={};assert.deepEqual(heading(0),ix.slice(0,3).concat(ix.slice(9)));
  assert.deepEqual(heading(31),ix.slice(6));
  q.rig.wv=null;assert.deepEqual(heading(31),ix.slice(3));
  assert.deepEqual([...coach.index.array],ix);
  q.roadShell.dispose();coach.dispose();
});
test('The low driving view and the service view keep separate indices',()=>{
  const bones=['DHead','DHandL','Pedal1','DFootR','Wheel','DHips','PaddleR'].map(name=>({name}));
  const source=new THREE.BufferGeometry();
  const ix=bones.flatMap((_,i)=>[3*i,3*i+1,3*i+2]);
  source.setIndex(ix);
  source.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(ix.flatMap(i=>[Math.floor(i/3),0,0,0]),4));
  const low={visible:true,geometry:source},q={rig:{crewRig:{R:{bones},low}}};
  seat(q);
  assert.equal(low.geometry.attributes.skinIndex,source.attributes.skinIndex);
  assert.deepEqual([...low.geometry.index.array],[0,1,2,3,4,5,12,13,14,18,19,20]);
  assert.deepEqual([...source.index.array],ix);
  const separate=low.geometry=source.clone();seat(q);
  assert.equal(low.geometry,separate);
  separate.dispose();q.gpPilot.dispose();source.dispose();
});
test('A single visible secondary bone at the second or third corner keeps the whole triangle',()=>{
  const bones=['DHead','DSpine','DHips','DThighL','DShinR'].map(name=>({name}));
  const source=new THREE.BufferGeometry();
  const ix=Array.from({length:12},(_,i)=>i);
  source.setIndex(ix);
  source.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(ix.flatMap(i=>[1+Math.floor(i/3),0,0,0]),4));
  source.setAttribute('skinWeight',new THREE.Float32BufferAttribute(ix.flatMap(i=>i===7||i===11?[.8,.2,0,0]:[1,0,0,0]),4));
  const low={visible:true,geometry:source},q={rig:{crewRig:{R:{bones},low}}};
  seat(q);
  assert.deepEqual([...low.geometry.index.array],ix.slice(6));
  assert.equal(low.geometry.attributes.skinWeight,source.attributes.skinWeight);
  q.gpPilot.dispose();source.dispose();
});

test('Ballista carries one curved, replaceable rain lamp seated inside the lower plane',()=>{
  const floor=new Function('profileRim409',[
    get('const f2Oct = ','\n'),
    get('function gp334Floor(','\n}'),
    'return gp334Floor'
  ].join('\n'));
  const lamps=[],frames=[],casings=[],tips=[],skip=()=>{};
  let group;
  const build=floor((buffer,lens,depth)=>frames.push({lens,depth,group}));
  build({
    s:{begin:skip,end:skip},C:{},lamps,exTips:tips,
    part:(name,tag)=>group=tag,pipe:skip,box:skip,join:skip,cap:skip,plate:skip,
    mirror:a=>a.slice().reverse().map(([x,y])=>[-x,y]),
    z:a=>1.652-a,ring:(d,loop)=>loop.map(([x,y])=>[x,y,1.652-d]),
    closed:(rows,col,a,b,k)=>{if(group==='gpRain')casings.push({rows,k})}
  });
  assert.equal(lamps.length,1);
  assert.equal(frames.length,1);
  const [lens]=lamps;
  assert.equal(lens.kind,'rfog');
  assert.equal(frames[0].lens,lens);
  assert.equal(frames[0].group,'gpRain');
  assert.deepEqual(lens.n,[0,0,-1]);
  assert.equal(lens.p[0],0);
  assert.equal(lens.poly.length,8);
  assert.equal(tips.length,2);
  const {us,vs,d}=lens.bend;
  assert.equal(vs.length,d.length);
  assert.ok(d.every(row=>row.length===us.length&&row.every(Number.isFinite)));
  const depths=d.flat(),rim=casings.find(q=>q.k==='lamp seat').rows.at(-1);
  assert.ok(Math.max(...depths)-Math.min(...depths)>.003);
  const air=rim[0][2]-lens.p[2];
  assert.ok(air+Math.min(...depths)>0);
  assert.ok(air+Math.max(...d[0])<frames[0].depth);
  assert.ok(rim.every(([x])=>Math.abs(x)<.05));
  assert.ok(Math.max(...us)<Math.max(...rim.map(q=>q[0])));
});
