'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function take(head,end){
  const i=src.indexOf(head),j=src.indexOf(end,i);
  assert.ok(i>=0&&j>i,head);
  return src.slice(i,j+end.length);
}
const functions=['bore292','crewPlate292','eskerWheel292','eskerControls292','kitPedal292',
  'cabTapeCell292','cabTapeAtlas292','crewGeo','cockpitSignal'];
const k=new Function('THREE',[
  take('const CAB_TAPE292=','];'),take('const cv3 = {','\n};'),take('const CREW_P0 =',';'),
  take('const f2Oct = (','\n'),take('const f2Ring = (','\n'),
  ...functions.map(name=>take('function '+name+'(','\n}')),
  'return {CAB_TAPE292,cv3,'+functions.join(',')+'};'
].join('\n'))(THREE);

test('competition legends fit outside every analogue aperture and survive signed packing',()=>{
  const rows=[],boxes=[],ctx={save(){},restore(){},fillText(t){rows.push(t)},fillRect(...r){boxes.push(r)}};
  k.cabTapeAtlas292(ctx);
  assert.deepEqual(rows,k.CAB_TAPE292);
  assert.equal(rows.length,new Set(rows).size);
  for(const [i,[x,y,w,h]] of boxes.entries()){
    assert.ok(x>=0&&x+w<=2560&&y>=0&&y+h<=1024);
    for(const [a,b,c,d] of boxes.slice(0,i))assert.ok(a+c<=x||x+w<=a||b+d<=y||y+h<=b);
    for(const u of [x,x+w])for(const v of [y,y+h]){
      assert.ok(Math.hypot(u%512-256,v%512-256)>256);
      const att=k.cockpitSignal([u/2560,v/1024,88,.13],true);
      assert.ok(att.array instanceof Int16Array);
      assert.equal(att.getZ(0),88);
    }
  }
});

function check(g,bones){
  assert.ok(g.ix.length>0&&g.ix.length%3===0);
  assert.ok(g.p.every(Number.isFinite));
  assert.deepEqual([...new Set(g.si.filter((v,i)=>g.sw[i]>0))].sort(),bones);
  const vec=i=>new THREE.Vector3(...g.p.slice(3*i,3*i+3));
  for(let i=0;i<g.ix.length;i+=3){
    const t=new THREE.Triangle(...g.ix.slice(i,i+3).map(vec));
    assert.ok(t.getArea()>1e-12,'degenerate control triangle '+i/3);
  }
}

test('pierced plate returns close around their bores and leave the centre open',()=>{
  const g=k.crewGeo(0);
  k.crewPlate292(g,[[-2,-2],[2,-2],[2,2],[-2,2]],[[[-1,-1],[1,-1],[1,1],[-1,1]]],
    (x,y,z)=>[x,y,z],.5,[1,1,1],[[1,1]]);
  check(g,[1]);
  const edges=new Map();
  let area=0;
  for(let i=0;i<g.ix.length;i+=3){
    const pts=g.ix.slice(i,i+3).map(j=>g.p.slice(j*3,j*3+3));
    area+=new THREE.Triangle(...pts.map(p=>new THREE.Vector3(...p))).getArea();
    for(let j=0;j<3;j++){
      const key=[pts[j].join(),pts[(j+1)%3].join()].sort().join('/');
      edges.set(key,(edges.get(key)||0)+1);
    }
  }
  assert.ok([...edges.values()].every(n=>n===2));
  assert.equal(area,2*(16-4)+.5*(16+8));
});

test('Esker keeps independent moving controls on both crew meshes',()=>{
  const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
  const o={leverBase:[.139,.334,-.107],leverTop:[.139,.706,-.056],
    hb:{base:[.023,.344,-.287],top:[.023,.582,-.231]}};
  const cost=[];
  for(const low of [0,1]){
    const wheel=k.crewGeo(low),controls=k.crewGeo(low);
    k.eskerWheel292(wheel,{dish:.09,R:.17},(...v)=>v,v=>v,[[1,1]],{},low);
    check(wheel,[1]);
    k.eskerControls292(controls,o,{Fix:0,Lever:2,HB:3},{},low);
    check(controls,[0,2,3]);
    const parts=[wheel,controls];
    for(let i=0;i<3;i++){
      const pedal=k.crewGeo(low);
      k.kitPedal292(pedal,{pad:X,Y,N:Z},i,[[i+4,1]],{pedal:[.1,.1,.1]},low);
      check(pedal,[i+4]);
      parts.push(pedal);
    }
    cost.push(parts.reduce((n,g)=>n+g.ix.length/3,0));
  }
  assert.ok(cost[1]<cost[0]/3);
});
