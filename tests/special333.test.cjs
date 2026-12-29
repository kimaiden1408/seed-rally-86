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
const {S,D,makeCap,plan}=new Function('THREE',[
  get('const CARS_SP = [','\n];'),get('const SP_CARS = {','\n};'),
  get('const ckArea2 =','\n'),get('function access333(','\n}'),
  get('function glass115(','\n}'),get('function plan115(','\n}'),
  'const wiperSpec115={}; return {S:CARS_SP.find(x=>x.id==="limber_4x4"),D:SP_CARS.limber_4x4,makeCap:access333,plan:plan115}'
].join('\n'))(THREE);

test('Limber integrated four-seat body keeps a single door per side and a continuous roof',()=>{
  assert.equal(S.mass,7000);
  const roof=D.ribs.filter(r=>r.r),aft=r=>.5*S.wb-r.z;
  assert.ok(aft(roof[0])<1);
  assert.ok(roof.every(r=>aft(r)<1.21||!r.brow||r.brow[3]===D.hullBox.roof));
  assert.equal(D.hullBox.roof,2.442);
  assert.ok(Math.abs(aft(roof.at(-1))-5.106)<.001);
  assert.ok(D.windows[0].pts.every(([z])=>z>D.shut[1]&&z<D.shut[0]));
  assert.ok(aft(roof.find(r=>r.brow?.[3]===2.442))<1.24);
});

test('Limber right access hatch carries only its window and has a continuous surround',()=>{
  let owner=0;
  const faces=[],sink=glass=>{
    const tri=(...t)=>faces.push([owner,glass,t.slice(0,3)]);
    return {tri,quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}};
  };
  makeCap(sink(false),sink(true),[[-1,.83],[1,.83],[1,2.3],[-1,2.3]],-3,{base:[],black:[]},[],n=>owner=n);
  const glazing=faces.filter(t=>t[1]);
  assert.equal(glazing.length,6);
  assert.ok(glazing.every(([o,g,tri])=>o===4&&tri.every(([x,y])=>x<-.202&&y>1.64)));
  assert.equal(owner,0);
  const edges=new Map();
  for(const [panel,glass,v]of faces){
    assert.ok(panel===4||(!panel&&!glass));
    for(let j=0;j<3;j++){
      const a=v[j].join(),b=v[(j+1)%3].join(),k=[a,b].sort().join('|');
      const e=edges.get(k)||[0,0];e[0]++;e[1]+=a<b?1:-1;edges.set(k,e);
    }
  }
  assert.equal([...edges.values()].filter(([n])=>n===1).length,4);
  assert.ok([...edges.values()].every(([n,d])=>n===1||n===2&&d===0));
});

test('Limber wiper spindles sit across the top and park in the same direction',()=>{
  const w=plan(S.id,D,{wBase:1.864,wTop:1.776,yBase:1.485,yTop:1.857,zBase:1.34,zTop:1.142},[]);
  assert.equal(w.length,3);
  w.forEach((p,i)=>{
    assert.ok(Math.abs(p.p0[0]-[-.287,.19,.671][i])<.00001);
    assert.equal(p.sg,-1);
    assert.equal(p.sx,1);
    assert.ok(p.reach>.32&&p.sweep>1.34);
    assert.ok(p.table.every(Number.isFinite));
  });
});
